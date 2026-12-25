import { useEffect, useRef, useState } from 'react';
import { useAudio } from '../audio/AudioContext';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { campusLifeCopy } from '../data/campusLifeCopy';
import { gymDrillCopy } from '../data/gymDrillCopy';
import { iceRinkCopy } from '../data/iceRinkCopy';
import { GYM_PRACTICE_BACKGROUND } from '../data/campusExploration';
import Button from './Button';

type Sport = 'basketball' | 'volleyball';
const baskets = [{ aim: 50, power: 70 }, { aim: 32, power: 60 }, { aim: 68, power: 82 }, { aim: 42, power: 66 }, { aim: 57, power: 75 }];
const zones = [2, 1, 3, 1, 2];
const hoop = { x: 194, y: 71 };
const roundLength = 5;
const landingX = (zone: number) => 81 + (zone - 1) * 76;

export default function GymDrills({ onPractice }: { onPractice: () => void }) {
  const { locale } = useLocale();
  const life = campusLifeCopy(locale);
  const [sport, setSport] = useState<Sport | null>(null);
  return <div className="campus-life-activity">
    <div className="campus-explore__actions">
      {(['basketball', 'volleyball'] as const).map(id => <Button key={id} aria-pressed={sport === id}
        onClick={() => { setSport(id); onPractice(); }}>{life[id]}</Button>)}
    </div>
    {sport && <Drill key={sport} sport={sport}/>}
  </div>;
}

function Drill({ sport }: { sport: Sport }) {
  const { locale } = useLocale();
  const { save, updateSave } = useSaveContext();
  const { playSfx } = useAudio();
  const copy = gymDrillCopy(locale);
  const life = campusLifeCopy(locale);
  const shared = iceRinkCopy(locale);
  const basketball = sport === 'basketball';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [relaxed, setRelaxed] = useState(reduced);
  const [attempt, setAttempt] = useState<boolean[]>([]);
  const [aim, setAim] = useState(50);
  const [power, setPower] = useState(48);
  const [zone, setZone] = useState(2);
  const [flight, setFlight] = useState<{ x: number; y: number; hit: boolean } | null>(null);
  const [landed, setLanded] = useState<{ x: number; y: number } | null>(null);
  const ball = useRef<SVGCircleElement>(null);
  const locked = useRef(false);
  const marker = useRef<HTMLSpanElement>(null);
  const phase = useRef(0);
  const attemptIndex = Math.min(attempt.length, roundLength - 1);
  const basket = baskets[attemptIndex];
  const targetZone = zones[attemptIndex];
  const made = attempt.filter(Boolean).length;
  const finished = attempt.length === roundLength;
  const endX = hoop.x + (aim - basket.aim) * 1.65;
  const endY = hoop.y - (power - basket.power) * .9;
  const originX = 153 - (basket.aim - 50) * 1.6;

  useEffect(() => {
    if (basketball || relaxed || finished || flight) return;
    const start = performance.now();
    let frame = 0;
    function advance(now: number) {
      const distance = ((now - start) / 17) % 200;
      phase.current = distance <= 100 ? distance : 200 - distance;
      if (marker.current) marker.current.style.left = `${phase.current}%`;
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [basketball, relaxed, finished, attempt.length, flight]);

  useEffect(() => {
    if (!flight) return;
    let frame = 0;
    const start = performance.now();
    const duration = reduced ? 0 : 460;
    function animate(now: number) {
      if (!flight) return;
      const elapsed = duration ? Math.min(1, (now - start) / duration) : 1;
      ball.current?.setAttribute('cx', String(originX + (flight.x - originX) * elapsed));
      ball.current?.setAttribute('cy', String(165 + (flight.y - 165) * elapsed - 90 * elapsed * (1 - elapsed)));
      if (elapsed < 1) { frame = requestAnimationFrame(animate); return; }
      const next = [...attempt, flight.hit];
      setAttempt(next);
      setLanded(flight);
      setFlight(null);
      locked.current = false;
      playSfx(flight.hit ? 'correct-answer' : 'incorrect-answer');
      if (next.length === roundLength && (basketball || !relaxed)) {
        const score = next.filter(Boolean).length;
        updateSave(current => {
          const campus = current.campusExploration ?? { visited: [], rewarded: [] };
          if (score <= (campus.gymBest?.[sport] ?? 0)) return {};
          return { campusExploration: { ...campus, gymBest: { ...campus.gymBest, [sport]: score } } };
        });
      }
    }
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [flight, attempt, basketball, relaxed, reduced, sport, originX, playSfx, updateSave]);

  function act() {
    if (finished || locked.current) return;
    locked.current = true;
    setLanded(null);
    const onTime = relaxed || Math.abs(phase.current - 50) <= 15;
    setFlight(basketball
      ? { x: endX, y: endY, hit: Math.abs(aim - basket.aim) <= 7 && Math.abs(power - basket.power) <= 8 }
      : { x: landingX(zone), y: onTime ? 138 : 168, hit: zone === targetZone && onTime });
  }

  return <section className="campus-life-drill">
    <h2>{life[sport]}</h2>
    <p>{basketball ? copy.basketballGuide : relaxed ? copy.relaxedGuide : copy.volleyballGuide}</p>
    <svg className="ice-rink-board gym-practice-court" viewBox="0 0 320 180" aria-hidden="true">
      <image href={GYM_PRACTICE_BACKGROUND} width="320" height="180"/>
      {basketball ? !flight && !finished && <>
        <path d={`M${originX} 165 Q${(originX + endX) / 2} ${(165 + endY) / 2 - 45} ${endX} ${endY}`}
          stroke="#fff9df" strokeWidth="2" strokeDasharray="4 4" fill="none"/>
        <circle cx={endX} cy={endY} r="4" fill="none" stroke="#fff9df" strokeWidth="2"/>
      </> : [1, 2, 3].map(id => <g key={id}>
        <rect x={landingX(id) - 34} y="120" width="68" height="32" rx="5"
          fill={id === targetZone ? '#587b68dd' : '#f4e8d284'} stroke={zone === id ? '#fdebab' : '#ffffdf'} strokeWidth={zone === id ? 3 : 1}/>
        <text x={landingX(id)} y="142" textAnchor="middle" fill={id === targetZone ? 'white' : '#482e28'}>{id}</text>
      </g>)}
      {flight && <circle ref={ball} cx={originX} cy="165" r="5.5" fill={basketball ? '#da7943' : '#ffefcb'} stroke="#69443c"/>}
      {landed && <circle cx={landed.x} cy={landed.y} r="5.5" fill={basketball ? '#da7943' : '#ffefcb'} stroke="#69443c"/>}
    </svg>
    {basketball ? <>
      {!finished && <>
        <label className="ice-rink-aim-input">{shared.aim}<input type="range" dir="ltr" value={aim} disabled={Boolean(flight)} onChange={event => setAim(Number(event.target.value))}/></label>
        <label className="ice-rink-aim-input">{copy.power}<input type="range" dir="ltr" value={power} disabled={Boolean(flight)} onChange={event => setPower(Number(event.target.value))}/></label>
      </>}
    </> : <>
      <label><input type="checkbox" checked={relaxed} disabled={attempt.length > 0 || Boolean(flight)}
        onChange={event => setRelaxed(event.target.checked)}/> {copy.relaxed}</label>
      <div className="gym-drill-zones" role="group" aria-label={copy.zone} dir="ltr">
        {[1, 2, 3].map(id => <Button key={id} disabled={finished || Boolean(flight)} aria-pressed={zone === id}
          variant={id === targetZone ? 'primary' : 'secondary'}
          aria-label={`${copy.zone} ${id}${id === targetZone ? ` · ${life.aim}` : ''}`} onClick={() => setZone(id)}>{id}</Button>)}
      </div>
      {!relaxed && !finished && <><p>{copy.timing}</p><div className="campus-life-aim" aria-hidden="true"><span ref={marker}/></div></>}
    </>}
    <div className="campus-explore__actions">
      {finished ? <Button onClick={() => { setAttempt([]); setAim(50); setPower(48); setZone(2); setLanded(null); }}>{life.retry}</Button>
        : <Button audioCue={false} disabled={Boolean(flight)} onClick={act}>{basketball ? life.shoot : life.serve}</Button>}
    </div>
    <p role="status">
      {attempt.length > 0 && <>{attempt[attempt.length - 1] ? shared.hit : shared.miss} </>}
      {finished ? <>{shared.final} <bdi dir="ltr">{made}/{roundLength}</bdi></>
        : <>{shared.shots} <bdi dir="ltr">{attempt.length}/{roundLength}</bdi></>}
      {' · '}{life.best} <bdi dir="ltr">{save.campusExploration?.gymBest?.[sport] ?? 0}/{roundLength}</bdi>
    </p>
  </section>;
}
