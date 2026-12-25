const DAY_MS = 86_400_000;

export const CALCULUS_AB_EXAM = {
  date: '2027-05-10',
  schedule: 'https://apcentral.collegeboard.org/exam-administration-ordering-scores/exam-dates',
} as const;

export function localDate(now = new Date()) {
  return [
    String(now.getFullYear()).padStart(4, '0'),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-');
}

export function dayNumber(date: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith('0000')) return NaN;
  const time = Date.parse(date + 'T00:00:00Z');
  return Number.isFinite(time) && new Date(time).toISOString().slice(0, 10) === date ? time / DAY_MS : NaN;
}

export function calendarDate(day: number) {
  return new Date(day * DAY_MS).toISOString().slice(0, 10);
}
