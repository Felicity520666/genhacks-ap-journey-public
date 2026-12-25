import type { AppearanceId, SaveGame } from '../types/save';
import type { FieldMode } from './sportsMotion';
import { hairHex, savedHairLook, type StyleId } from './salonDye';
import { appliedCampusOutfit } from './campusLook';
import { MOTION_V4 } from './avatarV4Assets';
export type MotionRow = { identity: AppearanceId; style: StyleId; mode: FieldMode; frames: readonly string[]; outfit: string; footwear: 'training-sneakers' | 'outfit-shoes'; reverseTravel?: boolean };
export function resolveFieldMotionV4(save: SaveGame, mode: FieldMode) {
  if (!save.character || save.character.ageStage !== 'teen') return undefined;
  const look = savedHairLook(save);
  // No mask is inferred from differently posed hair: an exact authored color is required.
  if (hairHex(look)) return undefined;
  const row = MOTION_V4.find(row => row.identity === save.character?.appearanceId && row.style === look.style && row.mode === mode);
  if (!row) return undefined;
  const temporary = appliedCampusOutfit(save) !== row.outfit;
  const order = mode === 'cartwheel' ? [0,1,1,2,2,3,3,3] : [0,1,2,3,0,1,2,3];
  return { frames: order.map(i => row.frames[i]), outfit: row.outfit, temporary, reverseTravel: row.identity === 'childM02' && mode === 'cartwheel' };
}
