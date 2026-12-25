// ─── Future AP Calculus AB question bank ─────────────────────────────────────
// Placeholder structure — no questions are loaded yet.
// All questions will reference approved AP Calculus AB materials.

export type QuestionType = 'multiple-choice' | 'free-response';
export type CalcTopic =
  | 'limits'
  | 'derivatives'
  | 'applications-of-derivatives'
  | 'integrals'
  | 'applications-of-integrals'
  | 'differential-equations'
  | 'series';

export interface QuestionBankEntry {
  id: string;
  topic: CalcTopic;
  type: QuestionType;
  prompt: string;
  choices?: string[];      // for multiple-choice
  answer: string;
  explanation: string;
}

// Empty for now — will be populated in a future task
export const QUESTION_BANK: QuestionBankEntry[] = [];
