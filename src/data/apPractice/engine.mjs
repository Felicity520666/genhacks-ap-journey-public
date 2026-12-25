import { questionBank } from './bank.mjs';

export const bankVersion = 'ab-starter-v001';
const bank = new Map(questionBank.map(q => [q.id, q]));
const getQuestion = id => {
  const question = bank.get(id);
  if (!question) throw new RangeError('Unknown question ID');
  return question;
};
const requireMode = mode => {
  if (!['practice', 'checkpoint'].includes(mode)) throw new RangeError('Unknown study mode');
};

// Parse only integers, finite decimals, and integer fractions. BigInt cross-products
// keep exact answers exact, including equivalent fractions and terminating decimals.
export function parseExactNumber(value) {
  if (typeof value !== 'string' || value.length > 64) return null;
  const input = value.trim().replaceAll('−', '-').replaceAll('⁄', '/');
  const ratio = /^([+-]?\d+)\s*\/\s*([+-]?\d+)$/.exec(input);
  if (ratio) {
    const numerator = BigInt(ratio[1]);
    const denominator = BigInt(ratio[2]);
    if (denominator === 0n) return null;
    return { numerator, denominator };
  }
  const decimal = /^([+-]?)(\d*)(?:\.(\d+))?$/.exec(input);
  if (!decimal || !(decimal[2] || decimal[3])) return null;
  const fraction = decimal[3] ?? '';
  return {
    numerator: BigInt(decimal[1] + (decimal[2] || '0') + fraction),
    denominator: 10n ** BigInt(fraction.length),
  };
}

// The UI receives only prompts and answer controls until the selected mode allows review.
export function questionForDisplay(id) {
  const q = getQuestion(id);
  const { unit, kind, calculator, prompt, table, graph } = q;
  const publicData = { id, unit, kind, calculator, prompt, table: structuredClone(table), graph: structuredClone(graph) };
  if (q.kind === 'mc') return { ...publicData, options: structuredClone(q.options) };
  return { ...publicData, parts: q.parts.map(({ id, label, kind, options }) => ({
    id, label, kind, options: options && structuredClone(options),
  })) };
}

function present(answer) {
  return typeof answer === 'string' && answer.trim().length > 0;
}

export function gradeQuestion(id, response) {
  const q = getQuestion(id);
  if (q.kind === 'mc') {
    const valid = q.options.some(option => option.id === response);
    const correct = valid && q.key === response;
    return {
      valid, earned: Number(correct), possible: 1, reviewPoints: 0, key: q.key,
      feedback: correct ? q.explanation : (Object.hasOwn(q.misses, String(response)) ? q.misses[response] : undefined),
      explanation: q.explanation,
    };
  }
  const answers = response && typeof response === 'object' && !Array.isArray(response) ? response : {};
  const parts = q.parts.map(part => {
    const answer = Object.hasOwn(answers, part.id) ? answers[part.id] : undefined;
    const common = { id: part.id, model: part.model };
    if (part.kind === 'writing') {
      return { ...common, status: present(answer) ? 'review' : 'blank', criterion: part.criterion };
    }
    if (!present(answer)) return { ...common, status: 'blank' };
    if (part.kind === 'choice') {
      const valid = part.options.some(option => option.id === answer);
      return { ...common, status: valid ? (answer === part.key ? 'correct' : 'incorrect') : 'format' };
    }
    const parsed = parseExactNumber(answer);
    if (!parsed) return { ...common, status: 'format' };
    const correct = parsed.numerator * BigInt(part.denominator) === BigInt(part.numerator) * parsed.denominator;
    return { ...common, status: correct ? 'correct' : 'incorrect' };
  });
  return {
    valid: !parts.some(part => part.status === 'format'),
    earned: parts.filter(part => part.status === 'correct').length,
    possible: q.parts.filter(part => part.kind !== 'writing').length,
    reviewPoints: q.parts.filter(part => part.kind === 'writing').length,
    parts,
  };
}

export function newSession(questionIds, mode = 'practice') {
  requireMode(mode);
  if (!Array.isArray(questionIds) || !questionIds.length || new Set(questionIds).size !== questionIds.length) {
    throw new RangeError('Choose at least one question with no repeats');
  }
  questionIds.forEach(getQuestion);
  return { bankVersion, mode, questionIds: [...questionIds], responses: {}, selfReview: {}, finished: false };
}

function checkOpen(session, id) {
  if (session.bankVersion !== bankVersion) throw new RangeError('Unavailable bank version');
  if (session.finished) throw new RangeError('Session is finished');
  if (!session.questionIds.includes(id)) throw new RangeError('Question is outside this session');
  if (Object.hasOwn(session.responses, id)) throw new RangeError('Answer is already locked');
}

export function submitAnswer(session, id, answer) {
  checkOpen(session, id);
  const q = getQuestion(id);
  const graded = gradeQuestion(id, answer);
  if (!graded.valid) throw new RangeError('Check the answer format');
  // Empty FRQ fields may be left blank so practice can demonstrate partial credit.
  // A wholly blank response uses the explicit skip action.
  if (q.kind === 'frq' && graded.parts.every(part => part.status === 'blank')) {
    throw new RangeError('Enter a response or explicitly skip');
  }
  return { ...session, responses: { ...session.responses, [id]: { answer: structuredClone(answer) } } };
}

export function skipQuestion(session, id) {
  checkOpen(session, id);
  return { ...session, responses: { ...session.responses, [id]: { skipped: true } } };
}

export function finishSession(session) {
  if (session.questionIds.some(id => !Object.hasOwn(session.responses, id))) {
    throw new RangeError('Answer or explicitly skip every question before finishing');
  }
  return { ...session, finished: true };
}

export function getReview(session, id) {
  if (!Object.hasOwn(session.responses, id) || (session.mode === 'checkpoint' && !session.finished)) return null;
  if (session.responses[id]?.skipped) {
    const q = getQuestion(id);
    if (q.kind === 'mc') {
      return { valid: true, skipped: true, earned: 0, possible: 1, reviewPoints: 0, explanation: q.explanation };
    }
    return {
      valid: true, skipped: true, earned: 0,
      possible: q.parts.filter(part => part.kind !== 'writing').length,
      reviewPoints: 0,
      parts: q.parts.map(part => ({
        id: part.id, status: 'skipped', model: part.model,
        ...(part.kind === 'writing' ? { criterion: part.criterion } : {}),
      })),
    };
  }
  return gradeQuestion(id, session.responses[id].answer);
}

export function recordSelfReview(session, id, partId, met) {
  const part = getReview(session, id)?.parts?.find(p => p.id === partId);
  if (part?.status !== 'review' || typeof met !== 'boolean') throw new RangeError('No submitted written response to review');
  return { ...session, selfReview: { ...session.selfReview, [id]: { ...session.selfReview[id], [partId]: met } } };
}

export function checkpointQuestions() {
  // A short mixed-unit practice checkpoint. The included bank cannot fill a full mock.
  return ['ab1-jump', 'ab2-product', 'ab3-implicit', 'ab4-speed', 'ab5-device-maximum',
    'ab6-device-net-change', 'ab7-model', 'ab8-area', 'ab4-frq-cart', 'ab6-frq-storage'];
}

export function summarizeSession(session) {
  if (!session.finished) throw new RangeError('Finish the session before summarizing');
  const total = { earned: 0, possible: 0, writingSelfAwarded: 0, writingPossible: 0, writingPending: 0 };
  const revisit = new Set();
  for (const id of session.questionIds) {
    const result = getReview(session, id);
    total.earned += result.earned;
    total.possible += result.possible;
    total.writingPossible += result.reviewPoints;
    for (const part of result.parts ?? []) {
      if (part.status !== 'review') continue;
      const selfCheck = session.selfReview[id]?.[part.id];
      if (selfCheck === undefined) total.writingPending++;
      if (selfCheck === true) total.writingSelfAwarded++;
      if (selfCheck === false) revisit.add(getQuestion(id).skill);
    }
    if (result.earned < result.possible) revisit.add(getQuestion(id).skill);
  }
  return { ...total, revisit: [...revisit] };
}

// Reviewed items are excluded, so a recommendation can check transfer to another question.
export function recommendFollowup(session, limit = 3) {
  const { revisit } = summarizeSession(session);
  const used = new Set(session.questionIds);
  const selected = [];
  for (const skill of revisit) {
    const match = questionBank.find(q => q.skill === skill && !used.has(q.id));
    const unit = questionBank.find(q => q.skill === skill).unit;
    const next = match ?? questionBank.find(q => q.unit === unit && !used.has(q.id));
    if (!next) continue;
    selected.push({ skill, questionId: next.id, match: match ? 'skill' : 'unit' });
    used.add(next.id);
  }
  return selected.slice(0, limit);
}
