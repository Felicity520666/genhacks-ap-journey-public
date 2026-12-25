import { useRef, useState, type ReactNode } from 'react';
import { useAudio } from '../audio/AudioContext';
import { ROOM_ACTIVITY_COPY } from '../data/campusRoomActivitiesCopy';
import { useLocale } from '../i18n/LocaleContext';
import Button from './Button';

const activities = {
  glider: {
    guide: 'gliderGuide', finish: 'launch', done: 'gliderDone', hint: 'gliderHint',
    steps: [
      ['fold', '/assets/props/campus-rooms/glider-body.webp'],
      ['wings', '/assets/props/campus-rooms/glider-wings.webp'],
      ['clip', '/assets/props/campus-rooms/glider-clip.webp'],
    ],
  },
  rehearsal: {
    guide: 'rehearsalGuide', finish: 'perform', done: 'rehearsalDone', hint: 'rehearsalHint',
    steps: [
      ['prop', '/assets/props/campus-rooms/theatre-lantern.webp'],
      ['mic', '/assets/props/campus-rooms/theatre-mic.webp'],
      ['cue', '/assets/props/campus-rooms/theatre-card.webp'],
    ],
  },
} as const;
type Activity = keyof typeof activities;

export default function RoomSequence({ activity, progress: controlledProgress, onProgress, flight }: {
  activity: Activity;
  progress?: number;
  onProgress?: (progress: number) => void;
  flight?: { launch: () => void; reset: () => void; locked: boolean; label: string; controls: ReactNode };
}) {
  const { locale } = useLocale();
  const copy = ROOM_ACTIVITY_COPY[locale];
  const { playSfx } = useAudio();
  const task = activities[activity];
  const [localProgress, setLocalProgress] = useState(0);
  const progress = controlledProgress ?? localProgress;
  const setProgress = onProgress ?? setLocalProgress;
  const [status, setStatus] = useState<'hint' | 'done'>();
  const section = useRef<HTMLElement>(null);
  const ready = progress === task.steps.length;
  const finished = status === 'done';

  function focus(selector: string) {
    requestAnimationFrame(() => section.current?.querySelector<HTMLButtonElement>(selector)?.focus({ preventScroll: true }));
  }

  function advance(index: number) {
    if (index !== progress) { setStatus('hint'); return; }
    setProgress(index + 1);
    setStatus(undefined);
    if (task.steps[index][0] === 'mic') playSfx('dialogue-advance');
    const next = task.steps[index + 1]?.[0];
    focus(next ? `[data-room-step="${next}"]` : '[data-room-complete]');
  }

  return <section className="room-sequence" data-room-activity={activity} ref={section}>
    <h2>{copy[activity]}</h2>
    <p>{copy[task.guide]}</p>
    <div className="room-sequence__progress">
      <progress aria-label={copy.progress} max={task.steps.length} value={progress}/>
      <bdi dir="ltr">{progress}/{task.steps.length}</bdi>
    </div>
    <div className="room-sequence__steps">
      {task.steps.map(([id, art], index) => <Button key={id} variant="secondary" data-room-step={id} disabled={index < progress}
        audioCue={id === 'mic' ? false : undefined} onClick={() => advance(index)}>
        <img src={art} alt=""/><span>{copy[id]}</span>{index < progress && <span aria-hidden="true">✓</span>}
      </Button>)}
    </div>
    {ready && flight?.controls}
    <div className="campus-explore__actions">
      <Button data-room-complete disabled={!ready || finished || flight?.locked} onClick={() => {
        if (flight) { flight.launch(); return; }
        setStatus('done');
        focus('[data-room-reset]');
      }}>{flight?.label ?? copy[task.finish]}</Button>
      <Button variant="secondary" data-room-reset onClick={() => {
        flight?.reset();
        setProgress(0);
        setStatus(undefined);
        focus('[data-room-step]');
      }}>{copy.reset}</Button>
    </div>
    {status && <p role="status">{copy[task[status]]}</p>}
  </section>;
}
