import type { SchoolId } from '../types/save';
import { resolveSchoolClassroomBackground } from '../data/assetManifest';
import { FRIEND_MINA_TEEN_UNIFORM_LISTENING_SPRITES_FACE_RIGHT } from '../data/sprites';
import StoryBackground from './StoryBackground';

import { resolveCampusLook } from '../data/campusLook';
import { useDyedCasualSpriteResult } from '../hooks/useDyedCasualSprite';
import { useSaveContext } from '../hooks/SaveContext';
import AppearanceNotice from './AppearanceNotice';

export default function ShowcaseStage({ schoolId }: { schoolId: SchoolId }) {
  const { save } = useSaveContext();
  const look = resolveCampusLook(save);
  const player = useDyedCasualSpriteResult(look.src, save);
  return <>
    <StoryBackground src={resolveSchoolClassroomBackground(schoolId)} />
    <div className="showcase-stage showcase-stage--player-left">
      <div aria-hidden="true">
        <img className="showcase-mina showcase-mina--turn-inward" src={FRIEND_MINA_TEEN_UNIFORM_LISTENING_SPRITES_FACE_RIGHT[schoolId]} alt="" />
        <img className={look.facesRight ? 'showcase-player' : 'showcase-player campus-cast-mirror'} src={player.src} alt="" style={{ maxHeight: "min(56dvh, 67%)" }} />
      </div>
      <AppearanceNotice art={player}/>
    </div>
  </>;
}
