import { useEffect, useId, useState } from 'react';
import { MOTHER_SPRITES_FACE_RIGHT, TEACHER_RIVERA_SPRITES_FACE_RIGHT, FRIEND_MINA_SPRITES_FACE_RIGHT, CHILD_SPRITES_FACE_LEFT } from '../data/sprites';
import { FRIEND_MINA_TEEN_CASUAL_SPRITES_FACE_RIGHT, TEEN_SPRITES_FACE_LEFT } from '../data/sprites';
import { CONTINUITY_ART, OPEN_NOTEBOOK_SPRITES } from '../data/storyContinuityArt';
import { PARK_ART, PARK_KNEELING, parkBeat } from '../data/parkVisuals';
import type { AppearanceId } from '../types/save';
import { isChildhoodBedroomNode, isChildhoodClassroomNode, isChildhoodParkNode } from '../data/storyNodes';
import './NotebookMom.css';

/** Scene-relative actor geometry. x is the slot center; footY is the baseline
 * measured down from the stage top. trimY corrects uneven transparent padding. */
interface ActorPlacement { x: number; footY: number; visualHeight: number; trimY?: number; }
interface ScenePlacement { className: string; left: ActorPlacement; right: ActorPlacement; }

const STAGE_COORDINATES: Record<'home'|'notebook'|'letter'|'park'|'park-repair'|'placing'|'teacher'|'classroom'|'cafe'|'teen', ScenePlacement> = {
  home: { className: 'character-stage--home', left: { x: 34, footY: 115, visualHeight: 99 }, right: { x: 72, footY: 115, visualHeight: 76 } },
  notebook: { className: 'character-stage--notebook', left: { x: 31, footY: 101, visualHeight: 92 }, right: { x: 44, footY: 101, visualHeight: 70 } },
  letter: { className: 'character-stage--letter', left: { x: 35, footY: 105, visualHeight: 98 }, right: { x: 63, footY: 105, visualHeight: 89 } },
  teen: { className: 'character-stage--letter', left: { x: 33, footY: 104, visualHeight: 91 }, right: { x: 65, footY: 104, visualHeight: 87 } },
  placing: { className: 'character-stage--classroom character-stage--placing', left: { x: 42, footY: 99, visualHeight: 56 }, right: { x: 59, footY: 99, visualHeight: 72 } },
  park: { className: 'character-stage--park', left: { x: 35, footY: 98, visualHeight: 78 }, right: { x: 71, footY: 98, visualHeight: 78 } },
  'park-repair': { className: 'character-stage--park', left: { x: 35, footY: 99, visualHeight: 78 }, right: { x: 57, footY: 99, visualHeight: 58 } },
  teacher: { className: 'character-stage--classroom character-stage--teacher', left: { x: 42, footY: 99, visualHeight: 94 }, right: { x: 59, footY: 99, visualHeight: 72 } },
  classroom: { className: 'character-stage--classroom', left: { x: 42, footY: 99, visualHeight: 72 }, right: { x: 62, footY: 99, visualHeight: 72 } },
  cafe: { className: 'character-stage--cafe', left: { x: 38, footY: 118, visualHeight: 78 }, right: { x: 72, footY: 118, visualHeight: 78 } },
};

/** Optical foot corrections measured from the accepted sprites' alpha bounds. */
const CAFE_PLAYER_TRIM: Partial<Record<AppearanceId, number>> = {
  childF01: -1.15, childF02: -1.15, childM01: -.70, childM02: -.61,
};

const STORY_POSES = '/assets/story/';

interface StoryVisual { scene: keyof typeof STAGE_COORDINATES; leftSrc?: string; rightSrc: string; mirrorRight?: boolean; }

export function getStoryVisual(nodeId: string, appearanceId: AppearanceId, lineIndex = 0, parkIntro = false): StoryVisual {
  const child = CHILD_SPRITES_FACE_LEFT[appearanceId];
  const teen = appearanceId === 'childF02' ? CONTINUITY_ART + 'teen-f02-original.webp' : TEEN_SPRITES_FACE_LEFT[appearanceId];
  if (nodeId === 'v007-entrance-letter') {
    const mirrorRight = appearanceId === 'childF01' || appearanceId === 'childM01';
    return { scene: 'letter', leftSrc: CONTINUITY_ART + 'mom-letter.webp', rightSrc: teen, mirrorRight };
  }
  if (nodeId === 'v007-entrance' || nodeId === 'v007-preparation-mina') {
    return { scene: 'teen', leftSrc: nodeId === 'v007-preparation-mina' ? FRIEND_MINA_TEEN_CASUAL_SPRITES_FACE_RIGHT.listening : undefined, rightSrc: teen };
  }
  if (nodeId === 'childhood-classroom' || nodeId === 'childhood-classroom-correct') {
    const placing = nodeId === 'childhood-classroom' && lineIndex === Number(parkIntro);
    const girl = appearanceId === 'childF01' || appearanceId === 'childF02';
    return {
      scene: placing ? 'placing' : 'teacher',
      leftSrc: placing ? undefined : TEACHER_RIVERA_SPRITES_FACE_RIGHT.explaining,
      rightSrc: placing && girl ? OPEN_NOTEBOOK_SPRITES[appearanceId] : child.listening,
    };
  }
  if (isChildhoodParkNode(nodeId)) {
    const beat = parkBeat(nodeId, lineIndex);
    if (beat === 'flatten') {
      return { scene: 'park-repair', leftSrc: FRIEND_MINA_SPRITES_FACE_RIGHT['supportive-listening'], rightSrc: PARK_KNEELING[appearanceId] };
    }
    return {
      scene: 'park',
      leftSrc: beat === 'offer' ? PARK_ART + 'mina-offering.webp' : FRIEND_MINA_SPRITES_FACE_RIGHT[lineIndex % 2 === 0 ? 'friendly-speaking' : 'supportive-listening'],
      rightSrc: child[beat && ['take','throw','chalk','retrieve'].includes(beat) ? 'happy-speaking' : 'listening'],
    };
  }
  if (isChildhoodClassroomNode(nodeId)) {
    const mina = nodeId === 'childhood-classroom-mina-finished' || lineIndex > 0 ? 'supportive-listening' : 'friendly-speaking';
    const thumbsUp = nodeId === 'childhood-classroom-mina-solo' && lineIndex === 1;
    return { scene: 'classroom', leftSrc: thumbsUp ? '/assets/story/afterword/mina-thumbs-up.webp' : FRIEND_MINA_SPRITES_FACE_RIGHT[mina], rightSrc: child.listening };
  }
  if (nodeId === 'childhood-home-studied') {
    return {
      scene: 'notebook',
      leftSrc: STORY_POSES + (lineIndex > 0 ? 'mom-notebook-reaching.webp' : 'mom-smiling.webp'),
      rightSrc: lineIndex === 0 ? child.listening : OPEN_NOTEBOOK_SPRITES[appearanceId],
    };
  }
  if (isChildhoodBedroomNode(nodeId)) {
    return { scene: 'home', leftSrc: lineIndex === 2 ? STORY_POSES + 'mom-smiling.webp' : MOTHER_SPRITES_FACE_RIGHT.speaking, rightSrc: child.listening };
  }
  return { scene: 'home', leftSrc: MOTHER_SPRITES_FACE_RIGHT.speaking, rightSrc: child.listening };
}

export function preloadStoryVisual(nodeId: string, appearanceId: AppearanceId): Promise<void> {
  const visual = getStoryVisual(nodeId, appearanceId);
  const classroomArt = nodeId === 'childhood-classroom'
    ? [CONTINUITY_ART + 'rivera-crouching.webp', CHILD_SPRITES_FACE_LEFT[appearanceId].listening, OPEN_NOTEBOOK_SPRITES[appearanceId]] : [];
  const bedroomArt = isChildhoodBedroomNode(nodeId) ? [
    STORY_POSES + 'mom-smiling.webp',
    STORY_POSES + 'mom-notebook-reaching.webp',
    MOTHER_SPRITES_FACE_RIGHT.speaking,
  ] : [];
  return Promise.all([visual.leftSrc, visual.rightSrc, ...classroomArt, ...bedroomArt].filter((src): src is string => Boolean(src)).map((src) => { const image = new Image(); image.src = src; return image.decode().catch(() => undefined); })).then(() => undefined);
}

function ActorSlot({ src, side, placement, mirror, parkGrip }: { src: string; side: 'left'|'right'; placement: ActorPlacement; mirror?: boolean; parkGrip?: AppearanceId }) {
  const [displaySrc, setDisplaySrc] = useState(src);
  const [incomingSrc, setIncomingSrc] = useState<string | null>(null);
  const [crossfading, setCrossfading] = useState(false);
  useEffect(() => {
    setIncomingSrc(null);
    setCrossfading(false);
    if (src === displaySrc) return;
    let cancelled = false, frame = 0, timer = 0;
    const image = new Image(); image.src = src;
    void image.decode().catch(() => undefined).then(() => {
      if (cancelled) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setDisplaySrc(src); return; }
      setIncomingSrc(src);
      frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => {
        if (cancelled) return;
        setCrossfading(true);
        timer = window.setTimeout(() => { setDisplaySrc(src); setIncomingSrc(null); setCrossfading(false); }, 200);
      }); });
    });
    return () => { cancelled = true; cancelAnimationFrame(frame); clearTimeout(timer); };
  }, [src, displaySrc]);
  const style = { '--actor-x': `${placement.x}%`, '--actor-foot-y': `${placement.footY}%`, '--actor-height': `${placement.visualHeight}%`, '--actor-trim-y': `${placement.trimY ?? 0}%` } as React.CSSProperties;
  return <div className={`stage-slot stage-slot--${side}`} style={style} aria-hidden="true">
    <div className={`stage-sprite-layer ${incomingSrc ? 'stage-sprite-layer--outgoing' : 'stage-sprite-layer--settled'}${crossfading ? ' stage-sprite-layer--hidden' : ''}`}><img src={displaySrc} data-park-grip={parkGrip && displaySrc === src ? parkGrip : undefined} alt="" className={mirror ? "stage-sprite campus-cast-mirror" : "stage-sprite"} draggable={false}/></div>
    {incomingSrc && <div className={`stage-sprite-layer stage-sprite-layer--incoming${crossfading ? ' stage-sprite-layer--visible' : ''}`}><img src={incomingSrc} data-park-grip={parkGrip && incomingSrc === src ? parkGrip : undefined} alt="" className={mirror ? "stage-sprite campus-cast-mirror" : "stage-sprite"} draggable={false}/></div>}
  </div>;
}

function ClassroomGirl({ appearance, placement, placing }: {
  appearance: 'childF01' | 'childF02'; placement: ActorPlacement; placing: boolean;
}) {
  const clipId = useId();
  const style = { '--actor-x': `${placement.x}%`, '--actor-foot-y': `${placement.footY}%`,
    '--actor-height': `${placement.visualHeight}%`, '--actor-trim-y': `${placement.trimY ?? 0}%` } as React.CSSProperties;
  return <div className="stage-slot stage-slot--right classroom-girl" data-looking-down={placing} style={style} aria-hidden="true">
    <div className="stage-sprite-layer">
      <svg className="stage-sprite" viewBox="0 0 768 1152" preserveAspectRatio="xMidYMax meet">
        <defs>
          <clipPath id={clipId}><path d="M0 0H768V551H0Z"/></clipPath>
          <clipPath id={`${clipId}-legs`}><path d="M0 550H768V1152H0Z"/></clipPath>
        </defs>
        <image href={CHILD_SPRITES_FACE_LEFT[appearance].listening} width="768" height="1152"
          clipPath={placing ? `url(#${clipId}-legs)` : undefined}/>
        {placing && <g clipPath={`url(#${clipId})`}>
          <image href={OPEN_NOTEBOOK_SPRITES[appearance]} x={appearance === 'childF01' ? 151 : 126} y="13" width="753" height="1130"/>
        </g>}
      </svg>
    </div>
  </div>;
}

/** Keep the original smiling sprite's legs and shoes in a single fixed canvas.
 * Each upper body is separately authored, with its hip aligned to the same base.
 * No skew, scale changes between beats, or separate full-body sprite swaps. */
function BedroomMother({ placement, pose, notebook }: {
  placement: ActorPlacement; pose: 'smile' | 'reach' | 'explain'; notebook: boolean;
}) {
  const id = useId();
  const style = { '--actor-x': `${placement.x}%`, '--actor-foot-y': `${placement.footY}%`,
    '--actor-height': `${placement.visualHeight}%`, '--actor-trim-y': '0%' } as React.CSSProperties;
  // The two original 768×1152 poses have matching scale but different transparent
  // margins. The explaining torso is ~75px further left at the hip.
  return <div className="stage-slot stage-slot--left bedroom-mom" data-pose={pose} style={style} aria-hidden="true">
    <div className="stage-sprite-layer">
      <svg className="stage-sprite bedroom-mom__sprite" viewBox="0 0 768 1152" width="768" height="1152" preserveAspectRatio="xMidYMax meet">
        <defs>
          <clipPath id={`${id}-lower`}><path d="M0 600H768V1152H0Z"/></clipPath>
          <linearGradient id={`${id}-blend`} x1="0" x2="0" y1="0" y2="1" gradientUnits="objectBoundingBox">
            <stop offset="0" stopColor="white"/>
            <stop offset=".565" stopColor="white"/>
            <stop offset=".625" stopColor="black"/>
            <stop offset="1" stopColor="black"/>
          </linearGradient>
          <mask id={`${id}-upper`} x="0" y="0" width="768" height="1152" maskUnits="userSpaceOnUse">
            <rect width="768" height="1152" fill={`url(#${id}-blend)`}/>
          </mask>
        </defs>
        <g transform={notebook ? undefined : 'translate(-75 0)'}>
          <image className="bedroom-mom__fixed-legs" href={STORY_POSES + 'mom-smiling.webp'} width="768" height="1152" clipPath={`url(#${id}-lower)`}/>
          <image className="bedroom-mom__pose bedroom-mom__pose--smile" href={STORY_POSES + 'mom-smiling.webp'} width="768" height="1152"/>
          <g mask={`url(#${id}-upper)`}>
            <image className="bedroom-mom__pose bedroom-mom__pose--reach" href={STORY_POSES + 'mom-notebook-reaching.webp'} x="44" width="768" height="1152"/>
            <image className="bedroom-mom__pose bedroom-mom__pose--explain" href={MOTHER_SPRITES_FACE_RIGHT.speaking} x="75" width="768" height="1152"/>
          </g>
        </g>
      </svg>
    </div>
  </div>;
}

export function StoryStage({ nodeId, lineIndex, appearanceId, stageLabel, parkIntro }: { nodeId: string; lineIndex: number; appearanceId: AppearanceId; stageLabel: string; parkIntro?: boolean }) {
  const visual = getStoryVisual(nodeId, appearanceId, lineIndex, parkIntro);
  const beat = parkBeat(nodeId,lineIndex);
  const parkGrip = beat && ['take','throw','chalk','retrieve'].includes(beat) ? appearanceId : undefined;
  const placement = STAGE_COORDINATES[visual.scene];
  const notebookMom = visual.scene === 'notebook';
  const usesChildFloorTrim = ['cafe', 'teacher', 'placing', 'classroom', 'park'].includes(visual.scene);
  const rightPlacement = usesChildFloorTrim ? { ...placement.right, trimY: CAFE_PLAYER_TRIM[appearanceId] ?? 0 } : placement.right;
  return <div className={`character-stage ${placement.className}`} role="img" aria-label={stageLabel}>
    {isChildhoodBedroomNode(nodeId) && visual.leftSrc
      ? <BedroomMother placement={placement.left} notebook={notebookMom}
        pose={notebookMom ? (lineIndex > 0 ? 'reach' : 'smile') : (lineIndex === 2 ? 'smile' : 'explain')}/>
      : visual.leftSrc && <ActorSlot key={placement.className} src={visual.leftSrc} side="left" placement={placement.left}/>}
    {(visual.scene === 'placing' || visual.scene === 'teacher') && (appearanceId === 'childF01' || appearanceId === 'childF02')
      ? <ClassroomGirl appearance={appearanceId} placement={rightPlacement} placing={visual.scene === 'placing'}/>
      : <ActorSlot src={visual.rightSrc} side="right" placement={rightPlacement} mirror={visual.mirrorRight} parkGrip={parkGrip}/>}
  </div>;
}

export default StoryStage;
