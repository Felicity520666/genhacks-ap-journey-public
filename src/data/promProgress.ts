import type { SaveGame, PromOutfit, PromProgress } from '../types/save';
import { isFreePromOutfit,isPaidPromOutfit,isFormalOutfit,FREE_PROM_OUTFITS,PAID_PROM_OUTFITS } from './formalOutfits';
import { TEEN_PROM_CLASSIC_SPRITES, TEEN_PROM_MODERN_SPRITES } from './sprites';
import { avatarPlan, NATURAL_HAIR } from './avatarRig';
import { savedHairLook } from './salonDye';

// The invitation is revealed by Showcase Day's finish action, not by opening wardrobe.
export function isPromUnlocked(save: SaveGame): boolean {
  return Boolean(save.character && save.showcaseDay.completed && save.prom.invitationSeen && save.prom.wardrobeUnlocked);
}
export function promSource(save:SaveGame,id:PromOutfit|null|undefined){
  const appearance=save.character?.appearanceId;
  if(!appearance||!id)return '';
  if(id==='classic')return TEEN_PROM_CLASSIC_SPRITES[appearance];
  if(id==='modern')return TEEN_PROM_MODERN_SPRITES[appearance];
  return isPaidPromOutfit(id)?'/assets/characters/shared-wardrobe/'+id+'.webp':'';
}
export function freePromClaim(save:SaveGame){
  return isFreePromOutfit(save.prom.freeOutfit)?save.prom.freeOutfit:isFreePromOutfit(save.prom.selectedOutfit)?save.prom.selectedOutfit:null;
}
/** A catalog hanger or a headless v2 plate does not count as wearable art. */
export function hasPromArt(save:SaveGame,id:PromOutfit){
  const src=promSource(save,id),appearance=save.character?.appearanceId;
  return avatarPlan(src,appearance,savedHairLook(save)).kind!=='unavailable' ||
    avatarPlan(src,appearance,NATURAL_HAIR).kind!=='unavailable';
}
export function canSelectPromOutfit(save:SaveGame,id:PromOutfit){
  if(!isPromUnlocked(save)||!hasPromArt(save,id))return false;
  if(isFreePromOutfit(id)){const claim=freePromClaim(save);return !claim||claim===id;}
  return isPaidPromOutfit(id)&&save.wardrobe.includes(id);
}
export function selectPromOutfit(save:SaveGame,id:PromOutfit):Partial<SaveGame>{
  if(!canSelectPromOutfit(save,id))return {};
  const claim=freePromClaim(save)??(isFreePromOutfit(id)?id:null);
  return {prom:{...save.prom,selectedOutfit:id,freeOutfit:claim,originalHairForProm:false}};
}
export function availablePromSelections(save:SaveGame):readonly PromOutfit[]{
  return [...FREE_PROM_OUTFITS,...PAID_PROM_OUTFITS.filter(id=>save.wardrobe.includes(id))];
}
export function normalizedProm(save:SaveGame,progress:PromProgress):PromProgress{
  const legacy=save.offDutyLook?.outfit,raw=progress.selectedOutfit;
  const selected=isFormalOutfit(raw)?raw:isFormalOutfit(legacy)?legacy:null;
  const valid=selected&&(!isPaidPromOutfit(selected)||save.wardrobe.includes(selected))?selected:null;
  const claim=isFreePromOutfit(progress.freeOutfit)?progress.freeOutfit:isFreePromOutfit(valid)?valid:null;
  const compatible=valid&&isFreePromOutfit(valid)&&claim!==valid?claim:valid;
  return {...progress,selectedOutfit:compatible,freeOutfit:claim,originalHairForProm:Boolean(progress.originalHairForProm)};
}
export function resolvePromLook(save:SaveGame){
  const selected=save.prom.selectedOutfit;
  const src=selected&&canSelectPromOutfit(save,selected)?promSource(save,selected):'';
  const appearance=save.character?.appearanceId;
  const exact=avatarPlan(src,appearance,savedHairLook(save));
  const natural=avatarPlan(src,appearance,NATURAL_HAIR);
  const plan=exact.kind!=='unavailable'?exact:save.prom.originalHairForProm?natural:exact;
  return {src,plan,requiresHairConsent:exact.kind==='unavailable'&&natural.kind!=='unavailable'&&!save.prom.originalHairForProm,
    naturalAvailable:natural.kind!=='unavailable',
    facesRight:appearance==='childF01'||appearance==='childM01'};
}
