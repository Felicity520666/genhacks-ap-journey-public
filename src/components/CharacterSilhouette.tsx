import { useLocale } from '../i18n/LocaleContext';
import type { Gender, AppearanceId } from '../types/save';

interface CharacterSilhouetteProps {
  gender: Gender;
  appearanceId: AppearanceId;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

// Pure CSS placeholder silhouette — no external images required.
export default function CharacterSilhouette({
  gender,
  appearanceId,
  size = 'md',
  label,
}: CharacterSilhouetteProps) {
  const { t } = useLocale();

  const colorA = gender === 'girl' ? '#e8a0bf' : '#89b4e8';
  const colorB = gender === 'girl' ? '#c97bb8' : '#5a8ec4';
  const isFirstAppearance = appearanceId === 'childF01' || appearanceId === 'childM01';
  const fill = isFirstAppearance ? colorA : colorB;

  return (
    <div
      className={`silhouette silhouette--${size}`}
      role="img"
      aria-label={label ?? t[`appearanceLabel_${appearanceId}`]}
    >
      {/* Simple SVG person silhouette */}
      <svg viewBox="0 0 80 140" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        {/* head */}
        <circle cx="40" cy="24" r="18" fill={fill} opacity="0.85" />
        {/* body */}
        <ellipse cx="40" cy="78" rx="22" ry="32" fill={fill} opacity="0.75" />
        {/* legs */}
        <rect x="22" y="104" width="14" height="32" rx="7" fill={fill} opacity="0.65" />
        <rect x="44" y="104" width="14" height="32" rx="7" fill={fill} opacity="0.65" />
      </svg>
      <p className="silhouette__caption">
        {label ?? (isFirstAppearance ? t.createStyleA : t.createStyleB)}
      </p>
    </div>
  );
}
