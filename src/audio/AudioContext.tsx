import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { MUSIC_ASSETS, SFX_ASSETS, type MusicCue, type SfxCue } from '../data/audioManifest';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';

const STORAGE_KEY = 'apjourney_audio_settings_v1';
const SETTINGS_VERSION = 1;
const CROSSFADE_MS = 800;
let sharedVoices: HTMLAudioElement[] | null = null;
let sharedUnlocked = false;

export interface AudioSettings {
  version: 1; masterVolume: number; muted: boolean; musicEnabled: boolean; musicVolume: number; sfxEnabled: boolean; sfxVolume: number;
}
const DEFAULT_SETTINGS: AudioSettings = { version: SETTINGS_VERSION, masterVolume: 1, muted: false, musicEnabled: true, musicVolume: .16, sfxEnabled: true, sfxVolume: .55 };

function clamp(value: unknown, fallback: number) { return typeof value === 'number' && Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : fallback; }
function loadSettings(): AudioSettings {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Partial<AudioSettings> | null;
    if (!parsed || parsed.version !== SETTINGS_VERSION) return DEFAULT_SETTINGS;
    return { version: 1, masterVolume: clamp(parsed.masterVolume, 1), muted: parsed.muted === true, musicEnabled: parsed.musicEnabled !== false, musicVolume: clamp(parsed.musicVolume, .16), sfxEnabled: parsed.sfxEnabled !== false, sfxVolume: clamp(parsed.sfxVolume, .55) };
  } catch { return DEFAULT_SETTINGS; }
}

interface AudioAPI {
  settings: AudioSettings;
  updateSettings: (patch: Partial<Omit<AudioSettings, 'version'>>) => void;
  setMusicOverride: (cue: MusicCue | null) => void;
  playSfx: (cue: SfxCue) => void;
  unlocked: boolean;
  currentCue: MusicCue;
}
const AudioContext = createContext<AudioAPI | null>(null);

function cueForLocation(pathname: string, storyNode: string, entrancePhase: string, preparationPath: string | null, orientationPhase: string, finalExamPhase: string): MusicCue {
  if (pathname === '/') return 'main-menu';
  if (pathname === '/create' || pathname === '/home') return 'childhood-home';
  if (pathname === '/schools') return 'school-choice';
  if (pathname.startsWith('/study')) return 'study-focus';
  if (pathname === '/story') {
    if (storyNode === 'childhood-home-played' || storyNode.startsWith('childhood-park-')) return 'neighbourhood-park';
    if (storyNode.includes('mina')) return 'friendship';
    if (storyNode.includes('classroom')) return 'study-focus';
    return 'childhood-home';
  }
  if (pathname === '/entrance') {
    if (entrancePhase === 'assessment') return 'entrance-exam';
    if (entrancePhase === 'results' || entrancePhase === 'teaser') return 'results-hopeful';
    if (entrancePhase === 'selection' || entrancePhase === 'open-day') return 'school-choice';
    if (preparationPath === 'mina') return 'friendship';
    if (preparationPath === 'library') return 'study-focus';
    return 'exam-preparation';
  }
  if (pathname === '/orientation') {
    if (orientationPhase === 'activity') return 'study-focus';
    if (orientationPhase === 'reflection' || orientationPhase === 'complete') return 'results-hopeful';
    return 'school-choice';
  }
  if (pathname === '/first-week') return 'school-choice';
  if (pathname === '/derivative-league') return 'study-focus';
  if (pathname === '/showcase-day') return 'prom-evening';
  if (pathname === '/prom-night') return 'prom-evening';
  if (pathname === '/final-exam') {
    if (finalExamPhase === 'exam') return 'entrance-exam';
    if (['results', 'epilogue', 'complete'].includes(finalExamPhase)) return 'results-hopeful';
    return 'exam-preparation';
  }
  if (pathname === '/wardrobe') return 'boutique-customization';
  if (pathname === '/study/limits-lab') return 'study-focus';
  return 'main-menu';
}

export function AudioProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { save } = useSaveContext();
  const [settings, setSettings] = useState(loadSettings);
  const [unlocked, setUnlocked] = useState(sharedUnlocked);
  const [controlsOpen, setControlsOpen] = useState(false);
  const [musicOverride, setMusicOverride] = useState<MusicCue | null>(null);
  const cue = musicOverride ?? cueForLocation(location.pathname, save.currentStoryNode, save.entranceSeason.phase, save.entranceSeason.preparationPath, save.orientation.phase, save.finalExam.phase);
  const cueRef = useRef(cue); cueRef.current = cue;
  const settingsRef = useRef(settings); settingsRef.current = settings;
  const voicesRef = useRef<HTMLAudioElement[]>([]);
  const activeRef = useRef(0);
  const fadeRef = useRef<number | null>(null);
  const sfxRef = useRef(new Map<SfxCue, HTMLAudioElement>());
  const lastSfxRef = useRef(new Map<SfxCue, number>());
  const unlockedRef = useRef(sharedUnlocked);
  const loopingRef = useRef(false);
  const pendingCueRef = useRef<MusicCue | null>(null);

  const targetVolume = useCallback((musicCue: MusicCue) => {
    const current = settingsRef.current;
    return current.musicEnabled && !current.muted ? current.masterVolume * current.musicVolume * MUSIC_ASSETS[musicCue].gain : 0;
  }, []);
  const safePlay = useCallback((audio: HTMLAudioElement) => { void audio.play().catch(() => undefined); }, []);

  const crossfadeTo = useCallback((nextCue: MusicCue, restart = false) => {
    const voices = voicesRef.current; if (!unlockedRef.current || voices.length !== 2) return;
    if (!restart && pendingCueRef.current === nextCue) return;
    const outgoing = voices[activeRef.current], incomingIndex = activeRef.current === 0 ? 1 : 0, incoming = voices[incomingIndex];
    const asset = MUSIC_ASSETS[nextCue];
    if (!restart && outgoing.dataset.cue === nextCue && !outgoing.paused) {
      if (fadeRef.current !== null) {
        cancelAnimationFrame(fadeRef.current);
        incoming.pause();
        incoming.removeAttribute('src');
        incoming.load();
        fadeRef.current = null;
      }
      pendingCueRef.current = null;
      loopingRef.current = false;
      outgoing.volume = targetVolume(nextCue);
      return;
    }
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current);
    pendingCueRef.current = nextCue;
    incoming.src = asset.src; incoming.dataset.cue = nextCue; incoming.currentTime = 0; incoming.volume = 0; incoming.playbackRate = 1; incoming.preload = 'auto';
    safePlay(incoming); const outgoingStart = outgoing.volume, started = performance.now();
    const step = (now: number) => { const p = Math.max(0, Math.min(1, (now - started) / CROSSFADE_MS)); const enabled = settingsRef.current.musicEnabled && !settingsRef.current.muted; outgoing.volume = enabled ? outgoingStart * (1 - p) : 0; incoming.volume = targetVolume(nextCue) * p; if (p < 1) fadeRef.current = requestAnimationFrame(step); else { outgoing.pause(); outgoing.removeAttribute('src'); outgoing.load(); activeRef.current = incomingIndex; pendingCueRef.current = null; fadeRef.current = null; loopingRef.current = false; } };
    fadeRef.current = requestAnimationFrame(step);
  }, [safePlay, targetVolume]);
  const startCurrentCue = useCallback(() => { if (!unlockedRef.current) { sharedUnlocked = true; unlockedRef.current = true; setUnlocked(true); } crossfadeTo(cueRef.current); }, [crossfadeTo]);

  useEffect(() => {
    const voices = sharedVoices ?? [new Audio(), new Audio()];
    if (!sharedVoices) { voices.forEach(v => { v.preload = 'auto'; v.playbackRate = 1; }); sharedVoices = voices; }
    voicesRef.current = voices;
    const onTime = () => { const active = voicesRef.current[activeRef.current]; if (!active.duration || pendingCueRef.current || loopingRef.current || active.duration - active.currentTime > .9) return; loopingRef.current = true; crossfadeTo((active.dataset.cue as MusicCue) || cueRef.current, true); };
    voices.forEach(v => v.addEventListener('timeupdate', onTime));
    const unlock = () => { if (!sharedUnlocked) { sharedUnlocked = true; unlockedRef.current = true; setUnlocked(true); } crossfadeTo(cueRef.current); };
    window.addEventListener('pointerdown', unlock, { capture: true, once: true }); window.addEventListener('keydown', unlock, { capture: true, once: true });
    return () => { window.removeEventListener('pointerdown', unlock, true); window.removeEventListener('keydown', unlock, true); voices.forEach(v => v.removeEventListener('timeupdate', onTime)); if (fadeRef.current) cancelAnimationFrame(fadeRef.current); };
  }, [crossfadeTo]);

  useEffect(() => { if (unlocked) crossfadeTo(cue); }, [cue, unlocked, crossfadeTo]);
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    const active = voicesRef.current[activeRef.current];
    if (active) active.volume = targetVolume((active.dataset.cue as MusicCue) || cue);
    if (!settings.musicEnabled || settings.muted) voicesRef.current.forEach(v => { v.volume = 0; });
    sfxRef.current.forEach((audio, sfxCue) => {
      if (settings.muted) audio.pause();
      audio.volume = settings.muted || !settings.sfxEnabled ? 0 : settings.masterVolume * settings.sfxVolume * SFX_ASSETS[sfxCue].gain;
    });
  }, [settings, targetVolume, cue]);

  const updateSettings = useCallback((patch: Partial<Omit<AudioSettings, 'version'>>) => setSettings(prev => ({ ...prev, ...patch, version: 1, masterVolume: clamp(patch.masterVolume, prev.masterVolume), musicVolume: clamp(patch.musicVolume, prev.musicVolume), sfxVolume: clamp(patch.sfxVolume, prev.sfxVolume) })), []);
  const playSfx = useCallback((sfxCue: SfxCue) => {
    const current = settingsRef.current; if (!unlockedRef.current || !current.sfxEnabled || current.muted || current.masterVolume === 0) return;
    const now = performance.now(), last = lastSfxRef.current.get(sfxCue) ?? -Infinity; if (now - last < 100) return; lastSfxRef.current.set(sfxCue, now);
    let audio = sfxRef.current.get(sfxCue); const asset = SFX_ASSETS[sfxCue]; if (!audio) { audio = new Audio(asset.src); audio.preload = 'auto'; audio.playbackRate = 1; sfxRef.current.set(sfxCue, audio); }
    audio.pause(); audio.currentTime = 0; audio.volume = current.masterVolume * current.sfxVolume * asset.gain; safePlay(audio);
  }, [safePlay]);

  const value = useMemo(() => ({ settings, updateSettings, setMusicOverride, playSfx, unlocked, currentCue: cue }), [settings, updateSettings, playSfx, unlocked, cue]);
  return <AudioContext.Provider value={value}>{children}<InGameAudioControls settings={settings} updateSettings={updateSettings} retryMusic={startCurrentCue} open={controlsOpen} setOpen={setControlsOpen}/></AudioContext.Provider>;
}

function InGameAudioControls({ settings, updateSettings, retryMusic, open, setOpen }: { settings: AudioSettings; updateSettings: AudioAPI['updateSettings']; retryMusic:()=>void; open: boolean; setOpen: (open: boolean) => void }) {
  const { t } = useLocale();
  return <aside className={`play-audio${open ? ' play-audio--open' : ''}`} aria-label={t.audioControls}>
    <button type="button" className="play-audio__mute" onClick={() => {const unmuting=settings.muted;updateSettings({ muted: !settings.muted });if(unmuting)requestAnimationFrame(retryMusic);else retryMusic();}} aria-pressed={settings.muted} aria-label={settings.muted ? t.audioUnmute : t.audioMute} title={settings.muted ? t.audioUnmute : t.audioMute}>{settings.muted ? '🔇' : '🔊'}</button>
    <button type="button" className="play-audio__expand" onClick={() => {retryMusic();setOpen(!open)}} aria-expanded={open} aria-controls="play-audio-panel" aria-label={t.audioControls}><svg viewBox="0 0 20 20" aria-hidden="true"><path d={open?'M5 12.5 10 7.5l5 5':'M5 7.5l5 5 5-5'}/></svg></button>
    {open && <div id="play-audio-panel" className="play-audio__panel">
      <label htmlFor="play-master-volume">{t.settingsMasterVolume}</label>
      <input id="play-master-volume" type="range" min="0" max="1" step="0.01" value={settings.masterVolume} onChange={(event) => updateSettings({ masterVolume: Number(event.target.value) })}/>
      <output htmlFor="play-master-volume">{Math.round(settings.masterVolume * 100)}%</output>
    </div>}
  </aside>;
}

export function useAudio(): AudioAPI { const value = useContext(AudioContext); if (!value) throw new Error('useAudio must be used inside AudioProvider'); return value; }
