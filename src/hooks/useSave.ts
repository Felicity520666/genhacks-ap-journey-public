// ─── useSave hook — provides save state + mutators to all screens ─────────────

import { useState, useCallback } from 'react';
import type { SaveGame } from '../types/save';
import { loadSave, persistSave, resetSave, restoreCharacterAge } from '../utils/saveGame';

type SavePatch = Partial<SaveGame> | ((current: SaveGame) => Partial<SaveGame>);

export interface SaveAPI {
  save: SaveGame;
  updateSave: (patch: SavePatch) => void;
  resetGame: () => void;
}

export function useSave(): SaveAPI {
  const [save, setSave] = useState<SaveGame>(() => loadSave());

  const updateSave = useCallback((update: SavePatch) => {
    setSave((prev) => {
      const patch = typeof update === 'function' ? update(prev) : update;
      if (!Object.keys(patch).length) return prev;
      const next = restoreCharacterAge({ ...prev, ...patch, studyProgress: patch.studyProgress ? { ...prev.studyProgress, ...patch.studyProgress } : prev.studyProgress });
      persistSave(next);
      return next;
    });
  }, []);

  const resetGame = useCallback(() => {
    const fresh = resetSave();
    setSave(fresh);
  }, []);

  return { save, updateSave, resetGame };
}
