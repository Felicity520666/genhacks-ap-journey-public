// Avatar v3: resolve only exact, complete sprites. The artwork's original
// anatomy, hair/face alignment, proportions, shoes and alpha are inseparable.
// The v2 plates/head layers remain on disk, quarantined, NOT runtime approvals.
import type { AppearanceId, SaveGame, SchoolId } from '../types/save';
import { hairHex, type HairLook } from './salonDye';
import { CHILD_SPRITES_FACE_LEFT, TEEN_SPRITES_FACE_LEFT, TEEN_UNIFORM_SPRITES,
  TEEN_PROM_CLASSIC_SPRITES, TEEN_PROM_MODERN_SPRITES } from './sprites';
import { WHOLE_STANDING, WHOLE_SKATING, type WholeStanding } from './wholeAvatarAssets';
import { STANDING_V6, SKATING_V6 } from './avatarV6Assets';
import { STANDING_V7, SKATING_V7, EXACT_HAIR_MASKS } from './avatarV7Assets';
import { STANDING_V5 } from './avatarV5Assets';
import { STANDING_V4 } from './avatarV4Assets';

export type AvatarFrame = { w: number; h: number; left: number; right: number; top: number; sole: number; contactX: number };
export type RegisteredAvatar = {
  identity: string; plate: string; rear: string; front: string; mask: string;
  frame: AvatarFrame; color?: string;
};
// Retained as a compatibility API for the previous renderer/test callers.
// Re-enable ONLY after a separate visual acceptance of the exact art; file
// hashes or the existence of plates alone never constitute acceptance.
export function registeredAvatar(_source: string, _appearance: AppearanceId | undefined, _look: HairLook): RegisteredAvatar | undefined {
  return undefined;
}
export const NATURAL_HAIR: HairLook = { style: 'original', dye: 'natural' };
export type CompleteAvatar = { kind: 'complete'; src: string; mask?: string; color?: string };
export type AvatarPlan = { kind: 'rig'; art: RegisteredAvatar } | CompleteAvatar | { kind: 'unavailable' };
const unavailable = { kind: 'unavailable' } as const;
const shop = /^\/assets\/characters\/shared-wardrobe\/([\w-]+)\.webp$/;

function nativeOutfit(source: string, identity: AppearanceId) {
  if (source === TEEN_SPRITES_FACE_LEFT[identity]) return 'default';
  if (source === TEEN_PROM_CLASSIC_SPRITES[identity]) return 'classic';
  if (source === TEEN_PROM_MODERN_SPRITES[identity]) return 'modern';
  for (const [school, path] of Object.entries(TEEN_UNIFORM_SPRITES[identity])) {
    if (source === path) return 'uniform-' + school;
  }
}
const byShape = new Map([...STANDING_V7,...STANDING_V6, ...STANDING_V5, ...STANDING_V4, ...WHOLE_STANDING].map(row => [[row.identity, row.outfit, row.style].join('|'), row]));
function matchingComplete(appearance: AppearanceId, outfit: string, look: HairLook, color?: string): CompleteAvatar | undefined {
  const row: WholeStanding | undefined = byShape.get([appearance, outfit, look.style].join('|'));
  if (!row) return;
  const mask=row.mask??EXACT_HAIR_MASKS[row.src];
  if(color&&!mask)return;
  return { kind: 'complete', src: row.src, ...(color && { mask, color }) };
}
/** The canonical natural originals always win, including story formal art.
 * Modified styles must match THIS exact identity, outfit and hairstyle.
 * A mask is always paired to its own full sprite, never transferred/scaled.
 */
export function avatarPlan(source: string, appearance: AppearanceId | undefined, look: HairLook): AvatarPlan {
  if (!source || !appearance) return unavailable;
  if (Object.values(CHILD_SPRITES_FACE_LEFT[appearance]).includes(source)) {
    return { kind: 'complete', src: source };
  }
  const color = hairHex(look);
  if (color && !/^#[0-9a-f]{6}$/i.test(color)) return unavailable;
  const native = nativeOutfit(source, appearance);
  if (native && look.style === 'original' && !color) return { kind: 'complete', src: source };
  if(native&&look.style==='original'&&color&&EXACT_HAIR_MASKS[source])return {kind:'complete',src:source,mask:EXACT_HAIR_MASKS[source],color};
  const outfit = native ?? shop.exec(source)?.[1];
  if (!outfit) return unavailable;
  return matchingComplete(appearance, outfit, look, color) ?? unavailable;
}
export const hasAvatarArt = (source: string, appearance: AppearanceId | undefined, look: HairLook) =>
  avatarPlan(source, appearance, look).kind !== 'unavailable';

type RinkEquipment = {
  kind: 'skater'; plan: CompleteAvatar; naturalSrc: string; footwear: 'ice-skates';
  pose: 'side'; gear: 'rink-rental' | 'outfit-skates'; style: HairLook['style']; wardrobeOutfit: string;
} | { kind: 'unavailable'; reason: 'age' | 'asset' };
/** Activity clothing and footwear are presentation state, never the saved
 * wardrobe. This resolver is intentionally independent of school/ownership.
 * Every recovered side pose has boots AND blades authored into the full art.
 * Nothing can fall through to an ordinary-shoe standing figure on the ice.
 * When exact per-outfit skating art exists, add it to a reviewed keyed registry;
 * until then the rink supplies the temporary activity kit, at no cost.
 */
export function resolveRinkEquipment(appearance: AppearanceId, look: HairLook,
  wardrobeOutfit: string, age: NonNullable<SaveGame['character']>['ageStage'], school?: SchoolId): RinkEquipment {
  if (age === 'child') return { kind: 'unavailable', reason: 'age' };
  const outfitKey = wardrobeOutfit === 'uniform' && school ? 'uniform-' + school : wardrobeOutfit;
  const color = hairHex(look);
  if (color && !/^#[0-9a-f]{6}$/i.test(color)) return { kind: 'unavailable', reason: 'asset' };
  const compatible = [...SKATING_V7,...SKATING_V6,...WHOLE_SKATING].filter(item => item.identity === appearance && item.style === look.style && item.footwear === 'ice-skates');
  const maskFor=(item:typeof compatible[number])=>item.mask??EXACT_HAIR_MASKS[item.src];
  const supportsLook = (item: typeof compatible[number]) => !color || Boolean(maskFor(item));
  const exact=compatible.find(item => item.gear === 'outfit-skates' && item.outfit === outfitKey && supportsLook(item));
  const rental=compatible.find(item=>item.gear==='rink-rental'&&!item.outfit&&supportsLook(item));
  const row=exact??rental;
  if (!row) return { kind: 'unavailable', reason: 'asset' };
  const mask=maskFor(row);
  return { kind: 'skater', plan: { kind: 'complete', src: row.src, ...(color && mask && { mask, color }) },
    naturalSrc: row.src, style: row.style, footwear: row.footwear, pose: row.pose,
    gear: row.gear, wardrobeOutfit };
}
