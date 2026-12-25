import { useLocale } from './LocaleContext';
import { gameText } from './gameText';

export function useGameTranslation() {
  const { locale } = useLocale();
  return (text: string, values?: Record<string, number | string>) => gameText(locale, text, values);
}
