// ─── LocaleContext — provides t() and locale switcher to all components ───────

import { createContext, useContext, useState, useCallback, useEffect, useMemo, type ReactNode } from 'react';
import { LOCALE_META, type LocaleCode, type TranslationDict } from './types';
import { loadLocale, saveLocale, getDict } from './index';

interface LocaleAPI {
  locale: LocaleCode;
  t: TranslationDict;
  setLocale: (code: LocaleCode) => void;
}

const LocaleContext = createContext<LocaleAPI | null>(null);

export function LocaleProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<LocaleCode>(() => loadLocale());
  const t = useMemo(() => getDict(locale), [locale]);

  const setLocale = useCallback((code: LocaleCode) => {
    saveLocale(code);
    setLocaleState(code);
  }, []);

  // Sync document lang attribute and dir for RTL support
  useEffect(() => {
    const meta = LOCALE_META.find((m) => m.code === locale);
    if (meta) {
      document.documentElement.lang = meta.htmlLang;
      document.documentElement.dir = meta.rtl ? 'rtl' : 'ltr';
    }
  }, [locale]);

  return (
    <LocaleContext.Provider value={{ locale, t, setLocale }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleAPI {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used inside <LocaleProvider>');
  return ctx;
}
