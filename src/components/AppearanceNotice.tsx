import { useLocale } from '../i18n/LocaleContext';
import { APPEARANCE_COPY } from '../data/appearanceCopy';
import type { AvatarRender } from '../hooks/useRegisteredAvatar';

export default function AppearanceNotice({ art }: { art: AvatarRender }) {
  const { locale } = useLocale();
  return art.status === 'unavailable' ? <p className="appearance-notice" role="status">{APPEARANCE_COPY[locale].savedUnavailable}</p> : null;
}
