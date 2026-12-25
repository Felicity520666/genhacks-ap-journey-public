import type { SaveGame, SchoolId } from '../../types/save';
import { hasPromArt } from '../promProgress';
import { isPaidPromOutfit } from '../formalOutfits';
import { campusSchool } from '../campusExploration';

export const DEPARTMENTS = ['everyday', 'merch', 'sportswear', 'formal'] as const;
export type Department = typeof DEPARTMENTS[number];
export const SERVICES = ['cuts', 'styles', 'extensions', 'colour'] as const;
export type Service = typeof SERVICES[number];
export const TUTOR_SHIFTS = ['limits', 'derivatives'] as const;
export type TutorShiftId = typeof TUTOR_SHIFTS[number];
export const TUTOR_PAY = 25;
const STARTING_COINS = 75;
const schools = ['qinghe', 'maplewood', 'dawnbridge', 'asterwave', 'meridian'] as const;

const sharedClothes = [
  ['cream-cardigan-lilac-skirt', 'everyday', 40],
  ['sage-hoodie-jeans', 'everyday', 45],
  ['orange-varsity-chinos', 'everyday', 55],
  ['navy-overshirt-trousers', 'everyday', 45],
  ['campus-hoodie', 'merch', 65],
  ['burgundy-training-kit', 'sportswear', 55],
  ['gold-track-kit', 'sportswear', 70],
  ['violet-basketball-kit', 'sportswear', 75],
  ['rose-prom-dress', 'formal', 95],
  ['midnight-prom-gown', 'formal', 115],
  ['ivory-formal-set', 'formal', 100],
  ['plum-formal-suit', 'formal', 110],
] as const satisfies readonly (readonly [string, Department, number])[];
type SchoolClothing = `${SchoolId}-${'hoodie' | 'team-kit'}`;
export type ShopItemId = typeof sharedClothes[number][0] | SchoolClothing;
export type ShopItem = {
  id: ShopItemId; department: Department; price: number; src: string; school?: SchoolId;
};

export const CLOTHING: ShopItem[] = [
  ...sharedClothes.map(([id, department, price]) => ({ id, department, price, src: `/assets/characters/shared-wardrobe/catalog/${id}.webp` })),
  ...schools.flatMap(school => [
    { id: `${school}-hoodie`, school, department: 'merch', price: 65, src: `/assets/characters/shared-wardrobe/catalog/${school}-hoodie.webp` },
    { id: `${school}-team-kit`, school, department: 'sportswear', price: 75, src: `/assets/characters/shared-wardrobe/catalog/${school}-team-kit.webp` },
  ] satisfies ShopItem[]),
];

const hairServices = [
  ['textured-crop', 'cuts', 30],
  ['layered-bob', 'cuts', 35],
  ['curly-lob', 'cuts', 40],
  ['long-layers', 'styles', 40],
  ['curly-ponytail', 'styles', 35],
  ['braid-extensions', 'extensions', 75],
  ['pink-waves', 'colour', 55],
  ['copper-curls', 'colour', 50],
] as const satisfies readonly (readonly [string, Service, number])[];

export const HAIR = hairServices.map(([id, service, price]) => ({ id, service, price, src: `/assets/shop/salon/${id}.webp` }));
export type HairOption = typeof HAIR[number];

export function availableClothes(school: SchoolId, _save: SaveGame) {
  return CLOTHING.filter(item => !item.school || item.school === school);
}

export function ownedClothes(save: SaveGame) {
  return CLOTHING.filter(item => save.wardrobe.includes(item.id));
}

export function coinBalance(save: SaveGame) {
  const coins = save.campusWallet?.coins;
  return typeof coins === 'number' && Number.isSafeInteger(coins) && coins >= 0 ? coins : STARTING_COINS;
}

export function purchaseClothes(save: SaveGame, id: ShopItemId, formalConfirmed=false): Partial<SaveGame> {
  const item = CLOTHING.find(candidate => candidate.id === id);
  const school = campusSchool(save);
  const coins = coinBalance(save);
  if (!item || !school || (isPaidPromOutfit(id) && (!formalConfirmed || !hasPromArt(save,id))) || (item.school && item.school !== school) || save.wardrobe.includes(id) || coins < item.price) return {};
  return {
    wardrobe: [...save.wardrobe, id],
    campusWallet: { ...save.campusWallet, coins: coins - item.price },
  };
}

export function tutorPaid(save: SaveGame, shift: TutorShiftId) {
  return Array.isArray(save.campusWallet?.tutoringPaid) && save.campusWallet.tutoringPaid.includes(shift);
}

export function payTutoring(save: SaveGame, shift: TutorShiftId): Partial<SaveGame> {
  if (!campusSchool(save) || tutorPaid(save, shift)) return {};
  const previouslyPaid = Array.isArray(save.campusWallet?.tutoringPaid) ? save.campusWallet.tutoringPaid : [];
  return { campusWallet: { coins: coinBalance(save) + TUTOR_PAY, tutoringPaid: [...previouslyPaid, shift] } };
}
