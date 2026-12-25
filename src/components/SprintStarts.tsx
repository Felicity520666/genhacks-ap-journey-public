import { useEffect, useRef, useState } from 'react';
import { useAudio } from '../audio/AudioContext';
import { ROOM_ACTIVITY_COPY } from '../data/campusRoomActivitiesCopy';
import { campusLifeCopy } from '../data/campusLifeCopy';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import Button from './Button';

const TOTAL = 3;
const phase = (milliseconds: number) => {
  const position = (milliseconds / 10) % 200;
  return position > 100 ? 200 - position : position;
};

export default function SprintStarts({ back }: { back: () => void }) {
  const { locale } = useLocale();
  const copy = ROOM_ACTIVITY_COPY[locale];
  const { save, updateSave } = useSaveContext();
  const { playSfx } = useAudio();
  const [untimed, setUntimed] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [attempt, setAttempt] = useState<boolean[]>([]);
  const [running, setRunning] = useState(false);
  const clock = useRef<number | null>(null);
  const marker = useRef<HTMLSpanElement>(null);
  const control = useRef<HTMLDivElement>(null);
  const score = attempt.filter(Boolean).length;
  const done = attempt.length === TOTAL;
  const best = save.campusExploration?.bestDrills?.sprint ?? 0;

  useEffect(() => {
    if (!running || untimed) return;
    let frame = 0;
    function draw(now: number) {
      if (clock.current === null) return;
      marker.current?.style.setProperty('left', phase(now - clock.current) + '%');
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [running, untimed]);

  function takeAction() {
    if (done) return;
    if (clock.current === null) {
      clock.current = performance.now();
      setRunning(true);
      return;
    }
    const location = phase(performance.now() - clock.current);
    const hit = untimed || (location >= 59 && location <= 77);
    clock.current = null;
    setRunning(false);
    const next = [...attempt, hit];
    setAttempt(next);
    playSfx(hit ? 'correct-answer' : 'incorrect-answer');
    if (next.length === TOTAL && !untimed) {
      const earned = next.filter(Boolean).length;
      updateSave(current => {
        const campus = current.campusExploration ?? { visited: [], rewarded: [] };
        if (earned <= (campus.bestDrills?.sprint ?? 0)) return {};
        return { campusExploration: { ...campus, bestDrills: { ...campus.bestDrills, sprint: earned } } };
      });
    }
  }

  return <div className="room-sequence sprint-starts">
    <p>{copy[untimed ? 'untimedGuide' : 'sprintGuide']}</p>
    <label><input type="checkbox" checked={untimed} disabled={running || attempt.length > 0}
      onChange={event => setUntimed(event.target.checked)}/> {copy.sprintUntimed}</label>
    {!untimed && <div className="sprint-starts__track" aria-hidden="true">
      <span className="sprint-starts__zone"/>
      <span className="sprint-starts__marker" ref={marker}/>
    </div>}
    <p role="status">
      {attempt.length > 0 && <>{copy[attempt[attempt.length - 1] ? 'good' : 'early']} </>}
      {done && !untimed ? copy.final : copy.progress} <bdi dir="ltr">{done && !untimed ? score : attempt.length}/{TOTAL}</bdi>
      {!untimed && <> · {campusLifeCopy(locale).best} <bdi dir="ltr">{best}/{TOTAL}</bdi></>}
    </p>
    <div className="campus-explore__actions" ref={control}>
      <Button data-sprint-action onClick={takeAction} disabled={done} audioCue={!running && 'ui-activate'}>{copy[running ? 'push' : 'start']}</Button>
      <Button variant="secondary" data-sprint-reset onClick={() => {
        clock.current = null;
        marker.current?.style.setProperty('left', '0%');
        setRunning(false);
        setAttempt([]);
        requestAnimationFrame(() => control.current?.querySelector('button')?.focus({ preventScroll: true }));
      }}>{copy.reset}</Button>
      <Button variant="secondary" onClick={back}>{copy.backField}</Button>
    </div>
  </div>;
}
