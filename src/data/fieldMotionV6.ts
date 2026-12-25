import type { SaveGame } from '../types/save';
import type { FieldMode } from './sportsMotion';
import type { CompleteAvatar } from './avatarRig';
import { hairHex, savedHairLook } from './salonDye';
import { appliedCampusOutfit } from './campusLook';
import { campusSchool } from './campusExploration';
import { MOTION_V4 } from './avatarV4Assets';
import { MOTION_V5 } from './avatarV5Assets';
import { MOTION_V6 } from './avatarV6Assets';
import { MOTION_V7, EXACT_HAIR_MASKS } from './avatarV7Assets';
// Exact current identity, hairstyle, outfit, pose. Each dyed frame requires its OWN reviewed stencil.
export function resolveFieldMotionV6(save:SaveGame,mode:FieldMode){
 if(!save.character || save.character.ageStage!=='teen')return undefined;
 const look=savedHairLook(save),color=hairHex(look);
 if(color&&!/^#[0-9a-f]{6}$/i.test(color))return undefined;
 const applied=appliedCampusOutfit(save),school=campusSchool(save);
 const outfit=applied==='uniform'&&school?'uniform-'+school:applied;
 const row=[...MOTION_V7,...MOTION_V6,...MOTION_V5,...MOTION_V4].find(r=>r.identity===save.character?.appearanceId&&r.style===look.style&&r.mode===mode&&r.outfit===outfit);
 if(!row || row.frames.length!==4 || color&&row.frames.some(src=>!EXACT_HAIR_MASKS[src]))return undefined;
 const order=mode==='cartwheel'?[0,1,1,2,2,3,3,3]:[0,1,2,3,0,1,2,3];
 const plans: CompleteAvatar[]=order.map(i=>({kind:'complete',src:row.frames[i],...(color&&{color,mask:EXACT_HAIR_MASKS[row.frames[i]]})}));
 return {frames:plans.map(p=>p.src),plans,outfit:applied,temporary:false,reverseTravel:row.reverseTravel??(row.identity==='childM02'&&mode==='cartwheel')};
}
