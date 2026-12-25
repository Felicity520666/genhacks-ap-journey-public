import { AP_CALCULUS_AB_UNITS } from '../data/apCurriculum';
import { GUARDIAN_HINTS, type GuardianUnit } from '../data/guardianCopy';
import { TUTOR_LESSONS } from '../data/tutorLessons';
import type { TutorSpiritData } from '../data/tutorSpirits';
import { LOCALE_META, type LocaleCode } from '../i18n/types';

export const TUTOR_MODEL = 'qwen2.5:1.5b';
export const TUTOR_MESSAGE_LIMIT = 1200;
const OLLAMA_ORIGIN = 'http://127.0.0.1:11434';

export interface TutorMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface TutorRequest {
  spirit: TutorSpiritData;
  unit: GuardianUnit;
  locale: LocaleCode;
  messages: readonly TutorMessage[];
  signal: AbortSignal;
}

export function canUseLocalTutor(hostname: string) {
  return hostname === 'localhost' || hostname === '127.0.0.1' || hostname === '[::1]';
}

export type TutorAvailability = 'checking' | 'ready' | 'model-missing' | 'unavailable';

export async function checkLocalTutor(signal?: AbortSignal): Promise<TutorAvailability> {
  try {
    const response = await fetch(`${OLLAMA_ORIGIN}/api/tags`, {
      credentials: 'omit', redirect: 'error', signal,
    });
    if (!response.ok) return 'unavailable';
    const data: { models?: Array<{ name?: unknown; model?: unknown }> } = await response.json();
    const installed = data.models?.some(item => {
      const name = typeof item.name === 'string' ? item.name : item.model;
      return typeof name === 'string' && (name === TUTOR_MODEL || name.startsWith(`${TUTOR_MODEL}:`));
    });
    return installed ? 'ready' : 'model-missing';
  } catch {
    return 'unavailable';
  }
}

export function buildTutorInstructions({ spirit, unit, locale }: Pick<TutorRequest, 'spirit' | 'unit' | 'locale'>) {
  const language = LOCALE_META.find(item => item.code === locale)!;
  const topic = AP_CALCULUS_AB_UNITS[Number(unit) - 1].copy[locale];
  const specialty = TUTOR_LESSONS[spirit.schoolId].example;
  return [
    `You are ${spirit.englishName}, a fictional school guardian and AP Calculus AB tutor.`,
    `Write in ${language.nativeName} (${language.htmlLang}). Use short paragraphs and plain-text math.`,
    `When useful, use your teaching approach: ${spirit.approach}`,
    'Support the full AP Calculus AB curriculum, while giving special attention to the selected topic below.',
    ...AP_CALCULUS_AB_UNITS.map(item => `Unit ${item.order}: ${item.copy[locale].title} — ${item.copy[locale].summary}`),
    'Adapt to the learner: answer free-form questions, explain steps, review attempted work, identify the first mathematical mistake, and explain how to correct it.',
    'When asked for a hint, give one progressive hint at a time and do not reveal the full solution unless requested.',
    'When asked for practice, create an original AP-style (not official College Board) question, wait for the attempt, and then give feedback.',
    'On the first turn, give one concrete next step and ask a brief question. Give a worked explanation when the learner asks for one.',
    'Check arithmetic and reasoning carefully. If details are missing or you are unsure, ask for clarification. Do not invent official exam questions, grading rules, citations, or links.',
    'Before sending a final numerical or symbolic answer, independently verify it. Differentiate antiderivatives, substitute solutions into differential equations, and check endpoint values when applicable.',
    'For a power integral, explicitly use ∫ a·x^n dx = (a/(n+1))·x^(n+1) + C when n ≠ −1, then differentiate the result to verify it before evaluating bounds.',
    `Selected AP topic: ${topic.title}. Curriculum scope: ${topic.summary}`,
    `Reviewed starting hint for this topic: ${GUARDIAN_HINTS[locale][unit]}`,
    `Your signature teaching example, use only if relevant: ${specialty}`,
  ].join('\n');
}

export async function askLocalTutor({ spirit, unit, locale, messages, signal }: TutorRequest) {
  if (!canUseLocalTutor(window.location.hostname)) throw new Error('Local tutor only');
  const instructions = buildTutorInstructions({ spirit, unit, locale });
  const response = await fetch(`${OLLAMA_ORIGIN}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'omit',
    redirect: 'error',
    signal,
    body: JSON.stringify({
      model: TUTOR_MODEL,
      stream: false,
      messages: [{ role: 'system', content: instructions }, ...messages],
      options: { temperature: 0.2, num_ctx: 4096, num_predict: 500 },
    }),
  });
  if (!response.ok) throw new Error('Tutor model unavailable');
  const data: { message?: { content?: unknown } } | null = await response.json();
  const text = data?.message?.content;
  if (typeof text !== 'string' || !text.trim()) throw new Error('Missing tutor reply');
  return text.trim();
}
