import { isFormalOutfit } from '../data/formalOutfits';
import { normalizedProm } from '../data/promProgress';
// ─── Save-game utilities ──────────────────────────────────────────────────────
// All persistence is local (localStorage). The save object is versioned so
// future migrations can be added without breaking existing saves.

import { readStudyDesk } from '../data/studyDesk/progress';
import type { SaveGame, AppearanceId } from '../types/save';
import { DEFAULT_DERIVATIVE_LEAGUE, DEFAULT_DERIVATIVE_QUALIFIER, DEFAULT_DERIVATIVE_REMATCH, DEFAULT_DERIVATIVE_TRAINING, DEFAULT_ENTRANCE_ASSESSMENT, DEFAULT_ENTRANCE_SEASON, DEFAULT_FIRST_TERM, DEFAULT_LIMITS_LAB_PROGRESS, DEFAULT_ORIENTATION, DEFAULT_PROM, DEFAULT_RATE_DETECTIVE_PROGRESS, DEFAULT_SAVE, DEFAULT_SHOWCASE, DEFAULT_SHOWCASE_DAY, SCHEMA_VERSION } from '../types/save';
import { DEFAULT_SECOND_ATTEMPT, restoreSecondAttempt } from '../data/secondAttempt';
import { DEFAULT_TANK_CHALLENGE, restoreTankChallenge } from '../data/tankChallenge';
import { offersForScore } from '../data/entranceSeason';
import { restoreFinalExam } from '../data/finalExam';
import { savedHairLook } from '../data/salonDye';

const LEGACY_RATE_DETECTIVE_ID = 'rate-detective-v1';
const LEGACY_GRAPH_QUESTION_ID = 'rd-graph-average-rate';

const STORAGE_KEY = 'apjourney_save_v1';

// ─── Migration helpers ────────────────────────────────────────────────────────

/**
 * Migrate a raw parsed object from any older schema version to the current one.
 * Returns the migrated object (never null) and a flag indicating whether the
 * character-creation screen should be re-shown to pick a new appearance.
 */
function migrateRaw(
  parsed: Record<string, unknown>
): { save: SaveGame; needsAppearanceRepick: boolean } {
  let needsAppearanceRepick = false;

  // ── v1 → v2: 'appearance-a'|'appearance-b' → 'childF01'|'childM01'|etc. ──
  if ((parsed.schemaVersion as number) === 1) {
    const char = parsed.character as Record<string, unknown> | null | undefined;
    if (char) {
      const oldId = char.appearanceId as string | undefined;
      const gender = char.gender as string | undefined;

      let newId: AppearanceId | null = null;

      if (oldId === 'appearance-a' || oldId === 'appearance-b') {
        // Safe mapping: old system had one appearance per gender
        if (gender === 'girl') newId = 'childF01';
        else if (gender === 'boy') newId = 'childM01';
        else needsAppearanceRepick = true;
      } else if (
        oldId === 'childF01' || oldId === 'childF02' ||
        oldId === 'childM01' || oldId === 'childM02'
      ) {
        // Already a valid v2 ID (save was written mid-migration)
        newId = oldId as AppearanceId;
      } else {
        // Unknown or missing — send player back to pick
        needsAppearanceRepick = true;
      }

      if (newId) {
        char.appearanceId = newId;
      } else {
        // Clear character so CharacterCreation is shown fresh
        parsed.character = null;
      }
    }

    parsed.schemaVersion = 2;
    console.info('[APJourney] Migrated save v1 → v2');
  }

  if ((parsed.schemaVersion as number) === 2) {
    parsed.schemaVersion = 3;
    const relationships = parsed.relationships;
    parsed.relationships = relationships && typeof relationships === 'object'
      ? { ...(relationships as Record<string, unknown>), friendMina: (relationships as Record<string, unknown>).friendMina ?? 0 }
      : { friendMina: 0 };
    console.info('[APJourney] Migrated save v2 → v3');
  }

  // ── v3 → v4: persist one-time study challenge completion ────────────────
  if ((parsed.schemaVersion as number) === 3) {
    parsed.schemaVersion = 4;
    parsed.completedChallenges = Array.isArray(parsed.completedChallenges)
      ? parsed.completedChallenges
      : [];
    console.info('[APJourney] Migrated save v3 → v4');
  }

  // ── v4 → v5: replace the single completion flag with typed module progress.
  if ((parsed.schemaVersion as number) === 4) {
    const completedChallenges = Array.isArray(parsed.completedChallenges)
      ? parsed.completedChallenges as string[]
      : [];
    const hasLegacyCredit = completedChallenges.includes(LEGACY_RATE_DETECTIVE_ID);
    parsed.schemaVersion = 5;
    parsed.studyProgress = {
      rateDetective: {
        ...DEFAULT_RATE_DETECTIVE_PROGRESS,
        currentQuestionIndex: hasLegacyCredit ? 1 : 0,
        correctlyCompletedQuestionIds: hasLegacyCredit ? [LEGACY_GRAPH_QUESTION_ID] : [],
        rewardedQuestionIds: hasLegacyCredit ? [LEGACY_GRAPH_QUESTION_ID] : [],
      },
    };
    console.info('[APJourney] Migrated save v4 → v5');
  }

  // v5 → v6: persist the connected Entrance Season chapter and assessment.
  if ((parsed.schemaVersion as number) === 5) {
    parsed.schemaVersion = 6;
    parsed.entranceSeason = {
      ...DEFAULT_ENTRANCE_SEASON,
      assessment: { ...DEFAULT_ENTRANCE_ASSESSMENT },
    };
    console.info('[APJourney] Migrated save v5 → v6');
  }

  // v6 → v7: preparation stats and an idempotent chapter-completion marker.
  if ((parsed.schemaVersion as number) === 6) {
    parsed.schemaVersion = 7;
    parsed.energy = typeof parsed.energy === 'number' ? parsed.energy : 3;
    parsed.confidence = typeof parsed.confidence === 'number' ? parsed.confidence : 0;
    const entrance = parsed.entranceSeason as Record<string, unknown> | undefined;
    parsed.entranceSeason = { ...DEFAULT_ENTRANCE_SEASON, ...entrance, chapterCompleted: entrance?.chapterCompleted === true };
    console.info('[APJourney] Migrated save v6 → v7');
  }

  // v7 → v8: age-up/orientation state; stable appearance IDs are untouched.
  if ((parsed.schemaVersion as number) === 7) {
    parsed.schemaVersion = 8;
    parsed.orientation = { ...DEFAULT_ORIENTATION };
    console.info('[APJourney] Migrated save v7 → v8');
  }

  if ((parsed.schemaVersion as number) === 8) {
    parsed.schemaVersion = 9;
    const study = parsed.studyProgress as Record<string, unknown> | undefined;
    parsed.studyProgress = { ...study, limitsLab: { ...DEFAULT_LIMITS_LAB_PROGRESS } };
    parsed.firstTerm = { ...DEFAULT_FIRST_TERM };
    console.info('[APJourney] Migrated save v8 → v9');
  }

  if ((parsed.schemaVersion as number) === 9) {
    parsed.schemaVersion = 10;
    parsed.derivativeLeague = { ...DEFAULT_DERIVATIVE_LEAGUE, training:{...DEFAULT_DERIVATIVE_TRAINING}, qualifier:{...DEFAULT_DERIVATIVE_QUALIFIER} };
    parsed.styleTokens = 0;
    console.info('[APJourney] Migrated save v9 → v10');
  }

  if ((parsed.schemaVersion as number) === 10) {
    parsed.schemaVersion = 11;
    const study = parsed.studyProgress as Record<string, unknown> | undefined;
    parsed.studyProgress = { ...study, secondAttempt: { ...DEFAULT_SECOND_ATTEMPT } };
    console.info('[APJourney] Migrated save v10 → v11');
  }

  if ((parsed.schemaVersion as number) === 11) {
    parsed.schemaVersion = 12;
    parsed.showcase = { ...DEFAULT_SHOWCASE };
    console.info('[APJourney] Migrated save v11 → v12');
  }

  if ((parsed.schemaVersion as number) === 12) {
    parsed.schemaVersion = 13;
    parsed.showcaseDay = { ...DEFAULT_SHOWCASE_DAY };
    parsed.prom = { ...DEFAULT_PROM };
    console.info('[APJourney] Migrated save v12 → v13');
  }

  if ((parsed.schemaVersion as number) === 13) {
    parsed.schemaVersion = 14;
    const prom = parsed.prom as Record<string, unknown> | undefined;
    parsed.prom = { ...DEFAULT_PROM, ...prom };
    console.info('[APJourney] Migrated save v13 → v14');
  }

  if ((parsed.schemaVersion as number) === 14) {
    parsed.schemaVersion = 15;
    const study = parsed.studyProgress as Record<string, unknown> | undefined;
    parsed.studyProgress = { ...study, tankChallenge: { ...DEFAULT_TANK_CHALLENGE } };
    console.info('[APJourney] Migrated save v14 → v15');
  }

  if ((parsed.schemaVersion as number) === 15) {
    parsed.schemaVersion = 16;
    const showcaseDay = parsed.showcaseDay as Record<string, unknown> | undefined;
    parsed.showcaseDay = { ...DEFAULT_SHOWCASE_DAY, ...showcaseDay, callbackChoice: null };
    console.info('[APJourney] Migrated save v15 → v16');
  }

  if (parsed.schemaVersion === 16) parsed.schemaVersion = 17;

  if (parsed.schemaVersion === 17) {
    parsed.schemaVersion = 18;
    const firstTerm = parsed.firstTerm as Record<string, unknown> | undefined;
    parsed.firstTerm = { ...DEFAULT_FIRST_TERM, ...firstTerm };
    console.info('[APJourney] Migrated save v17 → v18');
  }

  if (parsed.schemaVersion === 18) {
    parsed.schemaVersion = 19;
    const league = parsed.derivativeLeague as Record<string, unknown> | undefined;
    parsed.derivativeLeague = { ...DEFAULT_DERIVATIVE_LEAGUE, ...league };
    console.info('[APJourney] Migrated save v18 → v19');
  }

  if (parsed.schemaVersion === 19) {
    parsed.schemaVersion = 20;
    const league = parsed.derivativeLeague as Record<string, unknown> | undefined;
    parsed.derivativeLeague = { ...DEFAULT_DERIVATIVE_LEAGUE, ...league, rematch: { ...DEFAULT_DERIVATIVE_REMATCH } };
    console.info('[APJourney] Migrated save v19 → v20');
  }

  const merged: SaveGame = normalizeSave(parsed as Partial<SaveGame>);
  return { save: merged, needsAppearanceRepick };
}

// Older saves can contain high-school progress with the childhood age flag.
export function restoreCharacterAge(save: SaveGame): SaveGame {
  const { character, entranceSeason, orientation, firstTerm, derivativeLeague, showcase, showcaseDay, prom } = save;
  if (!character || character.ageStage === 'teen' || character.ageStage === 'young-adult') return save;
  const pastChildhood = entranceSeason.started || entranceSeason.phase !== 'letter'
    || orientation.completed || orientation.phase !== 'transition'
    || firstTerm.started || firstTerm.uniformIssued || derivativeLeague.started
    || derivativeLeague.phase !== 'announcement' || showcase.started || showcaseDay.started || prom.attended;
  return pastChildhood ? { ...save, character: { ...character, ageStage: 'teen' } } : save;
}

function normalizeSave(parsed: Partial<SaveGame>): SaveGame {
  const rateDetective = parsed.studyProgress?.rateDetective;
  const limitsLab = parsed.studyProgress?.limitsLab;
  const entrance = parsed.entranceSeason;
  const assessment = entrance?.assessment;
  const orientation = parsed.orientation;
  const firstTerm = parsed.firstTerm;
  const derivativeLeague = parsed.derivativeLeague;
  const save = { ...DEFAULT_SAVE, ...parsed };
  return restoreCharacterAge({
    ...save,
    character: save.character ? { ...save.character, hairLook: savedHairLook(save) } : null,
    offDutyLook: save.offDutyLook?.outfit && !isFormalOutfit(save.offDutyLook.outfit) ? { outfit: save.offDutyLook.outfit } : undefined,
    studyDesk: readStudyDesk(parsed.studyDesk),
    relationships: { ...DEFAULT_SAVE.relationships, ...parsed.relationships },
    studyProgress: {
      rateDetective: {
        ...DEFAULT_RATE_DETECTIVE_PROGRESS,
        ...rateDetective,
        correctlyCompletedQuestionIds: [...(rateDetective?.correctlyCompletedQuestionIds ?? [])],
        rewardedQuestionIds: [...(rateDetective?.rewardedQuestionIds ?? [])],
        attemptCounts: { ...(rateDetective?.attemptCounts ?? {}) },
      },
      limitsLab: {
        ...DEFAULT_LIMITS_LAB_PROGRESS,
        ...limitsLab,
        correctlyCompletedQuestionIds: [...(limitsLab?.correctlyCompletedQuestionIds ?? [])],
        rewardedQuestionIds: [...(limitsLab?.rewardedQuestionIds ?? [])],
        attemptCounts: { ...(limitsLab?.attemptCounts ?? {}) },
      },
      secondAttempt: restoreSecondAttempt(parsed.studyProgress?.secondAttempt),
      tankChallenge: restoreTankChallenge(parsed.studyProgress?.tankChallenge),
    },
    entranceSeason: {
      ...DEFAULT_ENTRANCE_SEASON,
      ...entrance,
      rewardedPreparationPaths: [...(entrance?.rewardedPreparationPaths ?? [])],
      admissionOffers: entrance?.selectedSchool ? [...(entrance?.admissionOffers ?? [])] : offersForScore(assessment?.bestScore ?? 0),
      assessment: {
        ...DEFAULT_ENTRANCE_ASSESSMENT,
        ...assessment,
        answers: { ...(assessment?.answers ?? {}) },
        submittedQuestionIds: [...(assessment?.submittedQuestionIds ?? [])],
      },
    },
    orientation: {
      ...DEFAULT_ORIENTATION,
      ...orientation,
      selectedActivities: [...(orientation?.selectedActivities ?? [])],
      rewardedActivities: [...(orientation?.rewardedActivities ?? [])],
      activityDecisions: { ...(orientation?.activityDecisions ?? {}) },
    },
    firstTerm: {
      ...DEFAULT_FIRST_TERM,
      ...firstTerm,
      rewardedChoiceIds: [...(firstTerm?.rewardedChoiceIds ?? [])],
    },
    derivativeLeague: {
      ...DEFAULT_DERIVATIVE_LEAGUE,
      ...derivativeLeague,
      awardedRewardIds: [...(derivativeLeague?.awardedRewardIds ?? [])],
      training: {
        ...DEFAULT_DERIVATIVE_TRAINING,
        ...derivativeLeague?.training,
        correctlyCompletedQuestionIds: [...(derivativeLeague?.training?.correctlyCompletedQuestionIds ?? [])],
        rewardedQuestionIds: [...(derivativeLeague?.training?.rewardedQuestionIds ?? [])],
        attemptCounts: { ...(derivativeLeague?.training?.attemptCounts ?? {}) },
      },
      qualifier: {
        ...DEFAULT_DERIVATIVE_QUALIFIER,
        ...derivativeLeague?.qualifier,
        answers: { ...(derivativeLeague?.qualifier?.answers ?? {}) },
        submittedQuestionIds: [...(derivativeLeague?.qualifier?.submittedQuestionIds ?? [])],
      },
      rematch: {
        ...DEFAULT_DERIVATIVE_REMATCH,
        ...derivativeLeague?.rematch,
        answers: { ...(derivativeLeague?.rematch?.answers ?? {}) },
        submittedTaskIds: [...(derivativeLeague?.rematch?.submittedTaskIds ?? [])],
      },
    },
    showcase: { ...DEFAULT_SHOWCASE, ...parsed.showcase },
    showcaseDay: { ...DEFAULT_SHOWCASE_DAY, ...parsed.showcaseDay },
    prom: normalizedProm(save,{ ...DEFAULT_PROM, ...parsed.prom }),
    finalExam: restoreFinalExam(parsed.finalExam),
    styleTokens: typeof parsed.styleTokens === 'number' ? parsed.styleTokens : 0,
  });
}

// ─── Load ─────────────────────────────────────────────────────────────────────

export function loadSave(): SaveGame {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SAVE };

    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const version = parsed.schemaVersion as number | undefined;

    // If the version matches, do a simple merge with defaults
    if (version === SCHEMA_VERSION) {
      const saved = parsed as Partial<SaveGame>;
      const restored = normalizeSave(saved);
      if (restored.character?.ageStage !== saved.character?.ageStage) persistSave(restored);
      return restored;
    }

    // Older version — run migrations
    if (typeof version === 'number' && version < SCHEMA_VERSION) {
      const { save } = migrateRaw(parsed);
      persistSave(save);
      return save;
    }

    // Future schema or corrupt value — start fresh
    console.warn(
      `[APJourney] Unrecognised save version (${version}). Starting fresh.`
    );
    return { ...DEFAULT_SAVE };
  } catch (err) {
    console.error('[APJourney] Failed to load save:', err);
    return { ...DEFAULT_SAVE };
  }
}

// ─── Persist ─────────────────────────────────────────────────────────────────

export function persistSave(save: SaveGame): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch (err) {
    console.error('[APJourney] Failed to persist save:', err);
  }
}

// ─── Reset ───────────────────────────────────────────────────────────────────

export function resetSave(): SaveGame {
  localStorage.removeItem(STORAGE_KEY);
  return { ...DEFAULT_SAVE };
}

// ─── Export (download as JSON) ────────────────────────────────────────────────

export function exportSave(save: SaveGame): void {
  try {
    const json = JSON.stringify(save, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url  = URL.createObjectURL(blob);
    const a    = document.createElement('a');
    a.href     = url;
    a.download = `apjourney-save-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  } catch (err) {
    console.error('[APJourney] Export failed:', err);
    throw new Error('Export failed — could not create download.');
  }
}

// ─── Import (read from File) ──────────────────────────────────────────────────

export async function importSaveFromFile(file: File): Promise<SaveGame> {
  return new Promise((resolve, reject) => {
    if (file.type && file.type !== 'application/json') {
      reject(new Error('Please choose a .json save file.'));
      return;
    }

    const reader = new FileReader();

    reader.onload = (e) => {
      try {
        const text = e.target?.result;
        if (typeof text !== 'string') throw new Error('Could not read file contents.');

        const parsed = JSON.parse(text) as Record<string, unknown>;

        if (typeof parsed.schemaVersion !== 'number') {
          throw new Error(
            'This file does not look like an AP Journey save (missing schemaVersion).'
          );
        }

        // Accept and migrate older saves on import too.
        if (parsed.schemaVersion >= 1 && parsed.schemaVersion < SCHEMA_VERSION) {
          const { save } = migrateRaw(parsed);
          persistSave(save);
          resolve(save);
          return;
        }

        if (parsed.schemaVersion !== SCHEMA_VERSION) {
          throw new Error(
            `Save file is version ${parsed.schemaVersion} but the game expects version ${SCHEMA_VERSION}. ` +
              'The file cannot be loaded.'
          );
        }

        const merged = normalizeSave(parsed as Partial<SaveGame>);
        persistSave(merged);
        resolve(merged);
      } catch (err) {
        reject(err instanceof Error ? err : new Error('Unknown import error.'));
      }
    };

    reader.onerror = () => reject(new Error('File could not be read.'));
    reader.readAsText(file);
  });
}

// ─── hasSave ─────────────────────────────────────────────────────────────────

export function hasSave(): boolean {
  return localStorage.getItem(STORAGE_KEY) !== null;
}
