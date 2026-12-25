import type { SaveGame } from '../types/save';
import type { FieldMode } from './sportsMotion';
import { hairHex, savedHairLook } from './salonDye';
import { appliedCampusOutfit } from './campusLook';
import { campusSchool } from './campusExploration';
import { MOTION_V4 } from './avatarV4Assets';
import { MOTION_V5 } from './avatarV5Assets';
// Only the exact currently equipped outfit, identity and hairstyle are eligible.
// A missing pose never silently changes the character into a training kit.
export function resolveFieldMotionV5(save:SaveGame,mode:FieldMode){
 if (!save.character || save.character.ageStage!=='teen')return undefined;
 const look=savedHairLook(save); if(hairHex(look))return undefined;
 const applied=appliedCampusOutfit(save);
 const school=campusSchool(save);
 const outfit=applied==='uniform'&&school?'uniform-'+school:applied;
 const row=[...MOTION_V5,...MOTION_V4].find(r=>r.identity===save.character?.appearanceId&&r.style===look.style&&r.mode===mode&&r.outfit===outfit);
 if(!row)return undefined;
 const order=mode==='cartwheel'?[0,1,1,2,2,3,3,3]:[0,1,2,3,0,1,2,3];
 return {frames:order.map(i=>row.frames[i]),outfit:applied,temporary:false,reverseTravel:row.reverseTravel??(row.identity==='childM02'&&mode==='cartwheel')};
}
