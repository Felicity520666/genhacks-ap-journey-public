export type MusicCue =
  | 'main-menu' | 'childhood-home' | 'neighbourhood-park' | 'study-focus'
  | 'exam-preparation' | 'entrance-exam' | 'school-choice' | 'friendship'
  | 'boutique-customization' | 'prom-evening' | 'results-hopeful' | 'reflective-ending' | 'pixel-arcade';

export type SfxCue =
  | 'ui-activate' | 'dialogue-advance' | 'choice-select' | 'correct-answer'
  | 'incorrect-answer' | 'reward-knowledge' | 'school-offer' | 'cancel-back' | 'exam-warning'
  | 'pixel-coin' | 'afterword-call';

export interface AudioAsset { src: string; gain: number }

export const MUSIC_ASSETS: Record<MusicCue, AudioAsset> = {
  'main-menu': { src: '/assets/audio/bgm/bgm_main_menu_v001.mp3', gain: 1 },
  'childhood-home': { src: '/assets/audio/bgm/bgm_childhood_home_v001.mp3', gain: 1 },
  'neighbourhood-park': { src: '/assets/audio/bgm/bgm_neighbourhood_park_v001.mp3', gain: 1 },
  'study-focus': { src: '/assets/audio/bgm/bgm_study_focus_v001.mp3', gain: 1 },
  'exam-preparation': { src: '/assets/audio/bgm/bgm_exam_preparation_v001.mp3', gain: 1 },
  'entrance-exam': { src: '/assets/audio/bgm/bgm_entrance_exam_v001.mp3', gain: 1 },
  'school-choice': { src: '/assets/audio/bgm/bgm_school_choice_v001.mp3', gain: .95 },
  friendship: { src: '/assets/audio/bgm/bgm_friendship_v001.mp3', gain: .9 },
  'boutique-customization': { src: '/assets/audio/bgm/bgm_boutique_customization_v001.mp3', gain: .82 },
  'prom-evening': { src: '/assets/audio/bgm/bgm_prom_evening_v001.mp3', gain: .95 },
  'results-hopeful': { src: '/assets/audio/bgm/bgm_results_hopeful_v001.mp3', gain: .95 },
  'reflective-ending': { src: '/assets/audio/bgm/bgm_reflective_ending_v001.mp3', gain: 1 },
  'pixel-arcade': { src: '/assets/audio/bgm/bgm_study_focus_v001.mp3', gain: .8 },
};

export const SFX_ASSETS: Record<SfxCue, AudioAsset> = {
  'ui-activate': { src: '/assets/audio/sfx/sfx_ui_activate_v001.wav', gain: .5 },
  'dialogue-advance': { src: '/assets/audio/sfx/sfx_dialogue_advance_v001.wav', gain: .38 },
  'choice-select': { src: '/assets/audio/sfx/sfx_choice_select_v001.wav', gain: .45 },
  'correct-answer': { src: '/assets/audio/sfx/sfx_correct_answer_v001.wav', gain: .55 },
  'incorrect-answer': { src: '/assets/audio/sfx/sfx_incorrect_answer_v001.wav', gain: .45 },
  'reward-knowledge': { src: '/assets/audio/sfx/sfx_reward_knowledge_v001.wav', gain: .5 },
  'school-offer': { src: '/assets/audio/sfx/sfx_school_offer_v001.wav', gain: .48 },
  'cancel-back': { src: '/assets/audio/sfx/sfx_cancel_back_v001.wav', gain: .35 },
  'exam-warning': { src: '/assets/audio/sfx/sfx_exam_warning_v001.wav', gain: .35 },
  'pixel-coin': { src: '/assets/audio/sfx/sfx_reward_knowledge_v001.wav', gain: .75 },
  'afterword-call': { src: '/assets/audio/sfx/sfx_dialogue_advance_v001.wav', gain: .36 },
};
