// ─── Asset manifest ───────────────────────────────────────────────────────────
// All asset paths live here. During prototyping every value is null (placeholder).
// Replace null values with real paths as assets are added.

import type { SchoolId } from '../types/save';

export type BackgroundSceneKey =
  | 'childhood-home' | 'neighbourhood-park' | 'school-library-study'
  | 'entrance-exam-hall' | 'school-campus-courtyard' | 'ap-learning-center'
  | 'youth-boutique-salon' | 'school-prom-gym' | 'school-club-fair'
  | 'boarding-residence-common-room' | 'school-rooftop-garden' | 'after-school-cafe'
  | 'qinghe-calculus-classroom' | 'maplewood-calculus-classroom'
  | 'dawnbridge-calculus-classroom' | 'asterwave-calculus-classroom'
  | 'meridian-calculus-classroom';

export interface AssetManifest {
  characterSilhouettes: Record<string, string | null>;
  schoolBanners: Record<string, string | null>;
  tutorSpiritArt: Record<string, string | null>;
  backgroundScenes: Record<BackgroundSceneKey, string | null>;
  uiIcons: Record<string, string>;
  itemArt: Record<string, string>;
  studyUnitIcons: Record<StudyUnitIconKey, string>;
}

export type StudyUnitIconKey =
  | 'unit-1-limits-continuity'
  | 'unit-2-derivative-rules'
  | 'unit-3-composite-implicit-inverse'
  | 'unit-4-contextual-derivatives'
  | 'unit-5-analytical-derivatives'
  | 'unit-6-integration-accumulation'
  | 'unit-7-differential-equations'
  | 'unit-8-integration-applications';

export const ASSET_MANIFEST: AssetManifest = {
  characterSilhouettes: {
    'appearance-a-girl': null,
    'appearance-a-boy': null,
    'appearance-b-girl': null,
    'appearance-b-boy': null,
  },
  schoolBanners: {
    qinghe: null,
    maplewood: null,
    dawnbridge: null,
    asterwave: null,
    meridian: null,
  },
  tutorSpiritArt: {
    sprig: null,
    maple: null,
    sol: null,
    aster: null,
    vector: null,
  },
  backgroundScenes: {
    'childhood-home': '/assets/backgrounds/bg_childhood_living_room_v001.webp',
    'neighbourhood-park': '/assets/backgrounds/bg_childhood_neighbourhood_park_v001.webp',
    'school-library-study': '/assets/backgrounds/bg_school_library_study_v001.webp',
    'entrance-exam-hall': '/assets/backgrounds/bg_entrance_exam_hall_v001.webp',
    'school-campus-courtyard': '/assets/backgrounds/bg_school_campus_courtyard_v001.webp',
    'ap-learning-center': '/assets/backgrounds/bg_ap_learning_center_v001.webp',
    'youth-boutique-salon': '/assets/backgrounds/bg_youth_boutique_salon_v001.webp',
    'school-prom-gym': '/assets/backgrounds/bg_school_prom_gym_v001.webp',
    'school-club-fair': '/assets/backgrounds/bg_school_club_fair_v001.webp',
    'boarding-residence-common-room': '/assets/backgrounds/bg_boarding_residence_common_room_v001.webp',
    'school-rooftop-garden': '/assets/backgrounds/bg_school_rooftop_garden_v001.webp',
    'after-school-cafe': '/assets/backgrounds/bg_after_school_cafe_v001.webp',
    'qinghe-calculus-classroom': '/assets/backgrounds/bg_qinghe_calculus_classroom_v001.webp',
    'maplewood-calculus-classroom': '/assets/backgrounds/bg_maplewood_calculus_classroom_v001.webp',
    'dawnbridge-calculus-classroom': '/assets/backgrounds/bg_dawnbridge_calculus_classroom_v001.webp',
    'asterwave-calculus-classroom': '/assets/backgrounds/bg_asterwave_calculus_classroom_v001.webp',
    'meridian-calculus-classroom': '/assets/backgrounds/bg_meridian_calculus_classroom_v001.webp',
  },
  uiIcons: {
    wardrobe: '/assets/ui/ui_wardrobe_v001.png',
    'style-token': '/assets/ui/ui_style_token_v001.png',
    'school-choice': '/assets/ui/ui_school_choice_v001.png',
    'entrance-exam-pass': '/assets/ui/ui_entrance_exam_pass_v001.png',
    'prom-invitation': '/assets/ui/ui_prom_invitation_v001.png',
  },
  itemArt: {
    'study-notebook': '/assets/items/item_study_notebook_v001.png',
    'graphing-calculator': '/assets/items/item_graphing_calculator_v001.png',
    'friendship-bracelet': '/assets/items/item_friendship_bracelet_v001.png',
    'energy-snack': '/assets/items/item_energy_snack_v001.png',
    camera: '/assets/items/item_camera_v001.png',
    'lucky-pencil': '/assets/items/item_lucky_pencil_v001.png',
  },
  studyUnitIcons: {
    'unit-1-limits-continuity': '/assets/ui/study/ui_ap_unit_1_limits_continuity_v001.png',
    'unit-2-derivative-rules': '/assets/ui/study/ui_ap_unit_2_derivative_rules_v001.png',
    'unit-3-composite-implicit-inverse': '/assets/ui/study/ui_ap_unit_3_composite_implicit_inverse_v001.png',
    'unit-4-contextual-derivatives': '/assets/ui/study/ui_ap_unit_4_contextual_derivatives_v001.png',
    'unit-5-analytical-derivatives': '/assets/ui/study/ui_ap_unit_5_analytical_derivatives_v001.png',
    'unit-6-integration-accumulation': '/assets/ui/study/ui_ap_unit_6_integration_accumulation_v001.png',
    'unit-7-differential-equations': '/assets/ui/study/ui_ap_unit_7_differential_equations_v001.png',
    'unit-8-integration-applications': '/assets/ui/study/ui_ap_unit_8_integration_applications_v001.png',
  },
};

export const SCHOOL_CLASSROOM_BACKGROUND_KEYS = {
  qinghe: 'qinghe-calculus-classroom',
  maplewood: 'maplewood-calculus-classroom',
  dawnbridge: 'dawnbridge-calculus-classroom',
  asterwave: 'asterwave-calculus-classroom',
  meridian: 'meridian-calculus-classroom',
} as const satisfies Record<SchoolId, BackgroundSceneKey>;

/** Qinghe is the established always-valid fallback for incomplete legacy saves. */
export function resolveSchoolClassroomBackground(schoolId: string | null | undefined): string {
  const stableId: SchoolId = schoolId && schoolId in SCHOOL_CLASSROOM_BACKGROUND_KEYS ? schoolId as SchoolId : 'qinghe';
  return ASSET_MANIFEST.backgroundScenes[SCHOOL_CLASSROOM_BACKGROUND_KEYS[stableId]]!;
}
