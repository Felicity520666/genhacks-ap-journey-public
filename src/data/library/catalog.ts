import type { LocaleCode } from '../../i18n/types';
import english from './library-books.en.json';
import simplified from './library-books.zh-CN.json';
import { bookTranslations } from './translations';

export const BOOK_IDS = [
  'ap-ab-course-map', 'ap-ab-frq-archive', 'ap-ab-2025-frq-workbook', 'openstax-calculus', 'khan-ap-ab', 'lamar-calc-i-practice',
] as const;
export type BookId = (typeof BOOK_IDS)[number];
export type LibraryTopic = 'course-map' | 'exam-practice' | 'free-response' | 'limits' | 'derivatives' | 'integrals' | 'differential-equations';

export function isBookId(value: string | null): value is BookId {
  return BOOK_IDS.some(id => id === value);
}

export function bookCopy(locale: LocaleCode) {
  return BOOK_IDS.map(id => {
    const canonical = english.find(book => book.id === id)!;
    const authored = locale === 'en' ? canonical : locale === 'zh-CN' ? simplified.find(book => book.id === id)! : bookTranslations[locale][id];
    return {
      id,
      title: authored.title,
      summary: authored.summary,
      studyNote: authored.studyNote,
      publisher: canonical.publisher,
      topics: canonical.topics as LibraryTopic[],
      links: canonical.links.map(({ url }, index) => ({ url, label: authored.links[index]?.label ?? '' })),
    };
  });
}
