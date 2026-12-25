// ─── Sprite map — v002 + v003 generated character art ────────────────────────
// Source of truth: manifest-v002.json and manifest-v003.json
// NEVER use CSS scaleX(-1). Direction is encoded in the filename.
// left-stage slots → face-right sprite; right-stage slots → face-left sprite.

import type { AppearanceId, SchoolId } from '../types/save';

export const UI_V0061_ASSETS = {
  titleOrnament: '/assets/ui/ui_main_menu_title_ornament_v001.png',
  menuNewGame: '/assets/ui/ui_menu_new_game_v001.png',
  menuContinue: '/assets/ui/ui_menu_continue_v001.png',
  menuSettings: '/assets/ui/icon_settings_v002.webp',
  menuRules: '/assets/ui/ui_menu_rules_v001.png',
  menuStudy: '/assets/ui/ui_menu_ap_study_v001.png',
  statKnowledge: '/assets/ui/ui_stat_knowledge_v001.png',
  statEnergy: '/assets/ui/ui_stat_energy_v001.png',
  statConfidence: '/assets/ui/ui_stat_confidence_v001.png',
  statFriendship: '/assets/ui/ui_stat_friendship_v001.png',
  dialogueNext: '/assets/ui/ui_dialogue_next_v001.png',
} as const;

// ─── Character IDs ────────────────────────────────────────────────────────────
export type ChildCharId  = 'childF01' | 'childF02' | 'childM01' | 'childM02';
export type NpcCharId    = 'mother01' | 'teacherRivera01' | 'friendMina01' | 'theoLaurent01' | 'hanaMori01' | 'junPark01' | 'leila01';
export type CharacterId  = ChildCharId | NpcCharId;

// ─── Expressions ──────────────────────────────────────────────────────────────
export type MotherExpression   = 'speaking' | 'concerned' | 'encouraging' | 'listening';
export type TeacherExpression  = 'explaining' | 'listening';
export type ChildFaceLeftExpr  = 'listening' | 'confused' | 'happy-speaking';
export type ChildFaceRightExpr = 'determined';
export type ChildExpression    = ChildFaceLeftExpr | ChildFaceRightExpr;
export type Expression = MotherExpression | TeacherExpression | ChildExpression;
export type MinaExpression = 'friendly-speaking' | 'supportive-listening';
export type MinaTeenExpression = 'listening' | 'explaining' | 'determined';
export type TheoExpression = 'greeting' | 'camera' | 'celebrate';
export type HanaExpression = 'explaining' | 'celebrate' | 'offer-pencil';
export type JunExpression = 'compare-notes' | 'calculator-explain' | 'high-five';
export type LeilaExpression = 'listening' | 'explaining' | 'thinking';

// ─── Stage sizing (design stage 900 px tall) ──────────────────────────────────
export const MOTHER_HEIGHT_PCT  = 86;
export const CHILD_HEIGHT_PCT   = 78;
export const TEACHER_HEIGHT_PCT = 88;

// ─── v002 Mother + child sprites ─────────────────────────────────────────────
export const MOTHER_SPRITES_FACE_RIGHT = {
  speaking:    '/assets/characters/npc/char_mother_01_face-right_speaking_v002.webp',
  concerned:   '/assets/characters/npc/char_mother_01_face-right_concerned_v002.webp',
  encouraging: '/assets/characters/npc/char_mother_01_face-right_encouraging_v002.webp',
} as const satisfies Record<string, string>;

// v003 mother face-left (for right-slot use — currently unused in scenes but registered)
export const MOTHER_SPRITES_FACE_LEFT = {
  listening: '/assets/characters/npc/char_mother_01_face-left_listening_v003.webp',
} as const satisfies Record<string, string>;

// ─── Teacher Rivera sprites (v003) ───────────────────────────────────────────
export const TEACHER_RIVERA_SPRITES_FACE_RIGHT: Record<TeacherExpression, string> = {
  explaining: '/assets/characters/npc/char_teacher_rivera_01_face-right_explaining_v003.webp',
  listening:  '/assets/characters/npc/char_teacher_rivera_01_face-right_listening_v003.webp',
};

// ─── Child sprites — keyed by AppearanceId ────────────────────────────────────
// face-left entries are used in the right stage slot.
// face-right entries are used when the child is in the left slot (future scenes).

export const CHILD_SPRITES_FACE_LEFT: Record<AppearanceId, Record<ChildFaceLeftExpr, string>> = {
  childF01: {
    listening:       '/assets/characters/child/f01/char_child_f01_face-left_listening_v002.webp',
    confused:        '/assets/characters/child/f01/char_child_f01_face-left_confused_v002.webp',
    'happy-speaking':'/assets/characters/child/f01/char_child_f01_face-left_happy-speaking_v002.webp',
  },
  childF02: {
    listening:       '/assets/characters/child/f02/char_child_f02_face-left_listening_v003.webp',
    confused:        '/assets/characters/child/f02/char_child_f02_face-left_confused_v004.webp',
    'happy-speaking':'/assets/characters/child/f02/char_child_f02_face-left_happy-speaking_v004.webp',
  },
  childM01: {
    listening:       '/assets/characters/child/m01/char_child_m01_face-left_listening_v002.webp',
    confused:        '/assets/characters/child/m01/char_child_m01_face-left_confused_v002.webp',
    'happy-speaking':'/assets/characters/child/m01/char_child_m01_face-left_happy-speaking_v002.webp',
  },
  childM02: {
    listening:       '/assets/characters/child/m02/char_child_m02_face-left_listening_v003.webp',
    confused:        '/assets/characters/child/m02/char_child_m02_face-left_confused_v004.webp',
    'happy-speaking':'/assets/characters/child/m02/char_child_m02_face-left_happy-speaking_v004.webp',
  },
};

export const FRIEND_MINA_SPRITES_FACE_RIGHT: Record<MinaExpression, string> = {
  'friendly-speaking': '/assets/characters/npc/char_friend_mina_01_face-right_friendly-speaking_v004.webp',
  'supportive-listening': '/assets/characters/npc/char_friend_mina_01_face-right_supportive-listening_v004.webp',
};

// Teen/casual variants for the existing friendMina01 identity.
export const FRIEND_MINA_TEEN_CASUAL_SPRITES_FACE_RIGHT: Record<MinaTeenExpression, string> = {
  listening: '/assets/characters/npc/char_npc_mina_teen_casual_face-right_listening_v001.webp',
  explaining: '/assets/characters/npc/char_npc_mina_teen_casual_face-right_explaining_v001.webp',
  determined: '/assets/characters/npc/char_npc_mina_teen_casual_face-right_determined_v001.webp',
};

// Prom-only formal portrait. School and café scenes continue to resolve through
// the uniform and casual maps above.
export const FRIEND_MINA_TEEN_PROM_FORMAL_FACE_RIGHT =
  '/assets/characters/npc/char_teen_mina_prom_face-right_listening_v001.webp';
export const FRIEND_MINA_TEEN_PROM_FORMAL_FACE_LEFT =
  '/assets/characters/npc/char_teen_mina_prom_face-left_listening_v001.webp';

export const FRIEND_MINA_SPRITES_BY_AGE = {
  child: FRIEND_MINA_SPRITES_FACE_RIGHT,
  teen: FRIEND_MINA_TEEN_CASUAL_SPRITES_FACE_RIGHT,
} as const;

// Teen/uniform/listening variants for friendMina01, selected only by stable SchoolId.
export const FRIEND_MINA_TEEN_UNIFORM_LISTENING_SPRITES_FACE_RIGHT: Record<SchoolId, string> = {
  qinghe: '/assets/characters/npc/char_npc_mina_teen_uniform_qinghe_face-right_listening_v001.webp',
  maplewood: '/assets/characters/npc/char_npc_mina_teen_uniform_maplewood_face-right_listening_v001.webp',
  dawnbridge: '/assets/characters/npc/char_npc_mina_teen_uniform_dawnbridge_face-right_listening_v001.webp',
  asterwave: '/assets/characters/npc/char_npc_mina_teen_uniform_asterwave_face-right_listening_v001.webp',
  meridian: '/assets/characters/npc/char_npc_mina_teen_uniform_meridian_face-right_listening_v001.webp',
};

export const FRIEND_MINA_TEEN_SPRITES_BY_OUTFIT = {
  casual: FRIEND_MINA_TEEN_CASUAL_SPRITES_FACE_RIGHT,
  uniform: FRIEND_MINA_TEEN_UNIFORM_LISTENING_SPRITES_FACE_RIGHT,
} as const;

// Theo Laurent runtime sprites — registered for future scenes, not story-wired.
export const THEO_LAURENT_SPRITES_FACE_LEFT: Record<TheoExpression, string> = {
  greeting: '/assets/characters/npc/char_npc_theo_laurent_casual_face-left_greeting_v001.webp',
  camera: '/assets/characters/npc/char_npc_theo_laurent_casual_face-left_camera_v001.webp',
  celebrate: '/assets/characters/npc/char_npc_theo_laurent_casual_face-left_celebrate_v001.webp',
};

// Hana Mori runtime sprites — registered for future scenes, not story-wired.
export const HANA_MORI_SPRITES_FACE_RIGHT: Record<HanaExpression, string> = {
  explaining: '/assets/characters/npc/char_npc_hana_mori_casual_face-right_explaining_v001.webp',
  celebrate: '/assets/characters/npc/char_npc_hana_mori_casual_face-right_celebrate_v001.webp',
  'offer-pencil': '/assets/characters/npc/char_npc_hana_mori_casual_face-right_offer-pencil_v001.webp',
};

// Jun Park runtime sprites — registered for future scenes, not story-wired.
export const JUN_PARK_SPRITES_FACE_LEFT: Record<JunExpression, string> = {
  'compare-notes': '/assets/characters/npc/char_npc_jun_park_casual_face-left_compare-notes_v001.webp',
  'calculator-explain': '/assets/characters/npc/char_npc_jun_park_casual_face-left_calculator-explain_v001.webp',
  'high-five': '/assets/characters/npc/char_npc_jun_park_casual_face-left_high-five_v001.webp',
};

// Leila runtime sprites — registered for future scenes, not story-wired.
export const LEILA_SPRITES_FACE_RIGHT: Record<LeilaExpression, string> = {
  listening: '/assets/characters/npc/char_npc_leila_casual_face-right_listening_v001.webp',
  explaining: '/assets/characters/npc/char_npc_leila_casual_face-right_explaining_v001.webp',
  thinking: '/assets/characters/npc/char_npc_leila_casual_face-right_thinking_v001.webp',
};

export const CHILD_SPRITES_FACE_RIGHT: Record<AppearanceId, Record<ChildFaceRightExpr, string>> = {
  childF01: {
    determined: '/assets/characters/child/f01/char_child_f01_face-right_determined_v003.webp',
  },
  childF02: {
    // F02 face-right not in v003 pack yet; fall back to F01 face-right
    determined: '/assets/characters/child/f01/char_child_f01_face-right_determined_v003.webp',
  },
  childM01: {
    determined: '/assets/characters/child/m01/char_child_m01_face-right_determined_v003.webp',
  },
  childM02: {
    // M02 face-right not in v003 pack yet; fall back to M01 face-right
    determined: '/assets/characters/child/m01/char_child_m01_face-right_determined_v003.webp',
  },
};

// ─── Preview images for character creation cards ──────────────────────────────
// Use the face-left listening sprite as the preview (best forward-facing pose).
export const CHILD_PREVIEW: Record<AppearanceId, string> = {
  childF01: '/assets/characters/child/f01/char_child_f01_front-peace-selection_v005.webp',
  childF02: '/assets/characters/child/f02/char_child_f02_front-jump-selection_v005.webp',
  childM01: '/assets/characters/child/m01/char_child_m01_front-confident-selection_v005.webp',
  childM02: '/assets/characters/child/m02/char_child_m02_front-hands-on-hips-selection_v005.webp',
};

export const TEEN_SPRITES_FACE_LEFT: Record<AppearanceId, string> = {
  childF01: '/assets/characters/teen/char_teen_f01_casual_face-left_listening_v001.webp',
  childF02: '/assets/characters/teen/char_teen_f02_casual_face-left_listening_v001.webp',
  childM01: '/assets/characters/teen/char_teen_m01_casual_face-left_listening_v001.webp',
  childM02: '/assets/characters/teen/char_teen_m02_casual_face-left_listening_v001.webp',
};

const uniformPath=(identity:string,school:SchoolId)=>`/assets/characters/teen/uniform/char_teen_${identity}_uniform_${school}_face-left_listening_v001.webp`;
export const TEEN_UNIFORM_SPRITES: Record<AppearanceId,Record<SchoolId,string>> = {
  childF01:{qinghe:uniformPath('f01','qinghe'),maplewood:uniformPath('f01','maplewood'),dawnbridge:uniformPath('f01','dawnbridge'),asterwave:uniformPath('f01','asterwave'),meridian:uniformPath('f01','meridian')},
  childF02:{qinghe:uniformPath('f02','qinghe'),maplewood:uniformPath('f02','maplewood'),dawnbridge:uniformPath('f02','dawnbridge'),asterwave:uniformPath('f02','asterwave'),meridian:uniformPath('f02','meridian')},
  childM01:{qinghe:uniformPath('m01','qinghe'),maplewood:uniformPath('m01','maplewood'),dawnbridge:uniformPath('m01','dawnbridge'),asterwave:uniformPath('m01','asterwave'),meridian:uniformPath('m01','meridian')},
  childM02:{qinghe:uniformPath('m02','qinghe'),maplewood:uniformPath('m02','maplewood'),dawnbridge:uniformPath('m02','dawnbridge'),asterwave:uniformPath('m02','asterwave'),meridian:uniformPath('m02','meridian')},
};
export const resolveTeenUniform=(appearanceId:AppearanceId,schoolId:SchoolId)=>TEEN_UNIFORM_SPRITES[appearanceId][schoolId];

// Registered for future prom/wardrobe use only; not granted, equipped, or displayed.
export const TEEN_PROM_MODERN_SPRITES: Record<AppearanceId, string> = {
  childF01: '/assets/characters/teen/prom/char_teen_f01_prom_modern_face-right_listening_v001.webp',
  childF02: '/assets/characters/teen/prom/char_teen_f02_prom_modern_face-right_listening_v001.webp',
  childM01: '/assets/characters/teen/prom/char_teen_m01_prom_modern_face-right_listening_v001.webp',
  childM02: '/assets/characters/teen/prom/char_teen_m02_prom_modern_face-left_listening_v001.webp',
};

// Separate classic style family for future prom/wardrobe use only.
export const TEEN_PROM_CLASSIC_SPRITES: Record<AppearanceId, string> = {
  childF01: '/assets/characters/teen/prom/char_teen_f01_prom_classic_face-right_listening_v001.webp',
  childF02: '/assets/characters/teen/prom/char_teen_f02_prom_classic_face-right_listening_v001.webp',
  childM01: '/assets/characters/teen/prom/char_teen_m01_prom_classic_face-right_listening_v001.webp',
  childM02: '/assets/characters/teen/prom/char_teen_m02_prom_classic_face-left_listening_v001.webp',
};

export const selectionSprites = {
  childF01: '/assets/characters/child/f01/char_child_f01_front-peace-selection_v005.webp',
  childF02: '/assets/characters/child/f02/char_child_f02_front-jump-selection_v005.webp',
  childM01: '/assets/characters/child/m01/char_child_m01_front-confident-selection_v005.webp',
  childM02: '/assets/characters/child/m02/char_child_m02_front-hands-on-hips-selection_v005.webp',
} as const;

// ─── Appearance options by gender ────────────────────────────────────────────
export const APPEARANCE_OPTIONS = {
  girl: ['childF01', 'childF02'] as const,
  boy:  ['childM01', 'childM02'] as const,
} as const;

// ─── SPRITES convenience object (kept for backwards compat) ──────────────────
export const SPRITES = {
  mother01: MOTHER_SPRITES_FACE_RIGHT,
  theoLaurent01: THEO_LAURENT_SPRITES_FACE_LEFT,
  hanaMori01: HANA_MORI_SPRITES_FACE_RIGHT,
  junPark01: JUN_PARK_SPRITES_FACE_LEFT,
  leila01: LEILA_SPRITES_FACE_RIGHT,
  childF01: CHILD_SPRITES_FACE_LEFT.childF01,
  childM01: CHILD_SPRITES_FACE_LEFT.childM01,
} as const;

// ─── UI panel assets ──────────────────────────────────────────────────────────
export const UI_ASSETS = {
  dialoguePanel: { src: '/assets/ui/dialogue_panel_v002.webp', w: 1600, h: 320 },
  nameplate:     { src: '/assets/ui/nameplate_v002.webp',      w: 512,  h: 128 },
  choiceButton:  { src: '/assets/ui/choice_button_v002.webp',  w: 960,  h: 112 },
} as const;

// ─── Navigation icons ─────────────────────────────────────────────────────────
export const NAV_ICONS = {
  home:     '/assets/icons/icon_home_v002.webp',
  story:    '/assets/icons/icon_story_v002.webp',
  study:    '/assets/icons/icon_study_v002.webp',
  review:   '/assets/icons/icon_review_v002.webp',
  backpack: '/assets/icons/icon_backpack_v002.webp',
  wardrobe: '/assets/icons/icon_wardrobe_v002.webp',
  schools:  '/assets/icons/icon_schools_v002.webp',
  settings: '/assets/icons/icon_settings_v002.webp',
  language: '/assets/icons/icon_language_v002.webp',
  save:     '/assets/icons/icon_save_v002.webp',
} as const;

// ─── School crests ────────────────────────────────────────────────────────────
export const SCHOOL_CRESTS: Record<string, string> = {
  qinghe:    '/assets/schools/crest_sunmeadow_v002.webp',
  maplewood: '/assets/schools/crest_redbridge_v002.webp',
  dawnbridge:'/assets/schools/crest_greenfield_v002.webp',
  asterwave: '/assets/schools/crest_asterwave_v002.webp',
  meridian:  '/assets/schools/crest_meridian_v002.webp',
};

// ─── Dialogue-state → sprite expression logic ─────────────────────────────────

export type SpeakerId = 'mom' | 'you' | 'teacher';

export interface HomeSpriteState {
  motherExpr: keyof typeof MOTHER_SPRITES_FACE_RIGHT;
  childExpr:  ChildFaceLeftExpr;
}

export interface ClassroomSpriteState {
  teacherExpr: TeacherExpression;
  childExpr:   ChildFaceLeftExpr;
}

/** Home scene: resolve expressions from speaker + context. */
export function resolveSpriteState(
  speaker: 'mom' | 'you',
  context: 'normal' | 'choice' | 'reward' | 'concerned' = 'normal'
): HomeSpriteState {
  if (speaker === 'mom') {
    if (context === 'concerned') {
      return { motherExpr: 'concerned', childExpr: 'confused' };
    }
    return { motherExpr: 'speaking', childExpr: 'listening' };
  }
  return { motherExpr: 'encouraging', childExpr: 'happy-speaking' };
}

/** Classroom scene: resolve teacher + child expressions. */
export function resolveClassroomSpriteState(
  speaker: 'teacher' | 'you',
): ClassroomSpriteState {
  if (speaker === 'teacher') {
    return { teacherExpr: 'explaining', childExpr: 'listening' };
  }
  // Player speaks / asks a question
  return { teacherExpr: 'listening', childExpr: 'confused' };
}
