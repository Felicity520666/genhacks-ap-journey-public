import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { COMMON_COPY, fill } from '../i18n/copy';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { useAudio } from '../audio/AudioContext';
import { coinBalance } from '../data/campusShop/catalog';
import {
  greenhouseCoinAt, GREENHOUSE_LAMPS, GREENHOUSE_LIGHT_SECONDS, GREENHOUSE_STARS, payPixelBreak,
  PIXEL_AVATARS, PIXEL_COPY, PIXEL_LOGO, type GreenhouseLampState, type PixelAvatar,
} from '../data/pixelBreak';
import { PIXEL_ACTIVITY_COPY } from '../data/pixelActivityCopy';
import { ARCADE_COPY } from '../data/arcadeCopy';
import type { Challenge } from '../data/arcadeMotion';
import PixelChallenge, { FLYERS, type Flyer } from './PixelChallenge';
import './PixelBreak.css';

const ASSETS = '/assets/pixel-break';
const avatars = (id: PixelAvatar) => `${ASSETS}/${id}.png`;
const directions = ['up', 'left', 'down', 'right'] as const;
type Direction = typeof directions[number];
type Position = { x: number; y: number };
type Copy = typeof PIXEL_COPY.en;
type Room = 'lounge' | 'garden';
type Mode = 'choose' | Room | 'won' | 'flight-select' | Challenge;
const roundId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
const vector: Record<Direction, readonly [number, number]> = { up: [0, -1], left: [-1, 0], down: [0, 1], right: [1, 0] };
const arrows = { up: '↑', left: '←', down: '↓', right: '→' } as const;
const poses = {
  up: [6, 7, 8], down: [3, 4, 5], left: [1, 0, 2], right: [1, 0, 2],
} as const;
const keyDirection: Record<string, Direction | undefined> = {
  arrowup: 'up', arrowleft: 'left', arrowdown: 'down', arrowright: 'right',
  w: 'up', a: 'left', s: 'down', d: 'right',
};
const START: Record<Room, Position> = { lounge: { x: 49, y: 76 }, garden: { x: 47, y: 79 } };
const LIGHT_SYMBOLS = { sun: '☀', moon: '☾' } as const;
const STATIONS = [
  { id: 'shelf', x: 14, y: 50 }, { id: 'runner', x: 36, y: 50 },
  { id: 'flight', x: 64, y: 50 }, { id: 'machine', x: 87, y: 50 },
] as const;
const GAME_STATIONS = STATIONS.filter(station => station.id !== 'shelf');
const clamp = (number: number, low: number, high: number) => Math.max(low, Math.min(high, number));
const distance = (a: Position, b: Position) => Math.hypot(a.x - b.x, (a.y - b.y) * .73);
const place = ({ x, y }: Position): CSSProperties => ({ left: `${x}%`, top: `${y}%` });

function move(position: Position, dx: number, dy: number, seconds: number, room: Room) {
  const length = Math.hypot(dx, dy);
  if (!length) return position;
  const x = clamp(position.x + 27 * dx * seconds / length, 13, 87);
  const y = clamp(position.y + 47 * dy * seconds / length, room === 'lounge' ? 50 : 28, 87);
  return position.x === x && position.y === y ? position : { x, y };
}

export default function PixelBreak({ close, leaveLabel }: { close: () => void; leaveLabel?: string }) {
  const { locale } = useLocale();
  const { save, updateSave } = useSaveContext();
  const { settings, updateSettings, setMusicOverride } = useAudio();
  const copy = PIXEL_COPY[locale];
  const arcade = ARCADE_COPY[locale];
  const [mode, setMode] = useState<Mode>('choose');
  const [avatar, setAvatar] = useState<PixelAvatar>('mushroom');
  const [round, setRound] = useState('');
  const [flyer, setFlyer] = useState<Flyer>('sparrow');
  const musicEnabled = settings.musicEnabled && !settings.muted;
  const inGame = mode === 'garden' || mode === 'runner' || mode === 'flight';
  const challenge = mode === 'runner' ? 'runner' : mode === 'flight' || mode === 'flight-select' ? 'flight' : undefined;
  const title = challenge ? arcade[challenge] : mode === 'lounge' || mode === 'choose' ? copy.lounge : copy.garden;
  const heading = useRef<HTMLHeadingElement>(null);
  const runnerRound = useRef('');
  const wallet = new Intl.NumberFormat(locale).format(coinBalance(save));
  const earned = new Intl.NumberFormat(locale).format(GREENHOUSE_STARS.length);
  const collectCoin = useCallback((index: number) => {
    updateSave(current => payPixelBreak(current, `${round}:${index}`, 1));
  }, [round, updateSave]);
  const completeGreenhouse = useCallback(() => setMode('won'), []);

  useEffect(() => {
    if (mode === 'choose' || mode === 'won' || mode.endsWith('-select')) heading.current?.focus({ preventScroll: true });
  }, [mode]);

  useEffect(() => {
    if (!inGame) return;
    setMusicOverride('pixel-arcade');
    return () => setMusicOverride(null);
  }, [inGame, setMusicOverride]);

  function toggleMusic() {
    updateSettings(musicEnabled ? { musicEnabled: false } : { musicEnabled: true, muted: false });
  }

  function startRound() {
    setRound(roundId());
    setMode('garden');
  }

  return <section className="pixel-break" aria-labelledby="pixel-break-title">
    <header className="pixel-break__header">
      <div>
        <h1 id="pixel-break-title" tabIndex={-1} ref={heading}><img src={PIXEL_LOGO} alt=""/>{title}</h1>
        <p className="pixel-break__wallet">{copy.wallet} <bdi>{wallet}</bdi></p>
      </div>
      <div className="pixel-room__actions">
        {inGame && <button type="button" className="pixel-button" aria-pressed={musicEnabled}
          onClick={toggleMusic}>{arcade.music}</button>}
        <button type="button" className="pixel-button" onClick={close}>{leaveLabel ?? copy.leave}</button>
      </div>
    </header>
    {mode === 'flight-select' ? <>
      <h2>{copy.choose}</h2>
      <div className="pixel-break__roster">
        {FLYERS.map(id => <button type="button" className="pixel-avatar" key={id} data-challenge-avatar={id}
          onClick={() => { setFlyer(id); setMode('flight'); }}>
          <AvatarPreview id={id} activity="flight"/><span>{arcade[id]}</span>
        </button>)}
      </div>
      <div className="pixel-room__footer"><button type="button" className="pixel-button" onClick={() => setMode('lounge')}>{arcade.lounge}</button></div>
    </> : mode === 'runner' || mode === 'flight' ? <PixelChallenge key={mode} game={mode} avatar={mode === 'flight' ? flyer : avatar}
      earnRunnerCoin={score => {
        if (score === 1) runnerRound.current = roundId();
        const id = `${runnerRound.current}:${score}`;
        updateSave(current => payPixelBreak(current, id, 1));
      }}
      complete={score => {
        if (mode !== 'flight') return;
        const id = roundId();
        updateSave(current => payPixelBreak(current, id, score));
      }}
      back={() => setMode('lounge')}/>
    : mode === 'choose' ? <>
      <h2>{copy.choose}</h2>
      <div className="pixel-break__roster">
        {PIXEL_AVATARS.map(id => <button type="button" className="pixel-avatar" key={id} data-pixel-avatar={id}
          onClick={() => { setAvatar(id); setMode('lounge'); }}>
          <AvatarPreview id={id} activity="runner"/>
          <span>{copy[id]}</span>
        </button>)}
      </div>
    </> : mode === 'won' ? <div className="pixel-break__result">
      <img src={avatars(avatar)} alt=""/>
      <p role="status">{fill(copy.earned, { coins: earned })}</p>
      <button type="button" className="pixel-button" onClick={startRound}>{copy.again}</button>
      <button type="button" className="pixel-button" onClick={() => setMode('lounge')}>{arcade.lounge}</button>
    </div> : <PixelRoom key={mode === 'garden' ? round : mode} room={mode} avatar={avatar} copy={copy} arcade={arcade}
      play={startRound} challenge={game => setMode(game === 'runner' ? 'runner' : 'flight-select')}
      collect={collectCoin} complete={completeGreenhouse} change={() => setMode('choose')}/>}
  </section>;
}

function AvatarPreview({ id, activity }: { id: PixelAvatar | Flyer; activity: Challenge }) {
  const flying = activity === 'flight';
  const sheet = flying ? `${id}-flight` : `${id}-room`;
  return <span className={`pixel-avatar__portrait${flying ? ' pixel-avatar__portrait--flight' : ''}`} aria-hidden="true">
    <img src={`${ASSETS}/${id}.png`} alt=""/>
    <span className="pixel-avatar__preview" style={{ backgroundImage: `url("${ASSETS}/motion/${sheet}.png")` }}/>
  </span>;
}

function PixelRoom({ room, avatar, copy, arcade, play, challenge, collect, complete, change }: {
  room: Room; avatar: PixelAvatar; copy: Copy; arcade: typeof ARCADE_COPY.en; play: () => void;
  challenge: (game: Challenge) => void; collect: (index: number) => void; complete: () => void; change: () => void;
}) {
  const { locale } = useLocale();
  const { playSfx } = useAudio();
  const activity = PIXEL_ACTIVITY_COPY[locale];
  const greenhouseGuide = fill(activity.guide, { seconds: GREENHOUSE_LIGHT_SECONDS });
  const garden = room === 'garden';
  const [position, setPosition] = useState(START[room]);
  const [facing, setFacing] = useState<Direction>('down');
  const [moving, setMoving] = useState(false);
  const [caughtCount, setCaughtCount] = useState(0);
  const [bookOpen, setBookOpen] = useState(false);
  const [lamp, setLamp] = useState<GreenhouseLampState>();
  const [seconds, setSeconds] = useState(0);
  const caught = useRef(new Set<number>());
  const keyboard = useRef(new Map<string, Direction>());
  const touches = useRef(new Map<number, Direction>());
  const stage = useRef<HTMLDivElement>(null);
  const near = garden ? undefined : STATIONS.find(station => distance(position, station) < 9);
  const nearbyLamp = garden ? GREENHOUSE_LAMPS.find(point => distance(position, point) < 8) : undefined;
  const light = seconds > 0 ? lamp?.light : undefined;
  const [idle, stepA, stepB] = poses[facing].map(index => `${index * 12.5}%`);

  const stationName = (id: typeof STATIONS[number]['id']) =>
    id === 'shelf' ? copy.shelf : id === 'machine' ? copy.garden : arcade[id];
  const gameGuides = { runner: activity.runnerTip, flight: activity.flightTip, machine: greenhouseGuide };
  const actionLabel = nearbyLamp ? activity[nearbyLamp.light] : near ? stationName(near.id) : undefined;

  function releaseMovement() {
    keyboard.current.clear();
    touches.current.clear();
  }

  function openBook() {
    releaseMovement();
    setBookOpen(true);
  }

  function interact() {
    if (nearbyLamp) {
      setSeconds(GREENHOUSE_LIGHT_SECONDS);
      setLamp({ light: nearbyLamp.light, until: performance.now() + GREENHOUSE_LIGHT_SECONDS * 1000 });
    } else if (near?.id === 'machine') play();
    else if (near?.id === 'shelf') openBook();
    else if (near) challenge(near.id);
  }

  useEffect(() => {
    stage.current?.focus({ preventScroll: true });
    const release = () => { keyboard.current.clear(); touches.current.clear(); };
    window.addEventListener('blur', release);
    let frame = 0;
    let previous = performance.now();
    let wasMoving = false;
    function tick(now: number) {
      const elapsed = Math.min(.04, (now - previous) / 1000);
      previous = now;
      let dx = 0;
      let dy = 0;
      for (const direction of new Set([...keyboard.current.values(), ...touches.current.values()])) {
        dx += vector[direction][0]; dy += vector[direction][1];
      }
      const active = dx !== 0 || dy !== 0;
      if (active !== wasMoving) { wasMoving = active; setMoving(active); }
      if (dy) setFacing(dy < 0 ? 'up' : 'down');
      else if (dx) setFacing(dx < 0 ? 'left' : 'right');
      if (active) setPosition(current => move(current, dx, dy, elapsed, room));
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => { window.removeEventListener('blur', release); cancelAnimationFrame(frame); };
  }, [room]);

  useEffect(() => {
    if (!lamp) return;
    const timer = window.setInterval(() => {
      const remaining = Math.max(0, Math.ceil((lamp.until - performance.now()) / 1000));
      setSeconds(remaining);
      if (!remaining) window.clearInterval(timer);
    }, 100);
    return () => window.clearInterval(timer);
  }, [lamp]);

  useEffect(() => {
    const index = greenhouseCoinAt(position, lamp, caught.current, performance.now());
    if (index < 0) return;

    caught.current.add(index);
    setCaughtCount(caught.current.size);
    collect(index);
    playSfx('pixel-coin');
    if (caught.current.size === GREENHOUSE_STARS.length) complete();
  }, [position, lamp, collect, complete, playSfx]);

  function keyDown(event: KeyboardEvent) {
    if (bookOpen) return;
    const key = event.key.toLowerCase();
    if (key === 'e' && actionLabel) {
      event.preventDefault();
      if (!event.repeat) interact();
      return;
    }
    const direction = keyDirection[key];
    if (!direction || event.altKey || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    keyboard.current.set(key, direction);
  }

  return <div className="pixel-room" onKeyDown={keyDown} onKeyUp={event => keyboard.current.delete(event.key.toLowerCase())}
    onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) releaseMovement();
    }}>
    <div className="pixel-room__info">
      <p id="pixel-room-guide">{garden ? greenhouseGuide : copy.move}</p>
      {garden && <p className="pixel-room__progress" aria-live="polite" data-pixel-progress={caughtCount}>✦ <bdi>{caughtCount}/{GREENHOUSE_STARS.length}</bdi></p>}
      {light && <p className="pixel-room__timer" data-light={light}>{fill(activity.timer, { lamp: activity[light], seconds })}</p>}
    </div>
    <div tabIndex={0} className={`pixel-room__board pixel-room__board--${room}`} ref={stage} role="group"
      data-pixel-room={room} aria-label={garden ? copy.garden : copy.lounge} aria-describedby="pixel-room-guide" dir="ltr">
      {!garden && <button type="button" className="pixel-shelf-target" aria-label={copy.shelf} onClick={openBook}/>}
      {!garden && STATIONS.map(station => <div key={station.id} className="pixel-station" style={place(station)}
        data-pixel-station={station.id} data-near={near?.id === station.id}>
        {(station.id === 'runner' || station.id === 'flight') &&
          <img className="pixel-station__kiosk" src={`${ASSETS}/${station.id}-kiosk.png`} alt=""/>}
        {near?.id === station.id && <kbd>E</kbd>}{stationName(station.id)}
      </div>)}
      {garden && GREENHOUSE_LAMPS.map(point =>
        <div key={point.light} className="pixel-station pixel-lamp" style={place(point)} data-light={point.light}
          data-active={point.light === light} data-near={point.light === nearbyLamp?.light}>
          {point.light === nearbyLamp?.light && <kbd>E</kbd>} {LIGHT_SYMBOLS[point.light]} {activity[point.light]}
        </div>)}
      {garden && GREENHOUSE_STARS.map((star, index) => !caught.current.has(index) &&
        <span key={index} className="pixel-star" style={place(star)} data-pixel-star={index} data-light={star.light}
          data-active={star.light === light} aria-hidden="true">
          {LIGHT_SYMBOLS[star.light]}
        </span>)}
      <div className="pixel-room__actor" style={place(position)} data-facing={facing} data-moving={moving}>
        <span className="pixel-room__sprite" role="img" aria-label={copy[avatar]}
          style={{ backgroundImage: `url("${ASSETS}/motion/${avatar}-room.png")`,
            '--pixel-idle': idle, '--pixel-step-a': stepA, '--pixel-step-b': stepB } as CSSProperties}/>
      </div>
    </div>
    <div className="pixel-room__footer">
      <div className="pixel-room__directions" role="group" aria-label={copy.move} dir="ltr">
        {directions.map(direction => {
          function nudge() {
            const [dx, dy] = vector[direction];
            setFacing(direction);
            setPosition(current => move(current, dx, dy, .09, room));
          }
          return <button type="button" className="pixel-button" key={direction} aria-label={copy[direction]} data-direction={direction}
            onPointerDown={event => {
              event.currentTarget.setPointerCapture(event.pointerId);
              touches.current.set(event.pointerId, direction);
              nudge();
            }} onLostPointerCapture={event => touches.current.delete(event.pointerId)}
            onPointerUp={event => touches.current.delete(event.pointerId)}
            onPointerCancel={event => touches.current.delete(event.pointerId)}
            onClick={event => { if (event.detail === 0) nudge(); }}>{arrows[direction]}</button>;
        })}
      </div>
      <div className="pixel-room__actions">
        <button type="button" className="pixel-button" disabled={!actionLabel} onClick={interact}><kbd>E</kbd> {actionLabel ?? copy.interact}</button>
        {!garden && <button type="button" className="pixel-button" onClick={change}>{copy.change}</button>}
      </div>
    </div>
    {bookOpen && <PixelBookshelf close={() => setBookOpen(false)}
      pages={GAME_STATIONS.map(({ id }) => ({ title: stationName(id), text: gameGuides[id] }))}
      title={copy.shelf}/>}
  </div>;
}

function PixelBookshelf({ close, pages, title }: { close: () => void; pages: { title: string; text: string }[]; title: string }) {
  const { locale } = useLocale();
  const { back, next } = COMMON_COPY[locale];
  const [page, setPage] = useState(0);
  const book = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = book.current;
    dialog?.showModal();
    return () => dialog?.close();
  }, []);

  function closeBook() {
    book.current?.close();
    close();
  }

  return <dialog ref={book} className="pixel-book" aria-label={title}
    onCancel={event => { event.preventDefault(); event.stopPropagation(); closeBook(); }}>
    <header className="pixel-room__info">
      <strong>{title}</strong>
      <button type="button" className="pixel-button" onClick={closeBook}>{PIXEL_ACTIVITY_COPY[locale].close}</button>
    </header>
    <article aria-live="polite">
      <h2>{pages[page].title}</h2>
      <p>{pages[page].text}</p>
    </article>
    <footer className="pixel-room__footer">
      <button type="button" className="pixel-button" disabled={!page} onClick={() => setPage(page - 1)}>{back}</button>
      <bdi>{page + 1}/{pages.length}</bdi>
      <button type="button" className="pixel-button" disabled={page === pages.length - 1} onClick={() => setPage(page + 1)}>{next}</button>
    </footer>
  </dialog>;
}
