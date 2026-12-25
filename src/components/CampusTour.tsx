import { useEffect, useRef, useState } from 'react';
import { CAMPUS_TOUR_COPY, campusTourBackground, TOUR_STOPS } from '../data/campusTour';
import { useLocale } from '../i18n/LocaleContext';
import type { SchoolId } from '../types/save';
import Button from './Button';
import CourtyardStage from './CourtyardStage';
import AppearanceNotice from './AppearanceNotice';
import type { AvatarRender } from '../hooks/useRegisteredAvatar';

export default function CampusTour({ school, schoolName, onExit, player, playerArt, facesRight, child }: {
  school: SchoolId;
  schoolName: string;
  onExit: () => void;
  player: string;
  playerArt: AvatarRender;
  facesRight: boolean;
  child?: boolean;
}) {
  const { locale } = useLocale();
  const copy = CAMPUS_TOUR_COPY[locale];
  const [stop, setStop] = useState(0);
  const [departing, setDeparting] = useState<number | null>(null);
  const [failed, setFailed] = useState<number[]>([]);
  const loads = useRef(new Map<number, Promise<void>>());
  const busy = useRef(false);
  const active = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);

  function load(index: number) {
    const cached = loads.current.get(index);
    if (cached) return cached;
    const image = new Image();
    image.src = campusTourBackground(school, index);
    const promise = image.decode();
    loads.current.set(index, promise);
    return promise;
  }

  useEffect(() => {
    active.current = true;
    void load(0).catch(() => { if (active.current) setFailed(indices => [...indices, 0]); });
    return () => { active.current = false; };
  }, [school]);

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    if (stop < TOUR_STOPS.length - 1) void load(stop + 1).catch(() => undefined);
  }, [stop, school]);

  async function move(index: number) {
    if (busy.current) return;
    busy.current = true;
    setDeparting(stop);
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.all([
        Promise.race([load(index), new Promise<void>((_, reject) => {
          timeout = setTimeout(() => reject(new Error('Campus image timed out')), 3000);
        })]),
        new Promise(resolve => setTimeout(resolve, reduced ? 0 : 160)),
      ]);
    } catch {
      if (active.current) setFailed(indices => [...indices, index]);
      loads.current.delete(index);
    } finally {
      clearTimeout(timeout);
    }
    if (!active.current) return;
    setStop(index);
    setTimeout(() => {
      if (!active.current) return;
      busy.current = false;
      setDeparting(null);
    }, reduced ? 0 : 400);
  }

  const final = stop === TOUR_STOPS.length - 1;
  const line = [copy[school], copy.hallwayLine, copy.fieldLine, copy.residenceLine][stop];
  return <main className="campus-tour" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <nav className="story__topnav"><span>{copy.title}</span></nav>
    <div className="campus-tour__views" aria-hidden="true">
      {TOUR_STOPS.map((destination, index) => <div key={destination}
        className={`campus-tour__view${index === stop ? ' is-current' : ''}${index === departing ? ' is-departing' : ''}`}
        style={failed.includes(index) || !loads.current.has(index) && index !== stop
          ? undefined : { backgroundImage: `url(${campusTourBackground(school, index)})` }}>
        {index === 0 && (stop === 0 || departing === 0) && !failed.includes(0) &&
          <CourtyardStage school={school}/>}
      </div>)}
    </div>
    <div className="campus-tour__scene">
      {stop === 0 && <div className="campus-tour__player" data-child={Boolean(child)}>
        <img className={!facesRight ? 'campus-cast-mirror' : undefined} src={player || undefined} alt=""/>
      </div>}
      <section className="campus-tour__caption">
        <p>{schoolName} · <bdi>{stop + 1}/{TOUR_STOPS.length}</bdi></p>
        <h1 ref={heading} tabIndex={-1}>{copy[TOUR_STOPS[stop]]}</h1>
        <p>{line}</p>
        <AppearanceNotice art={playerArt}/>
        <div className="challenge__actions">
          <Button variant="secondary" disabled={!stop || departing !== null} onClick={() => void move(stop - 1)}>{copy.back}</Button>
          <Button disabled={departing !== null} onClick={() => final ? onExit() : void move(stop + 1)}>{final ? copy.finish : copy.next}</Button>
          <Button variant="secondary" onClick={onExit}>{copy.skip}</Button>
        </div>
      </section>
    </div>
  </main>;
}
