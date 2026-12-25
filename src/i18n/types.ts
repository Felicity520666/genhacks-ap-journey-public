// ─── i18n types ──────────────────────────────────────────────────────────────

export type LocaleCode =
  | 'en'
  | 'zh-CN'
  | 'es'
  | 'pt-BR'
  | 'fr'
  | 'de'
  | 'hi'
  | 'ar'
  | 'ko'
  | 'zh-TW'
  | 'ja';

export interface LocaleMeta {
  code: LocaleCode;
  /** Display name in its own language */
  nativeName: string;
  /** BCP-47 HTML lang attribute value */
  htmlLang: string;
  /** Right-to-left layout */
  rtl: boolean;
}

export const LOCALE_META: LocaleMeta[] = [
  { code: 'en',    nativeName: 'English',   htmlLang: 'en',    rtl: false },
  { code: 'zh-CN', nativeName: '简体中文',  htmlLang: 'zh-Hans', rtl: false },
  { code: 'es',    nativeName: 'Español',   htmlLang: 'es',    rtl: false },
  { code: 'pt-BR', nativeName: 'Português', htmlLang: 'pt-BR', rtl: false },
  { code: 'fr',    nativeName: 'Français',  htmlLang: 'fr',    rtl: false },
  { code: 'de',    nativeName: 'Deutsch',   htmlLang: 'de',    rtl: false },
  { code: 'hi',    nativeName: 'हिन्दी',   htmlLang: 'hi',    rtl: false },
  { code: 'ar',    nativeName: 'العربية',   htmlLang: 'ar',    rtl: true  },
  { code: 'ko',    nativeName: '한국어',    htmlLang: 'ko',    rtl: false },
  { code: 'zh-TW', nativeName: '繁體中文',  htmlLang: 'zh-Hant', rtl: false },
  { code: 'ja',    nativeName: '日本語',    htmlLang: 'ja',    rtl: false },
];

// ─── Translation dictionary shape ────────────────────────────────────────────
// All player-facing strings live here. Keys are language-independent.
// Add new keys here and in the English locale first; other locales fall back.

export interface TranslationDict {
  // ── App-wide ──────────────────────────────────────────────────────────────
  appTitle: string;
  appSubtitle: string;
  appTagline: string;
  prototypeNote: string;

  // ── Main Menu ─────────────────────────────────────────────────────────────
  menuNewGame: string;
  menuContinue: string;
  menuSettings: string;
  menuResetSave: string;
  menuContinueDisabled: string;
  menuResetDisabled: string;
  menuResetConfirmText: string;
  menuResetConfirmYes: string;
  menuResetConfirmCancel: string;

  // ── Language selector ─────────────────────────────────────────────────────
  settingsLanguage: string;

  // ── Character Creation ────────────────────────────────────────────────────
  createTitle: string;
  createPageTitle: string;
  createSubtitle: string;
  createNameLabel: string;
  createNamePlaceholder: string;
  createNameRequired: string;
  createNameTooLong: string;
  createGenderLabel: string;
  createGenderGirl: string;
  createGenderBoy: string;
  createAppearanceLabel: string;
  createStyleA: string;
  createStyleB: string;
  createAgeNotice: string;
  createSchoolNotice: string;
  createStartButton: string;

  // ── Story ─────────────────────────────────────────────────────────────────
  storyPageTitle: string;
  storyAdvanceAriaLabel: string;
  storyChoiceAriaLabel: string;
  storyRewardAlready: string;
  storyReturnHome: string;
  storyErrorPrefix: string;
  storyErrorSuffix: string;
  storyBackHome: string;
  storySceneLabel_childhoodHome: string;
  storySceneLabel_childhoodStudied: string;
  storySceneLabel_childhoodPlayed: string;
  storySpeaker_mom: string;
  storySpeaker_you: string;
  storyLine_home_1: string;
  storyLine_home_2: string;
  storyLine_studied_1: string;
  storyLine_studied_2: string;
  storyLine_played_1: string;
  storyLine_played_2: string;
  storyChoice_study: string;
  storyChoice_play: string;
  storyReward_knowledge: string;
  storyReward_social: string;

  // ── Home ──────────────────────────────────────────────────────────────────
  homeStatsLabel: string;
  homeStatKnowledge: string;
  homeStatSocial: string;
  homeNavStory: string;
  homeNavStudy: string;
  homeNavReview: string;
  homeNavBackpack: string;
  homeNavWardrobe: string;
  homeNavSchools: string;
  homeComingSoon: string;
  homeNoSchool: string;
  homeNoSchoolDesc: string;
  homeMainMenu: string;
  homeSettingsLink: string;

  // ── Future Schools ────────────────────────────────────────────────────────
  schoolsPageTitle: string;
  schoolsHeading: string;
  schoolsIntro: string;
  schoolsEnrolled: string;
  schoolsLock: string;
  schoolsTierStandard: string;
  schoolsTierElite: string;
  schoolsTutorLabel: string;
  schoolsNote: string;
  schoolLockedAriaLabel: string;

  // ── School display names ──────────────────────────────────────────────────
  schoolName_qinghe: string;
  schoolName_maplewood: string;
  schoolName_dawnbridge: string;
  schoolName_asterwave: string;
  schoolName_meridian: string;

  // ── School uniform descriptions ───────────────────────────────────────────
  schoolUniform_qinghe: string;
  schoolUniform_maplewood: string;
  schoolUniform_dawnbridge: string;
  schoolUniform_asterwave: string;
  schoolUniform_meridian: string;

  // ── Tutor spirit names ────────────────────────────────────────────────────
  tutorName_sprig: string;
  tutorName_maple: string;
  tutorName_sol: string;
  tutorName_aster: string;
  tutorName_vector: string;

  // ── Settings ──────────────────────────────────────────────────────────────
  settingsHeading: string;
  settingsAudioSection: string;
  settingsMasterVolume: string;
  audioControls: string;
  audioMute: string;
  audioUnmute: string;
  settingsMusicEnabled: string;
  settingsMusicVolume: string;
  settingsSfxEnabled: string;
  settingsSfxVolume: string;
  settingsSaveSection: string;
  settingsExportLabel: string;
  settingsExportDesc: string;
  settingsExportBtn: string;
  settingsImportLabel: string;
  settingsImportDesc: string;
  settingsImportBtn: string;
  settingsImportSuccess: string;
  settingsImportChoose: string;
  settingsAboutSection: string;
  settingsAboutBuild: string;
  settingsAboutBuildVal: string;
  settingsAboutAI: string;
  settingsAboutAIVal: string;
  settingsAboutAP: string;
  settingsAboutAPVal: string;
  settingsAboutSave: string;
  settingsAboutSaveVal: string;
  settingsAboutSchema: string;

  // ── Layout nav ────────────────────────────────────────────────────────────
  navHome: string;
  navMenu: string;

  // ── Coming soon ───────────────────────────────────────────────────────────
  comingSoonSuffix: string;
  comingSoonDesc: string;

  // ── Age stages ───────────────────────────────────────────────────────────
  ageStage_child: string;
  ageStage_tween: string;
  ageStage_teen: string;
  ageStage_youngAdult: string;

  // ── v003: Appearance option labels (four player characters) ───────────────
  // Labels must not contain gender words; display name in locale only.
  appearanceLabel_childF01: string;
  appearanceLabel_childF02: string;
  appearanceLabel_childM01: string;
  appearanceLabel_childM02: string;

  // ── v003: Character names ─────────────────────────────────────────────────
  characterName_teacherRivera: string;

  // ── v003: Classroom scene ─────────────────────────────────────────────────
  storySceneLabel_childhoodClassroom: string;
  storySpeaker_teacherRivera: string;
  storyLine_classroom_1: string;
  storyLine_classroom_2: string;
  storyChoice_classmate: string;
  characterName_friendMina: string;
  storySceneLabel_childhoodMina: string;
  storySpeaker_friendMina: string;
  storyLine_mina_1: string;
  storyLine_mina_2: string;
  storyLine_mina_finished: string;
  storyChoice_mina_compare: string;
  storyChoice_mina_ask: string;
  storyChoice_mina_solo: string;
  storyReward_friendMina: string;
}
