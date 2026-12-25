import { useEffect, useRef, useState } from 'react';
import { ROOM_ACTIVITY_COPY } from '../data/campusRoomActivitiesCopy';
import { WORKSHOP_GLIDER_COPY } from '../data/workshopGliderCopy';
import { fill } from '../i18n/copy';
import { useLocale } from '../i18n/LocaleContext';
import Button from './Button';
import RoomSequence from './RoomSequence';
import './WorkshopGlider.css';

const craft = {
  dart: { travel: 176, lift: 53, duration: 1900 },
  broad: { travel: 252, lift: 28, duration: 3000 },
  winglet: { travel: 223, lift: 15, duration: 2560 },
} as const;
type Wing = keyof typeof craft;
const wings = ['dart', 'broad', 'winglet'] as const;
const prop = (wing: Wing) => `/assets/props/workshop-glider/${wing}.webp`;

export default function WorkshopGlider() {
  const { locale } = useLocale();
  const copy = WORKSHOP_GLIDER_COPY[locale];
  const room = ROOM_ACTIVITY_COPY[locale];
  const [wing, setWing] = useState<Wing>('dart');
  const [front, setFront] = useState(false);
  const [flight, setFlight] = useState<'ready' | 'flying' | 'landed'>('ready');
  const stage = useRef<SVGSVGElement>(null);
  const settings = craft[wing];
  const start = front ? 79 : 35;
  const end = start + settings.travel;
  const path = `M ${start} 76 C ${start + 32} ${settings.lift}, ${end - 73} ${settings.lift}, ${end} 116`;
  const simulationDistance = (end - start) / 36;

  useEffect(() => {
    if (flight !== 'flying') return;
    const finish = window.setTimeout(() => setFlight('landed'), settings.duration);
    return () => window.clearTimeout(finish);
  }, [flight, settings.duration]);

  function launch() {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    stage.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    setFlight(reduced ? 'landed' : 'flying');
  }

  return <RoomSequence activity="glider" flight={{
    launch,
    locked: flight === 'flying',
    reset: () => { setFlight('ready'); setWing('dart'); setFront(false); },
    label: flight === 'flying' ? copy.flying : room.launch,
    controls: <>
      <div className="workshop-glider__options">
        <fieldset disabled={flight === 'flying'}>
          <legend>{copy.wingShape}</legend>
          <div className="workshop-glider__wings">
            {wings.map(shape => <Button key={shape} variant="secondary" aria-pressed={wing === shape} onClick={() => {
              setWing(shape);
              setFlight('ready');
            }}>
              <img src={prop(shape)} alt=""/>
              {copy[shape]}
            </Button>)}
          </div>
        </fieldset>
        <fieldset disabled={flight === 'flying'}>
          <legend>{copy.launchPoint}</legend>
          <div className="campus-explore__actions">
            <Button variant="secondary" aria-pressed={!front} onClick={() => { setFront(false); setFlight('ready'); }}>{copy.far}</Button>
            <Button variant="secondary" aria-pressed={front} onClick={() => { setFront(true); setFlight('ready'); }}>{copy.near}</Button>
          </div>
        </fieldset>
      </div>
      <svg key={flight} ref={stage} className="workshop-glider__flight" viewBox="0 0 360 143" aria-hidden="true" data-flight={flight} data-wing={wing}>
        <defs>
          <linearGradient id="workshop-runway" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#faf2e1"/><stop offset="100%" stopColor="#ddd7b9"/>
          </linearGradient>
        </defs>
        <rect width="360" height="143" rx="10" fill="url(#workshop-runway)"/>
        <path d="M12 118h336" stroke="#7e7c63" strokeWidth="1"/>
        {[35, 79].map(mark => <path key={mark} d={`M${mark} 113v13`} stroke={mark === start ? '#345c4b' : '#958972'} strokeWidth="2"/>)}
        <path d="M325 107v21m0-19h14l-4 4 4 4h-14" fill="#b77e37" stroke="#6c4a24" strokeWidth="1.4"/>
        {flight !== 'ready' && <path d={path} fill="none" stroke="#617963" strokeDasharray="4 4" strokeWidth="2"/>}
        {flight === 'flying'
          ? <image href={prop(wing)} x="-25" y="-25" width="50" height="50">
              <animateMotion dur={`${settings.duration}ms`} path={path} rotate="auto" fill="freeze"/>
            </image>
          : <image href={prop(wing)} x={(flight === 'landed' ? end : start) - 27}
              y={flight === 'landed' ? 87 : 48} width="54" height="54"/>}
      </svg>
      {flight === 'landed' && <p role="status">{fill(copy.landed, {
        distance: new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(simulationDistance),
      })}</p>}
    </>,
  }}/>;
}
