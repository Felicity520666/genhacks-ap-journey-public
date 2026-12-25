import { fill } from './copy';
import authored from './gameTranslations.json';
import type { LocaleCode } from './types';

const catalogue: Partial<Record<LocaleCode, Record<string, string>>> = authored;

/** Translate authored display copy. Keep source text as the stable lookup key. */
export function gameText(locale: LocaleCode, source: string, values?: Record<string, number | string>) {
  const translated = catalogue[locale]?.[source] ?? source;
  return values ? fill(translated, values) : translated;
}
