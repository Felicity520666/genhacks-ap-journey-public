import { useLocale } from '../i18n/LocaleContext';
import { LOCALE_META } from '../i18n/types';

import './LanguageSelector.css';

export default function LanguageSelector() {
  const { locale, setLocale, t } = useLocale();

  return (
    <span className="lang-select-wrap app-language">
      <select
        className="lang-select"
        value={locale}
        onChange={(e) => setLocale(e.target.value as typeof locale)}
        aria-label={t.settingsLanguage}
      >
        {LOCALE_META.map((meta) => (
          <option key={meta.code} value={meta.code} lang={meta.htmlLang}>
            {meta.nativeName}
          </option>
        ))}
      </select>
      <span className="lang-select__chevron" aria-hidden="true" />
    </span>
  );
}
