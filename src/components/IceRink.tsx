import { useEffect, useRef, useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { useAudio } from '../audio/AudioContext';
import { useSaveContext } from '../hooks/SaveContext';
import { APPEARANCE_COPY, RINK_APPEARANCE_COPY } from '../data/appearanceCopy';
import { iceRinkCopy } from '../data/iceRinkCopy';
import { campusLifeCopy } from '../data/campusLifeCopy';
import { appliedCampusOutfit } from '../data/campusLook';
import { campusSchool } from '../data/campusExploration';
import { savedHairLook, type HairLook } from '../data/salonDye';
import { resolveRinkEquipment } from '../data/avatarRig';
import { useAvatarRender } from '../hooks/useRegisteredAvatar';
import type { AppearanceId } from '../types/save';
import { GroundedFigure } from './GroundedStage';
import Button from './Button';

type Copy = ReturnType<typeof iceRinkCopy>;
type Mode = 'course' | 'free' | 'target';
const COURSE = [[105.6, 133.2], [147.2, 113.4], [188.8, 140.4], [227.2, 115.2], [265.6, 136.8]] as const;
const START = [60.8, 136.8] as const;
const canvas = [320, 180] as const;
const arrows = {
  ArrowUp: ['up', '↑', 0, -1], ArrowDown: ['down', '↓', 0, 1],
  ArrowLeft: ['left', '←', -1, 0], ArrowRight: ['right', '→', 1, 0],
} as const;
type Arrow = keyof typeof arrows;
const keys = Object.keys(arrows) as Arrow[];
const TARGETS = [160, 112, 208] as const;
const between = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export default function IceRink({ appearance, child, background, title, schoolName, children }: {
  appearance: AppearanceId; child: boolean; background: string; title: string; schoolName: string; children: React.ReactNode;
}) {
  const { locale } = useLocale();
  const { save } = useSaveContext();
  const copy = iceRinkCopy(locale);
  const [mode, setMode] = useState<Mode>(child ? 'target' : 'course');
  const [run, setRun] = useState(0);
  const [checkpoint, setCheckpoint] = useState(0);
  const look: HairLook = child ? { style: 'original', dye: 'natural' } : savedHairLook(save);
  const equipment = resolveRinkEquipment(appearance, look, appliedCampusOutfit(save), child ? 'child' : save.character?.ageStage ?? 'teen', campusSchool(save) ?? undefined);
  const picture = useAvatarRender(equipment.kind === 'skater' ? equipment.plan : { kind: 'unavailable' });
  const natural = useAvatarRender(equipment.kind === 'skater' ? { kind: 'complete', src: equipment.naturalSrc } : { kind: 'unavailable' });
  const rinkReady = equipment.kind === 'skater' && picture.status === 'ready' && natural.status === 'ready';
  const skate = mode !== 'target' && rinkReady;
  const unavailable = equipment.kind === 'unavailable' || picture.status === 'unavailable' || natural.status === 'unavailable';
  const currentCopy = RINK_APPEARANCE_COPY[locale];
  const skateSprite = picture.src;
  const restart = () => { setRun(current => current + 1); setCheckpoint(0); };

  return <div className="campus-explore__scene rink-layout" data-rink-mode={unavailable ? "target" : mode} data-rink-identity={appearance} data-rink-hairstyle={look.style}>
    {skate && equipment.kind === 'skater' ? <Skate key={run} src={skateSprite} geometrySource={equipment.naturalSrc} copy={copy} background={background} course={mode === 'course'} onCheckpoint={setCheckpoint}/>
      : <img className="ice-rink-scene" src={background} alt=""/>}
    <section className="campus-explore__panel">
      <p>{schoolName}</p>
      <h1 id="campus-explore-heading" tabIndex={-1}>{title}</h1>
      {skate && equipment.kind === "skater" && equipment.gear === "rink-rental" && <p className="appearance-notice" data-rink-gear="rink-rental">{currentCopy.gear}</p>}
      {unavailable && <p role="status">{equipment.kind === 'unavailable' && equipment.reason === 'age' ? currentCopy.child : currentCopy.assetMissing}</p>}
      {mode !== 'target' && !unavailable && !rinkReady && <p role="status">{APPEARANCE_COPY[locale].loading}</p>}
      <div className="campus-explore__actions" role="group" aria-label={title}>
        {(['course', 'free', 'target'] as const).map(id => <Button key={id} variant={mode === id ? 'primary' : 'secondary'}
          aria-pressed={(unavailable ? "target" : mode) === id} disabled={id !== 'target' && !rinkReady} onClick={() => { if (id !== mode) { setMode(id); restart(); } }}>{copy[id]}</Button>)}
      </div>
      {mode === 'course' && skate && <>
        <p role="status">{checkpoint === COURSE.length ? copy.courseDone : <>{copy.checkpoints} <bdi dir="ltr">{checkpoint}/{COURSE.length}</bdi></>}</p>
        <div><Button variant="secondary" onClick={restart}>{copy.restart}</Button></div>
      </>}
      {(mode === 'target' || unavailable) && <TargetPractice copy={copy}/>}
      {children}
    </section>
  </div>;
}

function RinkMarkings() {
  return <>
    <rect x="2" y="2" width="316" height="176" rx="28" fill="#eff7f6" stroke="#8aafb8" strokeWidth="4"/>
    <path d="M160 3v174" stroke="#c99096" strokeWidth="2"/>
    <path d="M81 4v172m158-172v172" stroke="#a6c5db" strokeWidth="2"/>
    <g fill="none" stroke="#c99096" strokeWidth="1.4">
      <circle cx="160" cy="90" r="21"/>
      <circle cx="49" cy="48" r="17"/><circle cx="49" cy="132" r="17"/>
      <circle cx="271" cy="48" r="17"/><circle cx="271" cy="132" r="17"/>
    </g>
  </>;
}

function Skate({ copy, src, geometrySource, background, course, onCheckpoint }: {
  copy: Copy; src: string; geometrySource: string; background: string; course: boolean;
  onCheckpoint: (checkpoint: number) => void;
}) {
  const [next, setNext] = useState(0);
  const controls = useRef<HTMLDivElement>(null);
  const marker = useRef<SVGGElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const keyboard = useRef(new Set<Arrow>());
  const pointers = useRef(new Map<number, Arrow>());

  useEffect(() => {
    controls.current?.closest('dialog')?.scrollTo({ top: 0 });
    controls.current?.focus({ preventScroll: true });
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const clear = () => { keyboard.current.clear(); pointers.current.clear(); };
    window.addEventListener('blur', clear);
    let frame = 0, previous = performance.now();
    let [x, y]: [number, number] = [...START];
    let vx = 0, vy = 0, checkpoint = 0;
    function tick(now: number) {
      const seconds = Math.min((now - previous) / 1000, .04);
      previous = now;
      let dx = 0, dy = 0;
      for (const key of new Set([...keyboard.current, ...pointers.current.values()])) {
        dx += arrows[key][2];
        dy += arrows[key][3];
      }
      const axis = Math.hypot(dx, dy);
      const blend = 1 - Math.exp(-(axis ? 7 : motion.matches ? 18 : 3.8) * seconds);
      vx += ((axis ? dx * 120 / axis : 0) - vx) * blend;
      vy += ((axis ? dy * 120 / axis : 0) - vy) * blend;
      const nextX = between(x + vx * seconds, 41.6, 294.4);
      const nextY = between(y + vy * seconds, 102.6, 156.6);
      if (nextX === 41.6 || nextX === 294.4) vx = 0;
      if (nextY === 102.6 || nextY === 156.6) vy = 0;
      x = nextX;
      y = nextY;
      // The recovered side art is complete and correctly grounded. Do not
      // mirror asymmetrical clips/faces or guess toward/away asset paths.
      const perspective = .81 + (y - 102.6) / 54 * .29;
      marker.current?.setAttribute('transform', `translate(${x} ${y}) scale(${perspective})`);
      trail.current?.setAttribute('d', `M 0 4 L ${-vx * .14} ${4 - vy * .14}`);
      if (course && checkpoint < COURSE.length) {
        const [gx, gy] = COURSE[checkpoint];
        if (Math.hypot(x - gx, y - gy) <= 12) {
          checkpoint++;
          setNext(checkpoint);
          onCheckpoint(checkpoint);
        }
      }
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('blur', clear); };
  }, [course, onCheckpoint]);

  return <div className="ice-rink-game" ref={controls} role="group" tabIndex={0} aria-label={course ? copy.course : copy.free}
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) { keyboard.current.clear(); pointers.current.clear(); } }}
    onKeyDown={event => {
      if (!keys.includes(event.key as Arrow)) return;
      event.preventDefault();
      keyboard.current.add(event.key as Arrow);
    }}
    onKeyUp={event => keyboard.current.delete(event.key as Arrow)}>
    <p>{course ? copy.courseGuide : copy.skateGuide}</p>
    <svg className="ice-rink-board ice-rink-board--scenic" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <image href={background} width="320" height="180"/>
      {course && next < COURSE.length && <g transform={`translate(${COURSE[next].join(' ')})`} data-ice-checkpoint={next+1}>
        <circle r="8" stroke="#143650" strokeWidth="1.5" fill="#ffdd8a"/>
        <text y="3.1" textAnchor="middle" fill="#152b40" fontSize="9" fontWeight="bold">{next+1}</text>
      </g>}
      <g ref={marker} transform={`translate(${START.join(' ')})`} className="ice-rink-skater" data-rink-footwear="ice-skates">
        <path ref={trail} d="M 0 0 L 0 0" stroke="#355b77" strokeWidth="2" strokeLinecap="round" opacity=".75"/>
        <GroundedFigure src={src} geometrySource={geometrySource} at={[0, 0, .225]} role="skater" canvas={canvas} alignSole useFrameHeight/>
      </g>
    </svg>
    <div className="ice-rink-directions" role="group" aria-label={copy.direction} dir="ltr">
      {keys.map(key => {
        const [label, symbol] = arrows[key];
        const release = (id: number) => { pointers.current.delete(id); };
        return <Button key={key} variant="secondary" audioCue={false}
          aria-label={copy[label]} aria-keyshortcuts={key}
          onPointerDown={event => {
            event.currentTarget.setPointerCapture(event.pointerId);
            pointers.current.set(event.pointerId, key);
          }}
          onPointerUp={event => release(event.pointerId)}
          onPointerCancel={event => release(event.pointerId)}
          onLostPointerCapture={event => release(event.pointerId)}
          onKeyDown={event => {
            if (event.key === ' ' || event.key === 'Enter') { event.preventDefault(); keyboard.current.add(key); }
          }}
          onKeyUp={event => {
            if (event.key === ' ' || event.key === 'Enter') keyboard.current.delete(key);
          }}>{symbol}</Button>;
      })}
    </div>
  </div>;
}

function TargetPractice({ copy }: { copy: Copy }) {
  const { locale } = useLocale();
  const { save, updateSave } = useSaveContext();
  const { playSfx } = useAudio();
  const [aim, setAim] = useState(160);
  const [shots, setShots] = useState<boolean[]>([]);
  const [flight, setFlight] = useState<{ aim: number; hit: boolean } | null>(null);
  const puck = useRef<SVGEllipseElement>(null);
  const slider = useRef<HTMLInputElement>(null);
  const busy = useRef(false);
  const score = shots.filter(Boolean).length;
  const finished = shots.length === TARGETS.length;
  const target = TARGETS[Math.min(shots.length, TARGETS.length - 1)];

  useEffect(() => { slider.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => {
    if (!flight) return;
    const start = performance.now();
    const duration = matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 510;
    let frame = 0;
    function animate(now: number) {
      if (!flight) return;
      const progress = duration ? Math.min(1, (now - start) / duration) : 1;
      puck.current?.setAttribute('cx', String(160 + (flight.aim - 160) * progress));
      puck.current?.setAttribute('cy', String(152 - 117 * progress));
      if (progress < 1) { frame = requestAnimationFrame(animate); return; }
      const next = [...shots, flight.hit];
      const hits = next.filter(Boolean).length;
      if (next.length === TARGETS.length) {
        updateSave(current => {
          const progress = current.campusExploration ?? { visited: [], rewarded: [] };
          if (hits <= (progress.bestDrills?.target ?? 0)) return {};
          return { campusExploration: { ...progress, bestDrills: { ...progress.bestDrills, target: hits } } };
        });
      }
      playSfx(flight.hit ? 'correct-answer' : 'incorrect-answer');
      setShots(next);
      setFlight(null);
      busy.current = false;
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [flight, shots, updateSave, playSfx]);

  function shoot() {
    if (busy.current || finished) return;
    busy.current = true;
    puck.current?.setAttribute('cx', '160');
    puck.current?.setAttribute('cy', '152');
    setFlight({ aim, hit: Math.abs(aim - target) <= 12 });
  }

  return <div className="ice-rink-game">
    <p>{copy.targetGuide}</p>
    <svg className="ice-rink-board ice-rink-board--target" viewBox="0 0 320 180" aria-hidden="true"
      onPointerDown={event => {
        if (flight || finished) return;
        const box = event.currentTarget.getBoundingClientRect();
        setAim(between(Math.round((event.clientX - box.left) * 320 / box.width), 64, 256));
      }}>
      <RinkMarkings/>
      <rect x="58" y="17" width="204" height="36" rx="6" fill="#faf2e9" stroke="#a95963" strokeWidth="3"/>
      <path d="M160 152L0 35H320z" fill="#eff7f6" opacity=".25"/>
      <circle cx={target} cy="35" r="13" fill="#a44d62"/>
      <circle cx={target} cy="35" r="8" fill="#fff7e7"/>
      <circle cx={target} cy="35" r="4" fill="#a44d62"/>
      {!finished && !flight && <path d={`M160 152L${aim} 35`} stroke="#476b87" strokeWidth="2" strokeDasharray="5 5"/>}
      <ellipse ref={puck} cx="160" cy="152" rx="6" ry="4" fill="#342939"/>
    </svg>
    {!finished && <label className="ice-rink-aim-input">{copy.aim}
      <input ref={slider} aria-label={copy.aim} type="range" min="64" max="256" value={aim} dir="ltr"
        onChange={event => { if (!busy.current) setAim(Number(event.target.value)); }}/>
    </label>}
    <div className="campus-explore__actions">
      {finished ? <Button onClick={() => {
        setShots([]); setAim(160);
        puck.current?.setAttribute('cx', '160'); puck.current?.setAttribute('cy', '152');
      }}>{copy.retry}</Button> : <Button disabled={Boolean(flight)} audioCue={false} onClick={shoot}>{copy.shoot}</Button>}
    </div>
    <p role="status">
      {shots.length > 0 && <>{shots[shots.length - 1] ? copy.hit : copy.miss} </>}
      {finished ? <>{copy.final} <bdi dir="ltr">{score}/3</bdi></>
        : <>{copy.shots} <bdi dir="ltr">{shots.length}/3</bdi></>}
      {' · '}{campusLifeCopy(locale).best} <bdi dir="ltr">{save.campusExploration?.bestDrills?.target ?? 0}/3</bdi>
    </p>
  </div>;
}
