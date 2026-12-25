import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { useAudio } from '../audio/AudioContext';
import { FIELD_COPY } from '../data/sportsFieldCopy';
import { ROOM_ACTIVITY_COPY } from '../data/campusRoomActivitiesCopy';
import type { FieldMode } from '../data/sportsMotion';
import { resolveFieldMotionV6 } from '../data/fieldMotionV6';
import { renderAvatarPlan } from '../hooks/useRegisteredAvatar';
import { reviewedFieldArt } from '../data/reviewedCharacterArt';
import { appliedCampusOutfit } from '../data/campusLook';
import { explorationBackground } from '../data/campusExploration';
import { storyCheckpoint } from '../utils/storyCheckpoint';
import type { AgeStage, SaveGame, SchoolId } from '../types/save';
import Button from './Button';
import SprintStarts from './SprintStarts';
import { GroundedFigure, GroundedStage, measureAlpha, type Anchor, type StageCanvas } from './GroundedStage';

const canvas: StageCanvas = [1599, 900];
const starts = {
  qinghe: [[.34, .92, .37], [.35, .67, .12]],
  maplewood: [[.32, .91, .37], [.25, .65, .11]],
  dawnbridge: [[.47, .91, .37], [.44, .65, .115]],
  asterwave: [[.26, .92, .37], [.235, .66, .11]],
  meridian: [[.24, .92, .37], [.15, .65, .115]],
} satisfies Record<SchoolId, readonly [Anchor, Anchor]>;
const classmates = '/assets/characters/courtyard/students-chatting.webp';
const cartwheelPoses = ['ready', 'plant', 'plant', 'invert', 'invert', 'land', 'land', 'land'] as const;
const cartwheelFrameStarts = [0, .14, .25, .37, .50, .63, .76, .88];
const cartwheelTravel = [.32, .38, .43, .462, .458, .56, .61, .62];
// Hip positions and clearance for the two airborne toe-off poses.
const runClearance = [0, 0, 0, 13, 0, 0, 8, 12];
type Pace = 'easy' | 'brisk';
type Frame = { src: string; width: number; height: number; top: number; contact: number; contactX: number };
type Practice = { mode: FieldMode; phase: 'setup' | 'loading'; failed?: boolean }
  | { mode: FieldMode; phase: 'playing' | 'done'; frames: Frame[]; pace: Pace; manual: boolean; background: string; outfit: string; groundY: number; heightFraction: number; reverseTravel: boolean; awarded?: boolean; chapter: string };

function awardActivity(save: SaveGame, chapter: string) {
  const progress = save.campusExploration ?? { visited: [], rewarded: [] };
  const previous = progress.fieldPractice ?? { activity: 0, rewardedChapters: [] };
  if (previous.rewardedChapters.includes(chapter)) return {};
  return { campusExploration: {
    ...progress, fieldPractice: { activity: previous.activity + 1, rewardedChapters: [...previous.rewardedChapters, chapter] },
  } };
}

const preload = (src: string) => {
  const image = new Image();
  image.src = src;
  return image.decode();
};

function useReducedMotion() {
  const [reduced, setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(media.matches);
    media.addEventListener('change', change);
    change();
    return () => media.removeEventListener('change', change);
  }, []);
  return reduced;
}

export default function SportsField({ school, schoolName, title, age, player, mirror, children }: {
  school: SchoolId; schoolName: string; title: string; age: AgeStage;
  player: string; mirror: boolean; children: ReactNode;
}) {
  const { locale } = useLocale();
  const copy = FIELD_COPY[locale];
  const { save, updateSave } = useSaveContext();
  const { playSfx } = useAudio();
  const [practice, setPractice] = useState<Practice>();
  const [sprint, setSprint] = useState(false);
  const [pace, setPace] = useState<Pace>('easy');
  const reduced = useReducedMotion();
  const [manualStep, setManualStep] = useState(0);
  const loading = useRef<AbortController | null>(null);
  const completed = useRef(false);
  const focus = useRef<HTMLHeadingElement>(null);
  const saveRef = useRef(save);
  saveRef.current = save;
  const running = practice?.phase === 'playing' || practice?.phase === 'done' ? practice : null;
  const stage = running?.background;
  const schoolBackground = explorationBackground(school, 'sports-field');
  const [anchor, extra] = starts[school];
  const fieldArt = practice?.phase === 'setup' ? resolveFieldMotionV6(save, practice.mode) : undefined;
  const child = age === 'child' || age === 'tween';

  useEffect(() => () => loading.current?.abort(), []);
  useEffect(() => {
    focus.current?.focus({ preventScroll: true });
  }, [practice?.mode, practice?.phase, sprint]);

  function select(mode: FieldMode) {
    loading.current?.abort();
    loading.current = null;
    completed.current = false;
    setPractice({ mode, phase: 'setup' });
  }

  function cancel() {
    loading.current?.abort();
    loading.current = null;
    completed.current = true;
    setPractice(undefined);
  }

  async function start(mode: FieldMode) {
    if (loading.current) return;
    const controller = new AbortController();
    loading.current = controller;
    setManualStep(0);
    setPractice({ mode, phase: 'loading' });
    try {
      const newMotion = resolveFieldMotionV6(saveRef.current, mode);
      const motion = newMotion ? await Promise.all(newMotion.plans.map(renderAvatarPlan)) : reviewedFieldArt(saveRef.current, mode);
      if(controller.signal.aborted)return;
      const [frames] = await Promise.all([
        Promise.all(motion.map(async src => {
          const { w, h, top, sole, contactX } = await measureAlpha(src);
          if (!sole) throw new Error('Empty pose');
          return { src, width: w, height: h, top, contact: sole, contactX };
        })),
        preload(schoolBackground),
      ]);
      if (controller.signal.aborted) return;
      setPractice({ mode, phase: 'playing', frames, pace, manual: reduced, background: schoolBackground, outfit: newMotion?.outfit ?? appliedCampusOutfit(saveRef.current), groundY: anchor[1], heightFraction: anchor[2], reverseTravel: newMotion?.reverseTravel ?? false, chapter: storyCheckpoint(saveRef.current) });
    } catch {
      if (!controller.signal.aborted) {
        setPractice({ mode, phase: 'setup', failed: true });
      }
    } finally {
      if (loading.current === controller) loading.current = null;
    }
  }

  const finish = useCallback(() => {
    if (!running || running.phase !== 'playing' || completed.current) return;
    completed.current = true;
    const { chapter } = running;
    const awarded = !saveRef.current.campusExploration?.fieldPractice?.rewardedChapters.includes(chapter);
    updateSave(current => awardActivity(current, chapter));
    setPractice({ ...running, phase: 'done', awarded });
    playSfx('correct-answer');
  }, [running, updateSave, playSfx]);

  const stageClass = 'sports-field__art';
  return <div className="campus-explore__scene sports-explore-scene sports-field">
    <div className="sports-field__view">
      <GroundedStage background={schoolBackground} className={stageClass}>
        <GroundedFigure src={classmates} at={extra} role="extra"/>
        <GroundedFigure src={player} mirror={mirror} at={child ? [anchor[0], anchor[1], .28] : anchor} role="player"/>
      </GroundedStage>
      {stage && running && <div className="sports-field__activity-art">
        {running.frames.length ? <MotionStage practice={running} manualStep={manualStep} outfit={running.outfit} finish={finish}/>
          : <GroundedStage background={stage} className={stageClass} canvas={canvas}>
            <GroundedFigure src={player} mirror={mirror} at={[anchor[0], anchor[1], child ? .27 : anchor[2]]} role="player" canvas={canvas}/>
          </GroundedStage>}
      </div>}
    </div>
    <section className="campus-explore__panel sports-field__panel">
      <p>{schoolName}</p>
      <h1 id="campus-explore-heading" ref={focus} tabIndex={-1}>{practice ? copy[practice.mode] : sprint ? ROOM_ACTIVITY_COPY[locale].sprint : title}</h1>
      {!practice && !sprint && <>
        <div className="campus-explore__actions">
          <Button onClick={() => select('run')}>{copy.run}</Button>
          <Button onClick={() => select('cartwheel')}>{copy.cartwheel}</Button>
          <Button variant="secondary" onClick={() => setSprint(true)}>{ROOM_ACTIVITY_COPY[locale].sprint}</Button>
        </div>
        <p>{copy.activity} <bdi>{save.campusExploration?.fieldPractice?.activity ?? 0}</bdi></p>
        {children}
      </>}
      {sprint && <SprintStarts back={() => setSprint(false)}/>}
      {practice?.phase === 'setup' && <>
        {practice.mode === 'run' && <fieldset className="sports-choice">
          <legend>{copy.pace}</legend>
          {(['easy', 'brisk'] as const).map(id => <Button key={id} aria-pressed={pace === id} variant="secondary"
            onClick={() => setPace(id)}>{copy[id]}</Button>)}
        </fieldset>}
        {!fieldArt && !reviewedFieldArt(save, practice.mode).length && <p>{copy.unavailable}</p>}

        {practice.failed && <p role="status">{copy.loadFailed}</p>}
        <div className="campus-explore__actions">
          <Button onClick={() => void start(practice.mode)}>{copy.start}</Button>
          <Button variant="secondary" onClick={cancel}>{copy.cancel}</Button>
        </div>
      </>}
      {practice?.phase === 'loading' && <>
        <p role="status">{copy.loading}</p>
        <div><Button variant="secondary" onClick={cancel}>{copy.cancel}</Button></div>
      </>}
      {running?.phase === 'playing' && <>
        {running.frames.length === 0 && <p>{copy.stationary}</p>}
        {running.mode === 'cartwheel' && running.frames.length > 0 && running.manual &&
          <p role="status">{copy[cartwheelPoses[manualStep]]}</p>}
        <div className="campus-explore__actions">
          {running.frames.length === 0 && <Button onClick={finish}>{copy.finishStatic}</Button>}
          {running.frames.length > 0 && running.manual && <Button
            onClick={() => manualStep === running.frames.length - 1 ? finish() : setManualStep(step => step + 1)}
          >{manualStep === running.frames.length - 1 ? copy.finishPose : copy.nextPose}</Button>}
          <Button variant="secondary" onClick={cancel}>{copy.cancel}</Button>
        </div>
      </>}
      {running?.phase === 'done' && <>
        <p role="status">{running.frames.length === 0 ? copy.staticDone : running.mode === 'run' ? copy.runDone : copy.cartwheelDone} {running.awarded ? copy.earned : copy.periodDone}</p>
        <div className="campus-explore__actions">
          <Button onClick={cancel}>{copy.return}</Button>
          <Button variant="secondary" onClick={() => select(running.mode)}>{copy.replay}</Button>
        </div>
      </>}
    </section>
  </div>;
}

function MotionStage({ practice, manualStep, outfit, finish }: {
  practice: Extract<Practice, { frames: Frame[] }>; manualStep: number; outfit: string; finish: () => void;
}) {
  const elapsed = useRef(0);
  const [progress, setProgress] = useState(0);
  const run = practice.mode === 'run';
  const duration = run ? practice.pace === 'easy' ? 5400 : 3300 : 920;
  const playing = practice.phase === 'playing' && !practice.manual;

  useEffect(() => {
    if (!playing) return;
    let frame = 0;
    const start = performance.now() + (elapsed.current === 0 && run ? 100 : 0) - elapsed.current;
    const tick = (time: number) => {
      elapsed.current = Math.max(0, time - start);
      const fraction = Math.min(1, elapsed.current / duration);
      setProgress(fraction);
      if (fraction === 1) finish();
      else frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, finish, playing, run]);

  const complete = practice.phase === 'done';
  const fraction = complete ? 1 : progress;
  const step = run
    ? Math.floor(fraction * duration / (practice.pace === 'easy' ? 98 : 78)) % practice.frames.length
    : cartwheelFrameStarts.reduce((current, start, index) => fraction >= start ? index : current, 0);
  const index = complete ? run ? 0 : practice.frames.length - 1 : practice.manual ? manualStep : step;
  const frame = practice.frames[index];
  const x = (run ? (practice.manual ? .5 : .24 + fraction * .5) : practice.reverseTravel ? 1 - cartwheelTravel[index] : cartwheelTravel[index]) * canvas[0];
  const y = practice.groundY * canvas[1];
  // One scale per sequence, never stretch or independently scale poses. Match the school's standing footprint.
  const scale = canvas[1] * practice.heightFraction / Math.max(...practice.frames.map(pose => pose.contact - pose.top));
  const anchorX = run ? frame.width * .5 : frame.contactX;
  const imageX = x - anchorX * scale;
  const lift = run ? runClearance[index] * scale : 0;

  return <GroundedStage background={practice.background} className="sports-field__art" canvas={canvas}>
    <g data-field-motion={practice.mode} data-pose={index} data-outfit={outfit} data-sole={`${x},${y}`}>
      <ellipse cx={x} cy={y - 1.8} rx={run ? 27 : 24} ry={4.5} fill="#302129" opacity=".26"/>
      <image href={frame.src} x={imageX} y={y - frame.contact * scale - lift}
        width={frame.width * scale} height={frame.height * scale}/>
    </g>
  </GroundedStage>;
}
