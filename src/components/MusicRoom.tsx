import { useEffect, useRef } from 'react';
import approvedRoomUrl from '../../AP-Journey-Music-Room-Live.html?url&no-inline';
import { useAudio } from '../audio/AudioContext';
import { musicRoomCopy } from '../data/musicRoomCopy';
import { useLocale } from '../i18n/LocaleContext';
import type { SchoolId } from '../types/save';
import Button from './Button';

export function MusicRoomMute() {
  const { settings, updateSettings } = useAudio();
  const { t } = useLocale();
  return <Button variant="secondary" audioCue={false} aria-pressed={settings.muted}
    onClick={() => updateSettings({ muted: !settings.muted })}>
    {settings.muted ? t.audioUnmute : t.audioMute}
  </Button>;
}

export default function MusicRoom({ school, back }: { school: SchoolId; back: () => void }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const { locale } = useLocale();
  const { settings } = useAudio();
  const strings = musicRoomCopy(locale);
  const volume = settings.muted || !settings.sfxEnabled ? 0 : settings.masterVolume;

  function syncRoom() {
    frame.current?.contentWindow?.postMessage({
      type: 'ap-journey:music-room',
      school, locale, strings, volume,
      dir: locale === 'ar' ? 'rtl' : 'ltr',
    }, window.location.origin);
  }

  useEffect(syncRoom, [school, locale, volume]);
  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.source === frame.current?.contentWindow && event.origin === window.location.origin &&
          event.data?.type === 'ap-journey:music-back') back();
    }
    window.addEventListener('message', receive);
    return () => window.removeEventListener('message', receive);
  }, [back]);

  return <iframe ref={frame} className="campus-music-room" src={approvedRoomUrl}
    title={strings.title} allow="autoplay" onLoad={syncRoom}/>;
}
