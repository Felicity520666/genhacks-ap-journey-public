// ─── Save-game types ────────────────────────────────────────────────────────

import { EMPTY_STUDY_DESK, type StudyDeskProgress } from '../data/studyDesk/progress';
import { DEFAULT_FINAL_EXAM, type FinalExamProgress } from '../data/finalExam';
import type { CampusOutfit } from '../data/campusLook';
import type { DyeId, HairLook } from '../data/salonDye';

export type Gender = 'girl' | 'boy';
export type AgeStage = 'child' | 'tween' | 'teen' | 'young-adult';

// v003: expanded from 'appearance-a'|'appearance-b' to named character IDs.
// OLD values are handled by migrateAppearanceId() in saveGame.ts.
export type AppearanceId = 'childF01' | 'childF02' | 'childM01' | 'childM02';

export interface Character {
  displayName: string;
  gender: Gender;
  appearanceId: AppearanceId;
  ageStage: AgeStage;
  hairLook?: HairLook;
}

export interface Relationships {
  friendMina: number;
}

export interface RateDetectiveProgress {
  currentQuestionIndex: number;
  correctlyCompletedQuestionIds: string[];
  rewardedQuestionIds: string[];
  attemptCounts: Record<string, number>;
  moduleCompleted: boolean;
}

export interface LimitsLabProgress {
  currentQuestionIndex: number;
  correctlyCompletedQuestionIds: string[];
  rewardedQuestionIds: string[];
  attemptCounts: Record<string, number>;
  moduleCompleted: boolean;
}

export interface StudyProgress {
  rateDetective: RateDetectiveProgress;
  limitsLab: LimitsLabProgress;
  secondAttempt: import('../data/secondAttempt').SecondAttemptState;
  tankChallenge: import('../data/tankChallenge').TankChallengeState;
}

export type PreparationPath = 'library' | 'mina' | 'club-fair';
export type SchoolId = 'qinghe' | 'maplewood' | 'dawnbridge' | 'asterwave' | 'meridian';
export type OrientationActivity = 'ap-preview' | 'club-fair' | 'campus-help';
export type UniformFit = 'tailored' | 'relaxed';

export interface EntranceAssessmentProgress {
  currentQuestionIndex: number;
  answers: Record<string, string>;
  submittedQuestionIds: string[];
  correctCount: number;
  bestScore: number;
  usedHint: boolean;
  completed: boolean;
  attempt: number;
}

export interface EntranceSeasonProgress {
  started: boolean;
  childhoodCallback: 'study' | 'play' | null;
  phase: 'letter' | 'preparation' | 'open-day' | 'assessment' | 'results' | 'selection' | 'teaser';
  preparationPath: PreparationPath | null;
  libraryPreparation: boolean;
  minaPreparation: boolean;
  clubFairVisited: boolean;
  rewardedPreparationPaths: PreparationPath[];
  outlookChoice: 'thoughtful' | 'ambitious' | 'social' | null;
  assessment: EntranceAssessmentProgress;
  admissionOffers: SchoolId[];
  selectedSchool: SchoolId | null;
  chapterCompleted: boolean;
}

export interface OrientationProgress {
  started: boolean;
  phase: 'transition' | 'arrival' | 'briefing' | 'planner' | 'activity' | 'uniform' | 'reflection' | 'complete';
  selectedActivities: OrientationActivity[];
  rewardedActivities: OrientationActivity[];
  currentActivityIndex: number;
  activityDecisions: Partial<Record<OrientationActivity, string>>;
  uniformFit: UniformFit | null;
  completed: boolean;
}

export type FirstWeekChoice = 'study-circle' | 'chosen-activity' | 'restore';
export interface FirstTermProgress {
  started: boolean;
  phase: 'uniform' | 'morning' | 'limits-lab' | 'choice' | 'route' | 'reflection' | 'rehearsal' | 'complete';
  uniformIssued: boolean;
  firstWeekChoice: FirstWeekChoice | null;
  studyRoomRoute?: 'map' | 'desk';
  studyRoomFound?: boolean;
  rehearsal?: ClubRehearsalProgress;
  minaWorksheet?: {
    method: 'table' | 'graph';
    step: 'question' | 'hint' | 'solved' | 'complete' | 'finished';
    nextPractice?: 'holes' | 'sides';
  };
  routeStep: string | null;
  routeDecision: string | null;
  returnedActivity: OrientationActivity | null;
  rewardedChoiceIds: string[];
  completed: boolean;
}

export interface ClubRehearsalProgress {
  step: 'evidence' | 'retry' | 'decision' | 'speed' | 'payoff';
  firstView: 'table' | 'graph';
  view: 'table' | 'graph';
  pickedLimit?: 4 | 5;
  decision?: 'clean-run' | 'separate-runs';
  speedEstimate?: number;
}

export type DerivativePreparation = 'independent' | 'mina' | 'team';
export type LeagueTier = 'developing' | 'strong' | 'standout' | null;
export interface DerivativeTrainingProgress {
  currentQuestionIndex: number;
  correctlyCompletedQuestionIds: string[];
  rewardedQuestionIds: string[];
  attemptCounts: Record<string, number>;
  completed: boolean;
}
export interface DerivativeQualifierProgress {
  currentQuestionIndex: number;
  answers: Record<string, number>;
  submittedQuestionIds: string[];
  score: number;
  bestScore: number;
  completed: boolean;
  attempt: number;
}
export type RematchPrep = 'graph' | 'explain';
export type RematchMeeting = 'library' | 'visitor';
export interface DerivativeRematchProgress {
  phase: 'encounter' | 'practice' | 'rules' | 'round' | 'result' | 'reflection' | 'meeting' | 'complete';
  preparation: RematchPrep | null;
  currentTask: number;
  answers: Record<string, number>;
  submittedTaskIds: string[];
  score: number;
  scored: boolean;
  correctionSeen: boolean;
  meeting: RematchMeeting | null;
}
export interface DerivativeLeagueProgress {
  waterReview?: 'graph' | 'explain' | 'height-retry' | 'rate' | 'rate-retry' | 'done';
  started: boolean;
  phase: 'announcement' | 'opponent' | 'preparation' | 'preparation-scene' | 'cart-practice' | 'training' | 'qualifier' | 'results' | 'aftermath' | 'teaser';
  opponentSchoolId: SchoolId | null;
  preparationChoice: DerivativePreparation | null;
  preparationStep: string | null;
  preparationDecision: string | null;
  cartStep: string | null;
  cartAnswer: 6 | 8 | null;
  training: DerivativeTrainingProgress;
  qualifier: DerivativeQualifierProgress;
  rematch: DerivativeRematchProgress;
  performanceTier: LeagueTier;
  leaguePoints: number;
  awardedRewardIds: string[];
  completed: boolean;
}
export type ShowcaseRole = 'graph'|'explain';
export interface ShowcaseProgress {
  started: boolean;
  phase: 'setup'|'role-response'|'math'|'correction'|'rehearsal'|'complete';
  role: ShowcaseRole | null;
  mathAnswer: 2 | 6 | null;
  revisedDisplay: boolean;
  completed: boolean;
}
export type ShowcaseDayPhase = 'intro'|'callback'|'callback-response'|'challenge'|'correction'|'presentation'|'invitation'|'complete';
export type FirstWeekCallbackChoice = 'lead'|'visual'|'example'|'organize'|'calculate'|'explain';
export interface ShowcaseDayProgress {
  started: boolean;
  phase: ShowcaseDayPhase;
  answer: number | null;
  firstAttemptCorrect: boolean | null;
  corrected: boolean;
  rewardGranted: boolean;
  completed: boolean;
  callbackChoice: FirstWeekCallbackChoice | null;
}
export type PromOutfit = import('../data/formalOutfits').FormalOutfit;
export type PromBranch = 'display'|'note';
export interface PromProgress {
  invitationSeen: boolean;
  wardrobeUnlocked: boolean;
  selectedOutfit: PromOutfit | null;
  /** One complimentary classic OR modern claim; paid selections do not consume it. */
  freeOutfit?: import('../data/formalOutfits').FreePromOutfit | null;
  originalHairForProm?: boolean;
  phase: 'arrival'|'choice'|'display-write'|'display-response'|'note-write'|'note-response'|'ending';
  branch: PromBranch | null;
  attended: boolean;
  completed: boolean;
}

export interface GardenProgress {
  flower?: 'sunflower' | 'daisy' | 'tulip' | 'lavender';
  watered?: boolean;
  sound?: 'breeze' | 'quietSwing';
  volume?: number;
}

export interface SaveGame {
  studyDesk: StudyDeskProgress;
  artStudioProfile?: string;
  pixelArcadeLastRound?: string;
  campusWallet?: {
    coins: number;
    tutoringPaid?: import('../data/campusShop/catalog').TutorShiftId[];
  };
  offDutyLook?: { outfit?: CampusOutfit; hair?: 'default' | DyeId };
  campusExploration?: {
    visited: string[];
    rewarded: string[];
    reflection?: string;
    bestDrills?: Partial<Record<'skate' | 'target' | 'basketball' | 'volleyball' | 'sprint', number>>;
    gymBest?: Partial<Record<'basketball' | 'volleyball', number>>;
    drawing?: number[];
    garden?: GardenProgress;
    library?: { bookmarks: string[]; notes: Partial<Record<string, string>> };
    fieldPractice?: { activity: number; rewardedChapters: string[] };
    kitchen?: { recipe: 'lemon-dill-salmon'; side: 'rice' | 'vegetables' };
  };
  schemaVersion: number;
  character: Character | null;
  currentStoryNode: string;
  completedChoices: string[];   // IDs of story choices already rewarded
  knowledge: number;
  social: number;
  energy: number;
  confidence: number;
  inventory: string[];
  wardrobe: string[];
  schoolId: string | null;
  residenceType: string | null;
  relationships: Relationships;
  completedChallenges: string[];
  studyProgress: StudyProgress;
  entranceSeason: EntranceSeasonProgress;
  orientation: OrientationProgress;
  firstTerm: FirstTermProgress;
  derivativeLeague: DerivativeLeagueProgress;
  showcase: ShowcaseProgress;
  showcaseDay: ShowcaseDayProgress;
  prom: PromProgress;
  finalExam: FinalExamProgress;
  styleTokens: number;
}

// Bump to 2 so we can detect and migrate v1 saves that used 'appearance-a'|'appearance-b'
export const SCHEMA_VERSION = 20;

export const DEFAULT_ENTRANCE_ASSESSMENT: EntranceAssessmentProgress = {
  currentQuestionIndex: 0, answers: {}, submittedQuestionIds: [], correctCount: 0,
  bestScore: 0, usedHint: false, completed: false, attempt: 1,
};

export const DEFAULT_ENTRANCE_SEASON: EntranceSeasonProgress = {
  started: false, childhoodCallback: null, phase: 'letter', preparationPath: null,
  libraryPreparation: false, minaPreparation: false, clubFairVisited: false,
  rewardedPreparationPaths: [], outlookChoice: null,
  assessment: { ...DEFAULT_ENTRANCE_ASSESSMENT }, admissionOffers: [], selectedSchool: null,
  chapterCompleted: false,
};

export const DEFAULT_ORIENTATION: OrientationProgress = { started:false, phase:'transition', selectedActivities:[], rewardedActivities:[], currentActivityIndex:0, activityDecisions:{}, uniformFit:null, completed:false };
export const DEFAULT_FIRST_TERM: FirstTermProgress = { started:false, phase:'uniform', uniformIssued:false, firstWeekChoice:null, routeStep:null, routeDecision:null, returnedActivity:null, rewardedChoiceIds:[], completed:false };
export const DEFAULT_DERIVATIVE_TRAINING: DerivativeTrainingProgress = { currentQuestionIndex:0, correctlyCompletedQuestionIds:[], rewardedQuestionIds:[], attemptCounts:{}, completed:false };
export const DEFAULT_DERIVATIVE_QUALIFIER: DerivativeQualifierProgress = { currentQuestionIndex:0, answers:{}, submittedQuestionIds:[], score:0, bestScore:0, completed:false, attempt:1 };
export const DEFAULT_DERIVATIVE_REMATCH: DerivativeRematchProgress = { phase:'encounter', preparation:null, currentTask:0, answers:{}, submittedTaskIds:[], score:0, scored:false, correctionSeen:false, meeting:null };
export const DEFAULT_DERIVATIVE_LEAGUE: DerivativeLeagueProgress = { started:false, phase:'announcement', opponentSchoolId:null, preparationChoice:null, preparationStep:null, preparationDecision:null, cartStep:null, cartAnswer:null, training:{...DEFAULT_DERIVATIVE_TRAINING}, qualifier:{...DEFAULT_DERIVATIVE_QUALIFIER}, rematch:{...DEFAULT_DERIVATIVE_REMATCH}, performanceTier:null, leaguePoints:0, awardedRewardIds:[], completed:false };
export const DEFAULT_SHOWCASE: ShowcaseProgress = { started:false, phase:'setup', role:null, mathAnswer:null, revisedDisplay:false, completed:false };
export const DEFAULT_SHOWCASE_DAY: ShowcaseDayProgress = { started:false, phase:'intro', answer:null, firstAttemptCorrect:null, corrected:false, rewardGranted:false, completed:false, callbackChoice:null };
export const DEFAULT_PROM: PromProgress = { invitationSeen:false, wardrobeUnlocked:false, selectedOutfit:null, freeOutfit:null, originalHairForProm:false, phase:'arrival', branch:null, attended:false, completed:false };

export const DEFAULT_RATE_DETECTIVE_PROGRESS: RateDetectiveProgress = {
  currentQuestionIndex: 0,
  correctlyCompletedQuestionIds: [],
  rewardedQuestionIds: [],
  attemptCounts: {},
  moduleCompleted: false,
};
export const DEFAULT_LIMITS_LAB_PROGRESS: LimitsLabProgress = { currentQuestionIndex:0, correctlyCompletedQuestionIds:[], rewardedQuestionIds:[], attemptCounts:{}, moduleCompleted:false };

export const DEFAULT_SAVE: SaveGame = {
  studyDesk: EMPTY_STUDY_DESK,
  schemaVersion: SCHEMA_VERSION,
  character: null,
  currentStoryNode: 'childhood-home',
  completedChoices: [],
  knowledge: 0,
  social: 0,
  energy: 3,
  confidence: 0,
  inventory: [],
  wardrobe: [],
  schoolId: null,
  residenceType: null,
  relationships: { friendMina: 0 },
  completedChallenges: [],
  studyProgress: { rateDetective: { ...DEFAULT_RATE_DETECTIVE_PROGRESS }, limitsLab: { ...DEFAULT_LIMITS_LAB_PROGRESS }, secondAttempt: { version:1, lessonId:null, answers:[] }, tankChallenge: { version:1, phase:'first', first:null, transfer:null, explanationReviewed:false, rewarded:false } },
  entranceSeason: { ...DEFAULT_ENTRANCE_SEASON, assessment: { ...DEFAULT_ENTRANCE_ASSESSMENT } },
  orientation: { ...DEFAULT_ORIENTATION },
  firstTerm: { ...DEFAULT_FIRST_TERM },
  derivativeLeague: { ...DEFAULT_DERIVATIVE_LEAGUE, training:{...DEFAULT_DERIVATIVE_TRAINING}, qualifier:{...DEFAULT_DERIVATIVE_QUALIFIER} },
  showcase: { ...DEFAULT_SHOWCASE },
  showcaseDay: { ...DEFAULT_SHOWCASE_DAY },
  prom: { ...DEFAULT_PROM },
  finalExam: { ...DEFAULT_FINAL_EXAM },
  styleTokens: 0,
};
