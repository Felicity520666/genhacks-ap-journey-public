import { hasPromArt, promSource } from './promProgress';
import { isFormalOutfit, isPaidPromOutfit } from './formalOutfits';
import type { AppearanceId, SaveGame } from '../types/save';
import {
  CHILD_SPRITES_FACE_LEFT, TEEN_SPRITES_FACE_LEFT, resolveTeenUniform,
} from './sprites';
import { campusSchool } from './campusExploration';
import { CLOTHING, ownedClothes, type ShopItemId } from './campusShop/catalog';
import { hasAvatarArt, NATURAL_HAIR } from './avatarRig';
import { canUseHairStudio, savedHairLook } from './salonDye';

export const CREAM_CARDIGAN = 'cream-cardigan-lilac-skirt';
export type CampusOutfit = 'default' | 'uniform' | 'classic' | 'modern' | ShopItemId;
const shopIds = new Set<string>(CLOTHING.map(({ id }) => id));

export function isShopOutfit(id: string): id is ShopItemId {
  return shopIds.has(id);
}

export function hasWearableShopArt(save: SaveGame, item: ShopItemId) {
  return canUseHairStudio(save) && isShopOutfit(item) && (isPaidPromOutfit(item)?hasPromArt(save,item):hasAvatarArt(
    `/assets/characters/shared-wardrobe/${item}.webp`, save.character?.appearanceId, savedHairLook(save)));
}

export function campusOutfits(save: SaveGame): CampusOutfit[] {
  const outfits: CampusOutfit[] = ['default'];
  if (!canUseHairStudio(save)) return outfits;
  if (save.firstTerm.uniformIssued && campusSchool(save)) outfits.push('uniform');
  return [...outfits, ...ownedClothes(save).filter(item=>!isFormalOutfit(item.id)).map(item => item.id)];
}

export function compatibleSavedCampusOutfit(save: SaveGame): CampusOutfit | undefined {
  const outfit = save.offDutyLook?.outfit;
  return outfit && campusOutfits(save).includes(outfit) ? outfit : undefined;
}

export function appliedCampusOutfit(save: SaveGame): CampusOutfit {
  return compatibleSavedCampusOutfit(save)
    ?? (save.firstTerm.uniformIssued && canUseHairStudio(save) && campusSchool(save) ? 'uniform' : 'default');
}

export function equipCampusOutfit(save: SaveGame, outfit: CampusOutfit): Partial<SaveGame> {
  if (isFormalOutfit(outfit) || !campusOutfits(save).includes(outfit) || !hasAvatarArt(resolveCampusLook(save, outfit).src,
    save.character?.appearanceId, canUseHairStudio(save) ? savedHairLook(save) : NATURAL_HAIR)) return {};
  return { offDutyLook: { ...save.offDutyLook, outfit } };
}

export function avatarFacesRight(appearance: AppearanceId) {
  return appearance === 'childF01' || appearance === 'childM01';
}

export function resolveCampusLook(save: SaveGame, outfit = appliedCampusOutfit(save), forTryOn = false) {
  const appearance = save.character?.appearanceId ?? 'childF01';
  const facesRight = avatarFacesRight(appearance);
  if (save.character?.ageStage === 'child') {
    return { src: CHILD_SPRITES_FACE_LEFT[appearance].listening, facesRight: false };
  }
  if (isFormalOutfit(outfit)) {
    if(forTryOn)return {src:promSource(save,outfit),facesRight};
    return resolveCampusLook(save,appliedCampusOutfit(save));
  }
  if (isShopOutfit(outfit) && (forTryOn ? canUseHairStudio(save) : campusOutfits(save).includes(outfit))) {
    return { src: `/assets/characters/shared-wardrobe/${outfit}.webp`, facesRight };
  }
  const school = campusSchool(save);
  if (outfit === 'uniform' && school) {
    return { src: resolveTeenUniform(appearance, school), facesRight };
  }
  return { src: TEEN_SPRITES_FACE_LEFT[appearance], facesRight };
}
