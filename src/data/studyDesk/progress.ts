import type { SaveGame } from '../../types/save';
import { calendarDate, dayNumber } from './calendar';

const GIFT_INTERVAL = 5;
const CHECK_IN_POINTS = 5;
const REPEAT_GIFT_POINTS = 20;
export const COZY_OUTFIT = 'cream-cardigan-lilac-skirt';
export const COZY_ART = '/assets/shop/clothing/cream-cardigan-lilac-skirt.webp';

export interface StudyDeskProgress {
  checked: string[];
  repaired: string[];
  gifts: string[];
  bookmarks: string[];
  examDate?: string;
}

const giftId = (index: number) => `study-gift-${index}`;
export const EMPTY_STUDY_DESK: StudyDeskProgress = { checked: [], repaired: [], gifts: [], bookmarks: [] };

function strings(value: unknown) {
  return Array.isArray(value) ? [...new Set(value.filter((entry): entry is string => typeof entry === 'string'))] : [];
}

export function readStudyDesk(raw?: Partial<StudyDeskProgress>): StudyDeskProgress {
  if (!raw) return EMPTY_STUDY_DESK;
  const checked = strings(raw.checked).filter(date => Number.isFinite(dayNumber(date)));
  const recorded = new Set(checked);
  const gifts = strings(raw.gifts);
  const possible = Array.from({ length: Math.floor(checked.length / GIFT_INTERVAL) }, (_, index) => giftId(index + 1));
  const missing = possible.findIndex(id => !gifts.includes(id));
  const claimed = missing < 0 ? possible : possible.slice(0, missing);
  return {
    checked,
    repaired: strings(raw.repaired).filter(date => !recorded.has(date) && Number.isFinite(dayNumber(date))).slice(0, claimed.length),
    gifts: claimed,
    bookmarks: strings(raw.bookmarks),
    examDate: typeof raw.examDate === 'string' && Number.isFinite(dayNumber(raw.examDate)) ? raw.examDate : undefined,
  };
}

export function studyTotals(progress: StudyDeskProgress) {
  const remaining = progress.checked.length - progress.gifts.length * GIFT_INTERVAL;
  return {
    points: progress.checked.length * CHECK_IN_POINTS + Math.max(0, progress.gifts.length - 1) * REPEAT_GIFT_POINTS,
    cards: progress.gifts.length - progress.repaired.length,
    towardGift: Math.min(GIFT_INTERVAL, remaining),
    giftReady: remaining >= GIFT_INTERVAL,
    giftSize: GIFT_INTERVAL,
  };
}

function hasFutureDay(progress: StudyDeskProgress, today: string) {
  return [...progress.checked, ...progress.repaired].some(day => day > today);
}

export function canCheckIn(progress: StudyDeskProgress, today: string) {
  return Number.isFinite(dayNumber(today)) && !hasFutureDay(progress, today) &&
    !progress.checked.includes(today) && !progress.repaired.includes(today);
}

export function canRepair(progress: StudyDeskProgress, today: string) {
  const day = dayNumber(today);
  if (!Number.isFinite(day) || studyTotals(progress).cards <= 0 || hasFutureDay(progress, today)) return false;
  const chain = new Set([...progress.checked, ...progress.repaired]);
  return !chain.has(calendarDate(day - 1)) && chain.has(calendarDate(day - 2));
}

export function currentStreak(progress: StudyDeskProgress, today: string) {
  const chain = new Set([...progress.checked, ...progress.repaired]);
  let cursor = dayNumber(today);
  if (!Number.isFinite(cursor)) return 0;
  if (!chain.has(today)) cursor--;
  let streak = 0;
  while (chain.has(calendarDate(cursor))) { streak++; cursor--; }
  return streak;
}

export function checkIn(save: SaveGame, today: string): Partial<SaveGame> {
  const desk = save.studyDesk;
  if (!canCheckIn(desk, today)) return {};
  return { studyDesk: { ...desk, checked: [...desk.checked, today] } };
}

export function repairStreak(save: SaveGame, today: string): Partial<SaveGame> {
  const desk = save.studyDesk;
  if (!canRepair(desk, today)) return {};
  return { studyDesk: { ...desk, repaired: [...desk.repaired, calendarDate(dayNumber(today) - 1)] } };
}

export function claimGift(save: SaveGame, id: string): Partial<SaveGame> {
  const desk = save.studyDesk;
  if (id !== nextGiftId(desk) || !studyTotals(desk).giftReady) return {};
  const patch: Partial<SaveGame> = { studyDesk: { ...desk, gifts: [...desk.gifts, id] } };
  if (!desk.gifts.length && !save.wardrobe.includes(COZY_OUTFIT)) patch.wardrobe = [...save.wardrobe, COZY_OUTFIT];
  return patch;
}

export const nextGiftId = (desk: StudyDeskProgress) => giftId(desk.gifts.length + 1);
