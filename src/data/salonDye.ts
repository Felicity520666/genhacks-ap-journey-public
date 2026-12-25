import type { AppearanceId, SaveGame } from '../types/save';
import { coinBalance } from './campusShop/catalog';

export const DYE_PRICES = { natural: 0, rose: 45, auburn: 30, violet: 45, teal: 45, silver: 50 } as const;
export type DyeId = keyof typeof DYE_PRICES;
export const DYE_IDS = Object.keys(DYE_PRICES) as DyeId[];
export const STYLE_PRICES = { original: 0, tailored: 25, styled: 30, extensions: 40 } as const;
export type StyleId = keyof typeof STYLE_PRICES;
export const STYLE_IDS = Object.keys(STYLE_PRICES) as StyleId[];

export interface HairLook {
  style: StyleId;
  dye: DyeId;
  hex?: string;
}

export const CUSTOM_DYE_PRICE = 45;
export const DYE_HEX: Record<Exclude<DyeId, 'natural'>, string> = {
  rose: '#D86C93', auburn: '#AE6142', violet: '#9469CF', teal: '#3EAD9E', silver: '#C5C8D4',
};

export function normalizeHairHex(value: unknown) {
  if (typeof value !== 'string') return undefined;
  const digits = /^#?([0-9a-f]{6})$/i.exec(value.trim())?.[1];
  return digits ? `#${digits.toUpperCase()}` : undefined;
}

export function hairHex(look: HairLook) {
  return look.hex ?? (look.dye === 'natural' ? undefined : DYE_HEX[look.dye]);
}

export function dyeChangePrice(look: HairLook) {
  return look.hex ? CUSTOM_DYE_PRICE : DYE_PRICES[look.dye];
}

export function normalizeHairLook(raw: unknown, legacyDye?: unknown): HairLook {
  const look = raw && typeof raw === 'object' ? raw as Partial<HairLook> : undefined;
  const hex = normalizeHairHex(look?.hex);
  const dye = look?.dye ?? legacyDye;
  return {
    style: STYLE_IDS.find(id => id === look?.style) ?? 'original',
    dye: hex ? 'natural' : DYE_IDS.find(id => id === dye) ?? 'natural',
    ...(hex && { hex }),
  };
}

export function savedHairLook(save: SaveGame): HairLook {
  return normalizeHairLook(save.character?.hairLook, save.offDutyLook?.hair);
}

const appearanceArt = {
  childF01: 'f01',
  childF02: 'f02',
  childM01: 'm01',
  childM02: 'm02',
} as const;

export function hairPortrait(appearance: AppearanceId, look: HairLook) {
  const id = appearanceArt[appearance];
  if (id === 'f02') {
    return pairedArt(`/assets/characters/hair-variants/portrait/${id}-${look.style}`,
      `/assets/characters/hair-masks/portrait-v2/${id}-${look.style}.png`, look);
  }
  if (id === 'f01' && look.style !== 'original') {
    return pairedArt(`/assets/characters/hair-studio/${id}-${look.style}`,
      `/assets/characters/playtest-looks/${id}-${look.style}-portrait-mask.png`, look);
  }
  return pairedArt(`/assets/characters/hair-studio/${id}-${look.style}`, `/assets/characters/hair-masks/portrait/${id}-${look.style}.png`, look);
}

export type SkatingView = 'side' | 'toward' | 'away';

export function skatingHairArt(appearance: AppearanceId, look: HairLook, view: SkatingView = 'side') {
  const id = appearanceArt[appearance];
  const depth = view !== 'side';
  const stem = `${id}-${look.style}${depth ? `-${view}` : ''}`;
  return pairedArt(`/assets/characters/skating/${depth ? 'directions' : 'looks'}/${stem}`, `/assets/characters/hair-masks/skating/${stem}.png`, look);
}

function pairedArt(base: string, mask: string, look: HairLook) {
  return { src: `${base}.webp`, mask, color: hairHex(look) };
}

export function sameHairLook(a: HairLook, b: HairLook) {
  return a.style === b.style && a.dye === b.dye && a.hex === b.hex;
}

export function isCustomHair(look: HairLook) {
  return look.style !== 'original' || look.dye !== 'natural' || Boolean(look.hex);
}

export function quoteHairChange(current: HairLook, draft: HairLook) {
  return (current.style === draft.style ? 0 : STYLE_PRICES[draft.style]) +
    (current.dye === draft.dye && current.hex === draft.hex ? 0 : dyeChangePrice(draft));
}

export function canUseHairStudio(save: SaveGame) {
  return save.character?.ageStage === 'teen' || save.character?.ageStage === 'young-adult';
}

export function applySalonLook(save: SaveGame, appearance: AppearanceId, previous: HairLook, draft: HairLook): Partial<SaveGame> {
  if (save.character?.appearanceId !== appearance || !canUseHairStudio(save) ||
      !sameHairLook(savedHairLook(save), previous) || sameHairLook(previous, draft) ||
      !STYLE_IDS.includes(draft.style) || !DYE_IDS.includes(draft.dye) ||
      (draft.hex !== undefined && (draft.dye !== 'natural' || normalizeHairHex(draft.hex) !== draft.hex))) return {};
  const price = quoteHairChange(previous, draft);
  const balance = coinBalance(save);
  if (balance < price) return {};
  const character = { ...save.character, hairLook: draft };
  if (!price) return { character };
  return { character, campusWallet: { ...save.campusWallet, coins: balance - price } };
}
