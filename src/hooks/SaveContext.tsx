// ─── SaveContext — passes save state down the component tree ─────────────────

import { createContext, useContext, type ReactNode } from 'react';
import { useSave, type SaveAPI } from './useSave';

const SaveContext = createContext<SaveAPI | null>(null);

export function SaveProvider({ children }: { children: ReactNode }) {
  const api = useSave();
  return <SaveContext.Provider value={api}>{children}</SaveContext.Provider>;
}

export function useSaveContext(): SaveAPI {
  const ctx = useContext(SaveContext);
  if (!ctx) throw new Error('useSaveContext must be used inside <SaveProvider>');
  return ctx;
}
