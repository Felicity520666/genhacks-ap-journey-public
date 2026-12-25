import type { AppearanceId, SaveGame } from '../types/save';
import { appliedCampusOutfit } from './campusLook';
import { hairHex, savedHairLook, type HairLook } from './salonDye';
import type { FieldMode } from './sportsMotion';

const ROOT = '/assets/characters/reviewed/f01/';
const TEAL = '#3EAD9E';

export function reviewedStandingArt(source: string, appearance: AppearanceId | undefined, look: HairLook) {
  if (appearance !== 'childF01') return undefined;
  const file = source.slice(source.lastIndexOf('/') + 1);
  const style = look.style;
  if (style !== 'tailored' && style !== 'styled') return undefined;
  const salon = file === 'char_teen_f01_casual_face-left_listening_v001.webp' ? 'casual'
    : file === 'char_teen_f01_uniform_meridian_face-left_listening_v001.webp' ? 'meridian' : undefined;
  const prom = /^char_teen_f01_prom_(classic|modern)_face-right_listening_v001\.webp$/.exec(file);
  if (prom && style === 'tailored') return ROOT + 'prom-' + prom[1] + '-tailored.webp';
  if (salon && hairHex(look)) return ROOT + salon + '-' + style + '.webp';
  if (style === 'tailored' && hairHex(look) && (file === 'sage-hoodie-jeans.webp' || file === 'burgundy-training-kit.webp')) return ROOT + file;
  return undefined;
}

export function reviewedFieldArt(save: SaveGame, mode: FieldMode): readonly string[] {
  const hair = savedHairLook(save);
  if (save.character?.appearanceId !== 'childF01' || save.character.ageStage !== 'teen' ||
      appliedCampusOutfit(save) !== 'burgundy-training-kit' || hair.style !== 'tailored' ||
      hairHex(hair)?.toUpperCase() !== TEAL) return [];
  return Array.from({ length: 8 }, (_, index) => `${ROOT}motion-v2/${mode}-${index + 1}.webp`);
}
