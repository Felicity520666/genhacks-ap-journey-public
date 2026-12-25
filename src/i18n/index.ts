// ─── i18n registry ───────────────────────────────────────────────────────────

import type { LocaleCode, TranslationDict } from './types';
import en    from './locales/en';
import zhCN  from './locales/zh-CN';
import es    from './locales/es';
import ptBR  from './locales/pt-BR';
import fr    from './locales/fr';
import de    from './locales/de';
import hi    from './locales/hi';
import ar    from './locales/ar';
import ko    from './locales/ko';
import zhTW  from './locales/zh-TW';
import ja    from './locales/ja';

export const LOCALES: Record<LocaleCode, TranslationDict> = {
  'en':    en,
  'zh-CN': zhCN,
  'es':    es,
  'pt-BR': ptBR,
  'fr':    fr,
  'de':    de,
  'hi':    hi,
  'ar':    ar,
  'ko':    ko,
  'zh-TW': zhTW,
  'ja':    ja,
};

const LOCALE_STORAGE_KEY = 'apjourney_locale';
const DEFAULT_LOCALE: LocaleCode = 'en';

export function loadLocale(): LocaleCode {
  let stored: string | null;
  try { stored = localStorage.getItem(LOCALE_STORAGE_KEY); } catch { return DEFAULT_LOCALE; }
  if (stored && Object.prototype.hasOwnProperty.call(LOCALES, stored)) return stored as LocaleCode;
  return DEFAULT_LOCALE;
}

export function saveLocale(code: LocaleCode): void {
  try { localStorage.setItem(LOCALE_STORAGE_KEY, code); } catch { /* locale remains active in memory */ }
}

const reportedFallbacks = new Set<string>();

/** Resolve each key from the authored locale before using the English default. */
export function getDict(code: LocaleCode): TranslationDict {
  if (code === DEFAULT_LOCALE) return en;
  const authored = LOCALES[code];
  const resolved = { ...en };
  for (const key of Object.keys(en) as (keyof TranslationDict)[]) {
    const value = authored[key];
    if (typeof value === 'string' && value.trim()) {
      resolved[key] = value;
    } else if (import.meta.env.DEV && !reportedFallbacks.has(`${code}.${key}`)) {
      reportedFallbacks.add(`${code}.${key}`);
      console.warn(`[i18n] Missing ${code}.${key}; using English.`);
    }
  }
  return resolved;
}
