import { useEffect, useEffectEvent, useRef, useState } from 'react';
import type { SaveGame } from '../types/save';
import { AFTERWORD_COPY, resolveLaterPath } from '../data/afterword';
import { AFTERWORD_MEMORIES } from '../data/afterwordMemories';
import { AFTERWORD_ACCEPTANCE, AFTERWORD_NEW_LINES } from '../data/afterwordBridge';
import { AFTERWORD_GROWTH } from '../data/afterwordGrowth';
import { appliedCampusOutfit } from '../data/campusLook';
import { TUTOR_SHIFTS, tutorPaid } from '../data/campusShop/catalog';
import { CONTINUITY_ART, OPEN_NOTEBOOK_SPRITES } from '../data/storyContinuityArt';
import {
  CHILD_SPRITES_FACE_LEFT, FRIEND_MINA_TEEN_CASUAL_SPRITES_FACE_RIGHT,
  MOTHER_SPRITES_FACE_RIGHT, TEACHER_RIVERA_SPRITES_FACE_RIGHT, TEEN_SPRITES_FACE_LEFT,
} from '../data/sprites';
import { useAudio } from '../audio/AudioContext';
import { COMMON_COPY } from '../i18n/copy';
import { useLocale } from '../i18n/LocaleContext';
import Button from './Button';
import ChapterIntertitle from './ChapterIntertitle';
import { STORY_ILLUSTRATION_COPY } from '../data/storyIllustrationCopy';
import StoryBackground, { preloadImage } from './StoryBackground';
import './OptionalAfterword.css';

const ART = '/assets/story/afterword/';
const SCENE = ART + 'growth/';
const FILM = ART + 'film/';
const BACKGROUND = '/assets/backgrounds/bg_';

type Actor = { src: string; child?: boolean; mirror?: boolean };
type Scene = {
  id: string;
  image: string;
  text: string;
  actors?: Actor[];
  paired?: boolean;
  phone?: string;
  fullFrame?: boolean;
};

function FallFilm({ onEnd }: { onEnd: () => void }) {
  const [still, setStill] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const player = useRef<HTMLVideoElement>(null);
  const { settings } = useAudio();
  const [autoplayMuted, setAutoplayMuted] = useState(false);
  const [framing, setFraming] = useState(20);
  const finish = useEffectEvent(onEnd);
  const volume = settings.masterVolume * settings.sfxVolume;
  useEffect(() => {
    if (player.current) player.current.volume = volume;
  }, [volume, still]);
  useEffect(() => {
    if (!still) {
      let active = true;
      const video = player.current;
      void video?.play().catch(async error => {
        if (!active) return;
        if (error.name === 'NotAllowedError') {
          video.muted = true;
          setAutoplayMuted(true);
          try { await video.play(); return; } catch { /* use the still if playback is unavailable */ }
        }
        if (active) setStill(true);
      });
      let lastTime = -1;
      const watchdog = window.setInterval(() => {
        if (!video || video.currentTime === lastTime) setStill(true);
        lastTime = video?.currentTime ?? -1;
      }, 8000);
      return () => { active = false; window.clearInterval(watchdog); };
    }
    const timer = window.setTimeout(finish, 2300);
    return () => window.clearTimeout(timer);
  }, [still]);
  return still ? <img className="afterword__film afterword__film--landing" src={FILM + 'fall-end.webp'} alt=""/>
    : <video className="afterword__film" poster={FILM + 'fall-start.webp'} playsInline
      muted={autoplayMuted || settings.muted || !settings.sfxEnabled}
      style={{ '--fall-framing': `${framing}%` } as React.CSSProperties}
      onTimeUpdate={({ currentTarget }) => {
        const descent = Math.max(0, Math.min(1, (currentTarget.currentTime - 3.8) / 2.1));
        setFraming(20 + 47 * descent);
      }}
      onEnded={onEnd} onError={() => setStill(true)}
      ref={player}>
      <source src={FILM + 'mom-fall.webm'} type="video/webm"/>
      <source src={FILM + 'mom-fall.mp4'} type="video/mp4"/>
    </video>;
}

function MemoryArt({ scene, onFilmEnd }: { scene: Scene; onFilmEnd: () => void }) {
  return <div className="afterword__art" data-memory={scene.id} aria-hidden="true">
    {!scene.fullFrame && <StoryBackground src={scene.image}/>}
    {scene.id === 'mom-fall' ? <FallFilm onEnd={onFilmEnd}/>
      : scene.fullFrame && <img className="afterword__film" src={scene.image} alt=""/>}
    {scene.paired && <img className="afterword__pair" src={scene.image} alt=""/>}
    {scene.phone && <div className="afterword__call">
      <div className="afterword__caller">
        <img className="afterword__caller-room" src={scene.image} alt=""/>
      </div>
      <div className="afterword__caller">
        <StoryBackground src={BACKGROUND + 'school_dorm_room_v001.webp'}/>
        <img className="afterword__student-phone" src={scene.phone} alt=""/>
      </div>
    </div>}
    {scene.actors && <div className="afterword-cast" dir="ltr">
      {scene.actors.map(({src, child, mirror}) => <div key={src} className="afterword-cast__slot" data-child={child || undefined}>
        <img src={src} alt="" className={mirror ? 'campus-cast-mirror' : undefined}/>
      </div>)}
    </div>}
  </div>;
}

const THANKS = [
  [MOTHER_SPRITES_FACE_RIGHT.encouraging, 'portrait'],
  [TEACHER_RIVERA_SPRITES_FACE_RIGHT.listening, 'portrait'],
  [FRIEND_MINA_TEEN_CASUAL_SPRITES_FACE_RIGHT.listening, 'portrait'],
  ['/assets/story/park/friend-a.webp', 'portrait'],
  ['/assets/story/park/friend-b.webp', 'portrait'],
  [BACKGROUND + 'childhood_neighbourhood_park_v001.webp', 'memory'],
  [BACKGROUND + 'childhood_classroom_v001.webp', 'memory'],
] as const;

function ThanksArt() {
  return <div className="afterword__thanks-art" data-memory="thanks" aria-hidden="true">
    {THANKS.map(([src, kind]) => <div className="afterword__bubble" key={src} data-kind={kind}>
      <img src={src} alt=""/>
    </div>)}
  </div>;
}

export default function OptionalAfterword({ save, setStep: persistStep, close }: { save: SaveGame; setStep: (step: number, beat: string) => void; close: () => void }) {
  const { locale, t } = useLocale();
  const copy = AFTERWORD_COPY[locale];
  const memory = AFTERWORD_MEMORIES[locale];
  const growth = AFTERWORD_GROWTH[locale];
  const accepted = AFTERWORD_ACCEPTANCE[locale];
  const lines = AFTERWORD_NEW_LINES[locale];
  const common = COMMON_COPY[locale];
  const { setMusicOverride, playSfx } = useAudio();
  const [localBeat, setLocalBeat] = useState<string>();
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const heading = useRef<HTMLHeadingElement>(null);
  const path = resolveLaterPath(save);
  const appearance = save.character?.appearanceId ?? 'childF01';
  const suffix = appearance.slice(-3).toLowerCase();
  const phoneOutfit = appliedCampusOutfit(save) === 'qinghe-hoodie' ? 'qinghe' : 'casual';
  const teen = appearance === 'childF02' ? CONTINUITY_ART + 'teen-f02-original.webp' : TEEN_SPRITES_FACE_LEFT[appearance];
  const teenLeft = { src: teen, mirror: appearance === 'childF01' || appearance === 'childM01' };
  const played = save.entranceSeason.childhoodCallback === 'play';
  const memoir: Scene[] = [
    { id: 'childhood', image: BACKGROUND + 'childhood_bedroom_v001.webp', text: played ? memory.play : memory.study,
      actors: [{ src: MOTHER_SPRITES_FACE_RIGHT.encouraging }, {
        src: played ? CHILD_SPRITES_FACE_LEFT[appearance]['happy-speaking'] : OPEN_NOTEBOOK_SPRITES[appearance], child: true,
      }] },
    { id: 'letter', image: BACKGROUND + 'childhood_living_room_v001.webp', text: growth.letter,
      actors: [{ src: CONTINUITY_ART + 'mom-letter.webp' }, teenLeft] },
    { id: 'resolve', image: SCENE + `decision-${suffix}.webp`, text: memory.resolve, paired: true },
    { id: 'preparation', image: SCENE + `water-${suffix}.webp`, text: lines.prep, paired: true },
    { id: 'acceptance', image: BACKGROUND + 'childhood_living_room_v001.webp', text: accepted,
      actors: [{ src: CONTINUITY_ART + 'mom-letter.webp' }, teenLeft] },
    { id: 'school-call', image: SCENE + 'chair-call.webp', phone: SCENE + `phone-${phoneOutfit}-${suffix}.webp`, text: lines.call },
    { id: 'later-call', image: SCENE + 'sofa-call.webp', text: lines.later },
    { id: 'mom-certificate', image: FILM + 'fall-start.webp', text: growth.certificate, fullFrame: true },
    { id: 'mom-fall', image: FILM + 'fall-start.webp', text: '', fullFrame: true },
    { id: 'bedside', image: SCENE + 'bedside.webp', text: memory.bed, paired: true },
  ];
  const usedNotebook = save.entranceSeason.libraryPreparation || save.entranceSeason.rewardedPreparationPaths.includes('library');
  const montage: Scene[] = [
    { id: 'speech', image: SCENE + 'speech.webp', text: growth.speech },
    { id: 'caps', image: SCENE + 'caps.webp', text: growth.caps },
    { id: 'library', image: SCENE + 'library.webp', text: growth.library },
    { id: 'future', image: ART + `album-${path}.webp`, text: [copy[path], usedNotebook ? copy.notebook : ''].filter(Boolean).join(' ') },
  ];
  const scenes = [...memoir, ...montage];
  const tutored = TUTOR_SHIFTS.some(shift => tutorPaid(save, shift));
  const legacyBeats = ['intro', 'childhood', 'letter', 'resolve', 'preparation', 'school-call',
    'later-call', ...(tutored ? ['later-call'] : []), 'later-call', 'mom-certificate',
    'mom-fall', 'mom-fall', 'mom-fall', 'mom-fall', 'mom-fall', 'bedside', 'speech', 'caps', 'library', 'future', 'thanks'];
  const savedBeat = save.finalExam.afterwordBeat;
  const resumeBeat = savedBeat === 'night-combing' || savedBeat === 'night-shedding' || savedBeat === 'quiet-help'
    ? 'later-call' : savedBeat;
  const beat = localBeat ?? resumeBeat ?? legacyBeats[save.finalExam.afterwordStep] ?? 'intro';
  const step = beat === 'thanks' ? scenes.length + 1 : scenes.findIndex(item => item.id === beat) + 1;
  const scene = scenes[step - 1];
  const falling = scene?.id === 'mom-fall';
  const nextScene = scenes[step];
  const last = step > scenes.length;
  const showingMontage = step > memoir.length && step <= scenes.length;
  const automatic = showingMontage && step < scenes.length;
  const nextArt = nextScene?.image;
  const nextPhone = nextScene?.phone;

  function setStep(next: number) {
    const id = next === 0 ? 'intro' : scenes[next - 1]?.id ?? 'thanks';
    setLocalBeat(id);
    persistStep(next, id);
  }

  useEffect(() => {
    setMusicOverride('reflective-ending');
    return () => setMusicOverride(null);
  }, [setMusicOverride]);
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [step]);
  useEffect(() => {
    if (!automatic || paused) return;
    const timer = window.setTimeout(() => setStep(step + 1), 5200);
    return () => window.clearTimeout(timer);
  }, [automatic, paused, step]);
  useEffect(() => {
    for (const src of [nextArt, nextPhone]) if (src) void preloadImage(src).catch(() => undefined);
  }, [nextArt, nextPhone]);

  function advance() {
    if (nextScene?.id === 'school-call' || nextScene?.id === 'later-call') playSfx('afterword-call');
    setStep(step + 1);
  }

  if (step === 0) return <ChapterIntertitle title={memory.title} subtitle={memory.subtitle} nextLabel={t.menuContinue} onNext={advance}/>;

  const title = last ? memory.thankButton : showingMontage ? growth.future : memory.title;
  return <main className="afterword" dir={locale === 'ar' ? 'rtl' : undefined} data-afterword-step={step}>
    {scene ? <MemoryArt scene={scene} onFilmEnd={() => setStep(step + 1)}/> : <ThanksArt/>}
    <section className={falling ? 'afterword__dialogue afterword__dialogue--fall' : 'afterword__dialogue'}>
      <h1 ref={heading} tabIndex={-1} className={last || showingMontage ? 'afterword__thanks-title' : 'sr-only'}>{title}</h1>
      {!last && !showingMontage && !falling && <strong>{t.storySpeaker_mom}</strong>}
      {!falling && <p aria-live="polite">{scene?.text ?? memory.thanks}</p>}
      <div className="afterword__actions">
        {step > 1 && !falling && <Button variant="secondary" audioCue="cancel-back" onClick={() => { setPaused(true); setStep(step - 1); }}>{common.back}</Button>}
        <Button variant="ghost" onClick={close}>{copy.return}</Button>
        {last && <Button onClick={() => { setPaused(false); setStep(0); }}>{STORY_ILLUSTRATION_COPY[locale].replay}</Button>}
        {automatic && <Button variant="secondary" onClick={() => setPaused(!paused)}>{paused ? growth.play : growth.pause}</Button>}
        {!last && !falling && <Button audioCue={nextScene?.id === 'school-call' || nextScene?.id === 'later-call' ? false : 'dialogue-advance'} onClick={advance}>
          {step === scenes.length ? memory.thankButton : common.next}
        </Button>}
      </div>
    </section>
  </main>;
}
