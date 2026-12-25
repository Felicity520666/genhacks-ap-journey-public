import { useEffect, useRef, useState } from 'react';
import { useAudio } from '../audio/AudioContext';
import { ARCADE_COPY } from '../data/arcadeCopy';
import { ACTOR_X, ARCADE_HEIGHT, ARCADE_WIDTH, FLYER_LEFT, FLYER_SIZE, newMotion, RUNNER_FLOOR, stepMotion, type ArcadeMotion, type Challenge } from '../data/arcadeMotion';
import { createLanternCollision, FLIGHT_FRAME_SIZE, flyerTop, lanternHeight, lanternTops, spritePose } from '../data/arcadeFlight';
import { fill } from '../i18n/copy';
import { useLocale } from '../i18n/LocaleContext';

export const FLYERS = ['sparrow', 'gull', 'butterfly'] as const;
export type Flyer = typeof FLYERS[number];
const TRAILS: Record<string, string> = { mushroom: '#ff947d', cat: '#55d3b8', robot: '#c0a0f0' };
type FrameStatus = 'ready' | 'playing' | 'over';
type TrailPoint = { distance: number; y: number };

function drawScene(context: CanvasRenderingContext2D, game: Challenge, state: ArcadeMotion, image: HTMLImageElement, lantern: HTMLImageElement, trail: string, steps: TrailPoint[]) {
  context.clearRect(0, 0, ARCADE_WIDTH, ARCADE_HEIGHT);
  context.imageSmoothingEnabled = false;
  const flying = game === 'flight';
  if (!flying) {
    context.fillStyle = 'rgba(48, 26, 46, .35)';
    context.fillRect(ACTOR_X - 11, RUNNER_FLOOR - 1, 23, 3);
  }
  for (const item of state.obstacles) {
    const x = Math.round(item.x);
    if (flying) {
      if (!lantern.naturalWidth) continue;
      const height = lanternHeight(lantern);
      for (const y of lanternTops(item, height)) context.drawImage(lantern, x, y, item.width, height);
    } else {
      const top = RUNNER_FLOOR - item.height;
      context.fillStyle = 'rgba(48, 26, 46, .40)';
      context.fillRect(x - 2, RUNNER_FLOOR - 1, item.width + 7, 3);
      context.fillStyle = '#4e3746';
      context.fillRect(x, top, item.width, item.height);
      context.fillStyle = '#768c83';
      context.fillRect(x + 3, top + 3, item.width - 6, item.height - 3);
      context.fillStyle = '#a9bd8d';
      context.fillRect(x - 2, top, item.width + 4, 6);
      context.fillStyle = '#dfa782';
      context.fillRect(x + 7, top + 11, item.width - 14, 3);
    }
  }
  if (!flying) {
    context.fillStyle = trail;
    for (const point of steps) {
      const behind = state.distance - point.distance;
      const opacity = .48 * Math.max(0, 1 - behind / 56);
      if (opacity <= 0) continue;
      context.globalAlpha = opacity;
      context.fillRect(Math.round(ACTOR_X - 11 - behind), Math.round(point.y - 13), 8, 3);
    }
    context.globalAlpha = 1;
  }
  if (image.complete && image.naturalWidth) {
    const animated = spritePose(state.distance);
    const pose = !flying && state.y < RUNNER_FLOOR ? (state.velocity < 0 ? 2 : 0) : animated;
    const size = flying ? FLYER_SIZE : 38;
    context.drawImage(image, pose * FLIGHT_FRAME_SIZE, 0, FLIGHT_FRAME_SIZE, FLIGHT_FRAME_SIZE,
      flying ? FLYER_LEFT : ACTOR_X - Math.floor(size / 2),
      flying ? flyerTop(state.y) : Math.round(state.y) - size + 2, size, size);
  }
}

export default function PixelChallenge({ game, avatar, complete, earnRunnerCoin, back }: {
  game: Challenge; avatar: string; complete: (score: number) => void; earnRunnerCoin: (score: number) => void; back: () => void;
}) {
  const { locale } = useLocale();
  const { playSfx } = useAudio();
  const copy = ARCADE_COPY[locale];
  const [status, setStatus] = useState<FrameStatus>('ready');
  const [score, setScore] = useState(0);
  const canvas = useRef<HTMLCanvasElement>(null);
  const action = useRef(false);
  const statusRef = useRef<FrameStatus>('ready');
  const state = useRef(newMotion(game));
  const done = useRef(complete);
  const earn = useRef(earnRunnerCoin);

  useEffect(() => { done.current = complete; }, [complete]);
  useEffect(() => { earn.current = earnRunnerCoin; }, [earnRunnerCoin]);

  useEffect(() => {
    const context = canvas.current?.getContext('2d');
    if (!context) return;
    canvas.current?.focus({ preventScroll: true });
    const image = new Image();
    image.src = `/assets/pixel-break/motion/${avatar}-${game}.png`;
    const lantern = new Image();
    if (game === 'flight') lantern.src = '/assets/pixel-break/festival-lantern.png';
    const steps: TrailPoint[] = [];
    let frame = 0;
    let previous = performance.now();
    let hitsLantern: ReturnType<typeof createLanternCollision>;
    function animate(now: number) {
      const delta = Math.min(2, (now - previous) / (1000 / 60));
      previous = now;
      const model = state.current;
      if (game === 'flight' && !hitsLantern && image.naturalWidth && lantern.naturalWidth) {
        hitsLantern = createLanternCollision(image, lantern);
      }
      if (statusRef.current === 'playing' && (game === 'runner' || hitsLantern)) {
        const before = model.score;
        stepMotion(model, game, delta, action.current, hitsLantern);
        action.current = false;
        if (before !== model.score) {
          setScore(model.score);
          if (game === 'runner') {
            for (let point = before + 1; point <= model.score; point++) earn.current(point);
          }
          playSfx('pixel-coin');
        }
        if (model.lost) {
          statusRef.current = 'over';
          setStatus('over');
          done.current(model.score);
        }
      }
      if (game === 'runner') {
        if (model.distance === 0) steps.length = 0;
        const latest = steps[steps.length - 1];
        if (model.distance && (!latest || model.distance - latest.distance >= 8)) {
          steps.push({ distance: model.distance, y: model.y });
          if (steps.length > 8) steps.shift();
        }
      }
      drawScene(context!, game, model, image, lantern, TRAILS[avatar] ?? '#ffd78a', steps);
      frame = requestAnimationFrame(animate);
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [avatar, game, playSfx]);

  function press() {
    if (statusRef.current === 'over') return;
    if (statusRef.current === 'ready') {
      statusRef.current = 'playing';
      setStatus('playing');
    }
    action.current = true;
  }

  function retry() {
    state.current = newMotion(game);
    statusRef.current = 'ready';
    action.current = false;
    setScore(0);
    setStatus('ready');
    canvas.current?.focus({ preventScroll: true });
  }

  return <section className="pixel-challenge" data-arcade={game} data-arcade-avatar={avatar} data-arcade-status={status}>
    <div className="pixel-room__info">
      <p id="pixel-challenge-guide">{game === 'runner' ? copy.runnerGuide : copy.flightGuide}</p>
      <p className="pixel-room__progress">{copy.score} <bdi data-arcade-score={score}>{new Intl.NumberFormat(locale).format(score)}</bdi></p>
    </div>
    <div className={`pixel-challenge__stage pixel-challenge__stage--${game}`}>
      <canvas ref={canvas} width={ARCADE_WIDTH} height={ARCADE_HEIGHT} tabIndex={0} dir="ltr"
        aria-label={copy[game]} aria-describedby="pixel-challenge-guide"
        onPointerDown={press}
        onKeyDown={event => {
          if (event.code !== 'Space' && event.key !== 'ArrowUp') return;
          event.preventDefault();
          if (!event.repeat) press();
        }}/>
      {status === 'over' && <div className="pixel-challenge__result">
        <strong>{copy.over}</strong>
        <p role="status">{fill(copy.reward, { coins: new Intl.NumberFormat(locale).format(score) })}</p>
        <button type="button" className="pixel-button" onClick={retry}>{copy.retry}</button>
      </div>}
    </div>
    <div className="pixel-room__footer">
      <button type="button" className="pixel-button" onClick={() => { press(); canvas.current?.focus({ preventScroll: true }); }}
        disabled={status === 'over'}>{status === 'ready' ? copy.ready : copy.action}</button>
      <button type="button" className="pixel-button" onClick={back}>{copy.lounge}</button>
    </div>
  </section>;
}
