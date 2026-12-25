import type { SchoolId } from '../types/save';

export type BusChoice = 'mina' | 'quiet';
export type FinalReflection = 'practice' | 'share' | 'rest';
export interface FinalExamProgress {
  phase: 'departure' | 'bus' | 'arrival' | 'exam' | 'submitted' | 'results' | 'epilogue' | 'complete';
  busChoice: BusChoice | null;
  questionIndex: number;
  answers: Record<string, number>;
  reflection: FinalReflection | null;
  afterwordStep: number;
  afterwordBeat?: string;
}

export const DEFAULT_FINAL_EXAM: FinalExamProgress = {
  phase: 'departure', busChoice: null, questionIndex: 0, answers: {}, reflection: null, afterwordStep: 0,
};

type QuestionId = 'limit' | 'chain' | 'implicit' | 'motion' | 'extrema' | 'accumulation' | 'differential' | 'area';

export interface FinalQuestion {
  id: QuestionId;
  unit: number;
  prompt: Record<string, string>;
  options: readonly string[];
  correct: number;
  feedback: Record<string, string>;
}

export const FINAL_QUESTIONS: readonly FinalQuestion[] = [
  {
    id: 'limit', unit: 1,
    prompt: { a: '(x² − 9)/(x − 3)', b: 'x → 3' },
    options: ['0', '3', '6', 'noLimit'], correct: 2,
    feedback: { a: 'x ≠ 3', b: 'x + 3' },
  },
  {
    id: 'chain', unit: 2,
    prompt: { a: 'f(x) = (2x + 1)³', b: 'f′(1)' },
    options: ['18', '27', '36', '54'], correct: 3,
    feedback: { a: 'f′(x) = 6(2x + 1)²', b: 'x = 1' },
  },
  {
    id: 'implicit', unit: 3,
    prompt: { a: '(3, 4)', b: 'x² + y² = 25', c: 'dy/dx' },
    options: ['−3/4', '−4/3', '3/4', '4/3'], correct: 0,
    feedback: { a: '2x + 2y(dy/dx) = 0', b: '−x/y' },
  },
  {
    id: 'motion', unit: 4,
    prompt: { a: 's(t) = (t³ − 3t²) m', b: 't = 2 s' },
    options: ['0 m/s²', '3 m/s²', '6 m/s²', '12 m/s²'], correct: 2,
    feedback: { a: 's″(t) = (6t − 6) m/s²', b: 't = 2 s', c: '6 m/s²' },
  },
  {
    id: 'extrema', unit: 5,
    prompt: { a: 'f(x) = x³ − 3x', b: '[−2, 3]' },
    options: ['x = −2', 'x = 1', 'both', 'x = 3'], correct: 2,
    feedback: { a: 'x = ±1', b: 'x = −2', c: 'x = 1' },
  },
  {
    id: 'accumulation', unit: 6,
    prompt: { a: '∫₀² (3t² + 1) dt' },
    options: ['8', '10', '12', '14'], correct: 1,
    feedback: { a: 't³ + t' },
  },
  {
    id: 'differential', unit: 7,
    prompt: { a: 'dy/dt = 2y', b: 'y(0) = 3', c: 'y(t)' },
    options: ['3 + 2t', '2e³ᵗ', '3eᵗ', '3e²ᵗ'], correct: 3,
    feedback: { a: 'Ce²ᵗ', b: 'C = 3' },
  },
  {
    id: 'area', unit: 8,
    prompt: { a: 'y = x', b: 'y = x²', c: '[0, 1]' },
    options: ['1/6', '1/3', '1/2', '5/6'], correct: 0,
    feedback: { a: 'x ≥ x²', b: 'x − x²', c: '1/2 − 1/3 = 1/6' },
  },
];

export function restoreFinalExam(saved?: FinalExamProgress): FinalExamProgress {
  if (!saved || !['departure', 'bus', 'arrival', 'exam', 'submitted', 'results', 'epilogue', 'complete'].includes(saved.phase)) {
    return { ...DEFAULT_FINAL_EXAM };
  }
  const answers: Record<string, number> = {};
  for (const question of FINAL_QUESTIONS) {
    const answer = saved.answers?.[question.id];
    if (Number.isInteger(answer) && answer >= 0 && answer < question.options.length) answers[question.id] = answer;
  }
  const busChoice = saved.busChoice === 'mina' || saved.busChoice === 'quiet' ? saved.busChoice : null;
  const questionIndex = Number.isInteger(saved.questionIndex)
    ? Math.max(0, Math.min(saved.questionIndex, FINAL_QUESTIONS.length - 1)) : 0;
  if (saved.phase === 'departure' || busChoice === null) return { ...DEFAULT_FINAL_EXAM };
  if (saved.phase === 'bus' || saved.phase === 'arrival') return { ...DEFAULT_FINAL_EXAM, phase: saved.phase, busChoice };
  const reflection = saved.reflection === 'practice' || saved.reflection === 'share' || saved.reflection === 'rest'
    ? saved.reflection : null;
  let phase = saved.phase;
  if (Object.keys(answers).length !== FINAL_QUESTIONS.length) phase = 'exam';
  if (phase === 'complete' && !reflection) phase = 'epilogue';
  const afterwordStep = Number.isInteger(saved.afterwordStep) ? Math.max(0, saved.afterwordStep) : 0;
  const afterwordBeat = typeof saved.afterwordBeat === 'string' ? saved.afterwordBeat : undefined;
  return { phase, busChoice, questionIndex, answers, reflection: phase === 'complete' ? reflection : null, afterwordStep, afterwordBeat };
}

export function finalExamScore(answers: FinalExamProgress['answers']) {
  return FINAL_QUESTIONS.filter(question => answers[question.id] === question.correct).length;
}

// Four-person fictional teams. The player replaces the fourth simulated student at their school.
const SIMULATED_ROSTERS: Record<SchoolId, readonly number[]> = {
  qinghe: [7, 6, 5, 5], maplewood: [6, 7, 5, 6], dawnbridge: [8, 6, 5, 5],
  asterwave: [7, 6, 6, 6], meridian: [6, 7, 6, 5],
};

export function finalSchoolStandings(playerSchool: SchoolId, score: number) {
  const sorted = (Object.keys(SIMULATED_ROSTERS) as SchoolId[]).map(school => {
    const roster = SIMULATED_ROSTERS[school];
    const scores = school === playerSchool ? [...roster.slice(0, 3), score] : roster;
    return { school, scores, total: scores.reduce((sum, item) => sum + item, 0) };
  }).sort((a, b) => b.total - a.total);
  return sorted.map(entry => ({ ...entry, rank: sorted.findIndex(item => item.total === entry.total) + 1 }));
}
