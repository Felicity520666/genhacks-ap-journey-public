import { type HairLook } from '../data/salonDye';
import { hairLookLabel } from '../data/salonStyleCopy';
import { APPEARANCE_COPY } from '../data/appearanceCopy';
import { useLocale } from '../i18n/LocaleContext';
import { useDyedSpriteResult } from '../hooks/useDyedCasualSprite';
import { TEEN_SPRITES_FACE_LEFT } from '../data/sprites';
import type { AppearanceId } from '../types/save';

export default function HairPortrait({ appearance, look, source = TEEN_SPRITES_FACE_LEFT[appearance], decorative = false }: {
  appearance: AppearanceId; look: HairLook; source?: string; decorative?: boolean;
}) {
  const { locale } = useLocale();
  const art = useDyedSpriteResult(source, look, appearance);
  return <span className={`hair-portrait${art.registered ? ' hair-portrait--registered' : ''}`} data-avatar-status={art.status} data-hair-appearance={appearance} data-hair-style={look.style} data-hair-dye={look.dye}>
    {art.src ? <img className="hair-portrait__base" src={art.src} alt={decorative ? '' : hairLookLabel(locale, appearance, look)}/> :
      <span className="avatar-preview-placeholder">{art.status === 'pending' ? APPEARANCE_COPY[locale].loading : APPEARANCE_COPY[locale].unavailable}</span>}
  </span>;
}
