import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { FITNESS_COPY } from '../data/fitnessRoomCopy';
import { useLocale } from '../i18n/LocaleContext';
import { fill } from '../i18n/copy';
import { GroundedFigure, GroundedStage, type StageCanvas } from './GroundedStage';
import Button from './Button';

const canvas: StageCanvas = [1599, 900];
// Positions are measured on the same uncropped illustration rendered below.
const equipment = [
  ['treadmill', 13, 67], ['dumbbells', 31, 49], ['pullup', 49, 23], ['rower', 62, 65], ['ball', 91, 58],
] as const;
type Station = (typeof equipment)[number][0];
type Copy = (typeof FITNESS_COPY)[keyof typeof FITNESS_COPY];
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const center = (value: number) => Math.abs(value - 50) <= 10;

export default function FitnessRoom({ schoolName, title, background, player, child, mirror, children }: {
  schoolName: string; title: string; background: string; player: string; child: boolean; mirror: boolean; children: ReactNode;
}) {
  const { locale } = useLocale();
  const copy = FITNESS_COPY[locale];
  const [station, setStation] = useState<Station>();
  const [session, setSession] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const stationTitle = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    (station ? stationTitle.current : heading.current)?.focus({ preventScroll: true });
  }, [station]);

  function open(next: Station) {
    if (station !== next) {
      setSession(0);
      setStation(next);
    }
  }

  return <div className="campus-explore__scene sports-explore-scene fitness-room">
    <div className="fitness-room__view">
      <GroundedStage background={background} className="sports-field__art" canvas={canvas}>
        <GroundedFigure src={player} mirror={mirror} at={[.36, .95, child ? .42 : .52]} canvas={canvas} role="player"/>
      </GroundedStage>
      {equipment.map(([id, x, y]) => <button key={id} type="button" className="fitness-hotspot"
        data-fitness-hotspot={id}
        style={{ '--hotspot-x': `${x}%`, '--hotspot-y': `${y}%` } as CSSProperties}
        aria-label={copy[id]} aria-pressed={station === id} title={copy[id]} onClick={() => open(id)}/>)}
    </div>
    <section className="campus-explore__panel">
      <p>{schoolName}</p>
      <h1 id="campus-explore-heading" ref={heading} tabIndex={-1}>{title}</h1>
      {!station && <>
        <p>{copy.simulated}</p>
        <p>{copy.choose}</p>
        <div className="campus-explore__actions">
          {equipment.map(([id]) => <Button key={id} data-fitness-station={id} onClick={() => open(id)}>{copy[id]}</Button>)}
        </div>
        {children}
      </>}
      {station && <div className="fitness-station" data-station={station}>
        <h2 ref={stationTitle} tabIndex={-1}>{copy[station]}</h2>
        <StationActivity key={`${station}-${session}`} station={station} copy={copy}/>
        <div className="campus-explore__actions">
          <Button variant="secondary" data-reset-station onClick={() => setSession(value => value + 1)}>{copy.reset}</Button>
          <Button variant="secondary" data-leave-station onClick={() => setStation(undefined)}>{copy.leave}</Button>
        </div>
      </div>}
    </section>
  </div>;
}

function StationActivity({ station, copy }: { station: Station; copy: Copy }) {
  switch (station) {
    case 'treadmill': return <Treadmill copy={copy}/>;
    case 'dumbbells': return <Dumbbells copy={copy}/>;
    case 'pullup': return <Pullup copy={copy}/>;
    case 'rower': return <Rower copy={copy}/>;
    case 'ball': return <Balance copy={copy}/>;
  }
}

function NumberControl({ label, unit, slider, value, min, max, step, onChange, disabled }: {
  label: string; unit?: string; slider?: string; value: number; min: number; max: number; step: number;
  onChange: (value: number) => void; disabled?: boolean;
}) {
  const [draft, setDraft] = useState<string>();
  function commit(next: number) {
    setDraft(undefined);
    if (Number.isFinite(next)) onChange(clamp(Math.round(next / step) * step, min, max));
  }
  return <div className="fitness-number">
    <label>{label}
      <span className="fitness-number__entry">
        <input type="number" inputMode={step < 1 ? 'decimal' : 'numeric'} aria-label={label}
          value={draft ?? value} min={min} max={max} step={step} disabled={disabled} dir="ltr"
          onChange={event => {
            const input = event.currentTarget;
            setDraft(input.value);
            if (input.value && input.validity.valid) onChange(input.valueAsNumber);
          }}
          onBlur={event => commit(event.currentTarget.valueAsNumber)}
          onKeyDown={event => {
            if (event.key === 'Enter') { event.preventDefault(); event.currentTarget.blur(); }
          }}/>
        {unit && <span>{unit}</span>}
      </span>
    </label>
    {slider && <input type="range" value={value} min={min} max={max} step={step}
      aria-label={fill(slider, { control: label })} dir="ltr" disabled={disabled}
      onChange={event => commit(event.target.valueAsNumber)}/>}
  </div>;
}

function Readout({ label, value, unit }: { label: string; value: number | string; unit?: string }) {
  return <div className="fitness-readout"><span>{label}</span> <output><bdi>{value}</bdi>{unit && <> {unit}</>}</output></div>;
}

function Treadmill({ copy }: { copy: Copy }) {
  const { locale } = useLocale();
  const [speed, setSpeed] = useState(5);
  const [state, setState] = useState<'idle' | 'running' | 'paused' | 'stopped'>('idle');
  const [session, setSession] = useState({ seconds: 0, distance: 0 });
  const running = state === 'running';

  useEffect(() => {
    if (!running) return;
    let previous = performance.now();
    const clock = setInterval(() => {
      const now = performance.now();
      const seconds = (now - previous) / 1000;
      previous = now;
      setSession(current => ({ seconds: current.seconds + seconds, distance: current.distance + seconds * speed / 3600 }));
    }, 100);
    return () => clearInterval(clock);
  }, [running, speed]);

  const start = () => {
    if (state === 'stopped') setSession({ seconds: 0, distance: 0 });
    setState('running');
  };
  return <>
    <NumberControl label={copy.speed} unit={copy.kilometresHour} slider={copy.slider} value={speed}
      min={1} max={12} step={.5} onChange={setSpeed}/>
    <div className="treadmill-belt" aria-hidden="true" data-running={running}
      style={{ '--belt-time': `${2 / speed}s` } as CSSProperties}/>
    <Readout label={copy.elapsed} value={Math.floor(session.seconds).toLocaleString(locale)} unit={copy.seconds}/>
    <Readout label={copy.distance} value={session.distance.toLocaleString(locale, { maximumFractionDigits: 4, minimumFractionDigits: 4 })} unit={copy.kilometres}/>
    <div className="campus-explore__actions">
      {running ? <Button data-fit-action="pause" onClick={() => setState('paused')}>{copy.pause}</Button>
        : <Button data-fit-action="run" onClick={start}>{state === 'paused' ? copy.resume : copy.run}</Button>}
      <Button data-fit-action="stop" variant="secondary" disabled={state === 'idle' || state === 'stopped'}
        onClick={() => setState('stopped')}>{copy.stop}</Button>
    </div>
  </>;
}

function Dumbbells({ copy }: { copy: Copy }) {
  const [weight, setWeight] = useState(5);
  const [target, setTarget] = useState(6);
  const [position, setPosition] = useState({ lifted: false, reps: 0 });
  const complete = position.reps >= target;
  return <>
    <NumberControl label={copy.weight} unit={copy.kilograms} slider={copy.slider} value={weight}
      min={5} max={20} step={5} onChange={setWeight} disabled={position.lifted || position.reps > 0}/>
    <NumberControl label={copy.targetReps} value={target} min={1} max={12} step={1}
      onChange={setTarget} disabled={position.lifted || position.reps > 0}/>
    <div className="fitness-lift-track" aria-hidden="true"><span className="fitness-weight" data-lifted={position.lifted}/></div>
    <Readout label={copy.reps} value={`${position.reps}/${target}`}/>
    <progress value={position.reps} max={target} aria-label={copy.reps}/>
    {complete ? <p role="status">{copy.targetDone}</p> :
      <div><Button data-fit-action="rep" onClick={() => setPosition(current => current.reps >= target ? current : ({
        lifted: !current.lifted, reps: current.reps + Number(current.lifted),
      }))}>{position.lifted ? copy.lower : copy.lift}</Button></div>}
  </>;
}

type PullPhase = 'down' | 'lifted' | 'holding' | 'ready';
function Pullup({ copy }: { copy: Copy }) {
  const [relaxed, setRelaxed] = useState(false);
  const [{ phase, cycles }, setCycle] = useState<{ phase: PullPhase; cycles: number }>({ phase: 'down', cycles: 0 });
  const clock = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(clock.current), []);

  const setPhase = (next: PullPhase) => setCycle(current => ({ ...current, phase: next }));

  function beginHold() {
    if (phase !== 'lifted' || clock.current !== undefined) return;
    setPhase('holding');
    clock.current = setTimeout(() => {
      clock.current = undefined;
      setPhase('ready');
    }, 650);
  }
  function release() {
    if (clock.current === undefined) return;
    clearTimeout(clock.current);
    clock.current = undefined;
    setPhase('lifted');
  }
  return <>
    <label className="fitness-option"><input type="checkbox" checked={relaxed} disabled={phase !== 'down'}
      onChange={event => setRelaxed(event.target.checked)}/>{copy.relaxed}</label>
    <div className="fitness-pullup-track" aria-hidden="true" data-phase={phase}><span/></div>
    <Readout label={copy.cycles} value={cycles}/>
    <div className="campus-explore__actions">
      <Button data-fit-action="lift" disabled={phase !== 'down'} onClick={() => setPhase('lifted')}>{copy.lift}</Button>
      <Button data-fit-action="hold" disabled={phase === 'down'} aria-disabled={phase === 'ready'}
        aria-describedby={!relaxed && (phase === 'lifted' || phase === 'holding') ? 'fitness-hold-guide' : undefined}
        audioCue={relaxed && phase === 'lifted' ? 'ui-activate' : false}
        onClick={() => { if (relaxed && phase === 'lifted') setPhase('ready'); }}
        onPointerDown={event => {
          if (!relaxed && phase === 'lifted') {
            event.currentTarget.setPointerCapture(event.pointerId);
            beginHold();
          }
        }}
        onPointerUp={release} onPointerCancel={release} onLostPointerCapture={release} onBlur={release}
        onKeyDown={event => {
          if (!relaxed && (event.key === ' ' || event.key === 'Enter')) {
            event.preventDefault();
            if (!event.repeat) beginHold();
          }
        }}
        onKeyUp={event => {
          if (!relaxed && (event.key === ' ' || event.key === 'Enter')) { event.preventDefault(); release(); }
        }}>{copy.hold}</Button>
      <Button data-fit-action="lower" disabled={phase !== 'ready'} onClick={() => setCycle(current =>
        current.phase === 'ready' ? { phase: 'down', cycles: current.cycles + 1 } : current
      )}>{copy.lower}</Button>
    </div>
    {(phase === 'lifted' || phase === 'holding') && !relaxed && <p id="fitness-hold-guide">{copy.holdGuide}</p>}
    {phase === 'holding' && <div className="fitness-hold-progress" role="progressbar" aria-label={copy.hold}><span/></div>}
    {phase === 'ready' && <p role="status">{copy.holdReady}</p>}
  </>;
}

function Rower({ copy }: { copy: Copy }) {
  const [stroke, setStroke] = useState({ driven: false, count: 0 });
  return <>
    <div className="fitness-row-track" aria-hidden="true" data-driven={stroke.driven}><span/></div>
    <meter value={stroke.driven ? 100 : 0} max={100} aria-label={copy.handle}/>
    <Readout label={copy.strokes} value={stroke.count}/>
    <div><Button data-fit-action="stroke" onClick={() => setStroke(current => ({
      driven: !current.driven, count: current.count + Number(current.driven),
    }))}>{stroke.driven ? copy.recover : copy.drive}</Button></div>
  </>;
}

const balanceEnd = 48;
function Balance({ copy }: { copy: Copy }) {
  const [untimed, setUntimed] = useState(false);
  const [phase, setPhase] = useState<'idle' | 'playing' | 'done'>('idle');
  const [target, setTarget] = useState({ position: 69, ticks: 0, score: 0 });
  const meter = useRef<HTMLDivElement>(null);

  useEffect(() => { if (phase === 'playing') meter.current?.focus({ preventScroll: true }); }, [phase]);

  useEffect(() => {
    if (phase !== 'playing' || untimed) return;
    const clock = setInterval(() => {
      setTarget(current => {
        if (current.ticks >= balanceEnd) return current;
        const drift = Math.sin(current.ticks * .52) * 6 + Math.cos(current.ticks * .23) * 3;
        return {
          position: clamp(current.position + drift, 4, 96),
          ticks: current.ticks + 1,
          score: current.score + Number(center(current.position)),
        };
      });
    }, 250);
    return () => clearInterval(clock);
  }, [phase, untimed]);
  useEffect(() => { if (phase === 'playing' && target.ticks === balanceEnd) setPhase('done'); }, [phase, target.ticks]);

  function move(change: number) {
    if (phase === 'playing') setTarget(current => ({ ...current, position: clamp(current.position + change, 4, 96) }));
  }

  return <div className="fitness-balance" onKeyDown={event => {
    if (phase === 'playing' && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -8 : 8);
    }
  }}>
    <label className="fitness-option"><input type="checkbox" checked={untimed} disabled={phase !== 'idle'}
      onChange={event => setUntimed(event.target.checked)}/>{copy.untimed}</label>
    <div className="fitness-balance-track" dir="ltr" role="meter" ref={meter} tabIndex={-1} aria-label={copy.target}
      aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(target.position)}
      aria-valuetext={center(target.position) ? copy.centered : copy.offCenter}>
      <span style={{ left: `${target.position}%` }}/>
    </div>
    <p>{center(target.position) ? copy.centered : copy.offCenter}</p>
    {!untimed && <>
      <Readout label={copy.inZone} value={Math.floor(target.score / 4)} unit={copy.seconds}/>
      <progress value={target.ticks} max={balanceEnd} aria-label={copy.elapsed}/>
    </>}
    {phase === 'idle' && <div><Button data-fit-action="balance" onClick={() => setPhase('playing')}>{copy.startBalance}</Button></div>}
    {phase === 'playing' && <div className="campus-explore__actions">
      <Button data-fit-action="left" onClick={() => move(-8)}>{copy.left}</Button>
      <Button data-fit-action="right" onClick={() => move(8)}>{copy.right}</Button>
      <Button data-fit-action="stop" variant="secondary" onClick={() => setPhase('done')}>{copy.stop}</Button>
    </div>}
    {phase === 'done' && <p role="status">{copy.balanceDone}</p>}
  </div>;
}
