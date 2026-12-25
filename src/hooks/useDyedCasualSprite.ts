import { avatarPlan, hasAvatarArt, NATURAL_HAIR } from '../data/avatarRig';
import { canUseHairStudio, savedHairLook, type HairLook, type StyleId } from '../data/salonDye';
import type { AppearanceId, SaveGame } from '../types/save';
import { useAvatarRender } from './useRegisteredAvatar';

/** Only the exact saved identity, hairstyle, dye, age, and outfit can render. */
export function useDyedSpriteResult(source: string, look: HairLook, appearance?: AppearanceId) {
  const primaryPlan = avatarPlan(source, appearance, look);
  return useAvatarRender(primaryPlan);
}
export function useDyedSprite(source: string, look: HairLook, appearance?: AppearanceId) {
  return useDyedSpriteResult(source, look, appearance).src;
}
export function useDyedCasualSpriteResult(source: string, save: SaveGame) {
  return useDyedSpriteResult(source, canUseHairStudio(save) ? savedHairLook(save) : NATURAL_HAIR, save.character?.appearanceId);
}
export function useDyedCasualSprite(source: string, save: SaveGame) {
  return useDyedCasualSpriteResult(source, save).src;
}
export function supportsUniformHairStyle(source: string, style: StyleId, appearance?: AppearanceId, look: HairLook = NATURAL_HAIR) {
  return hasAvatarArt(source, appearance, { ...look, style });
}
