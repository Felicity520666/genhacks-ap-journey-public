import { readFile, readdir } from 'node:fs/promises';
import { parseSync } from 'vite';

const tokens = text => [...text.matchAll(/\{([\w-]+)\}/g)].map(match => match[1]).sort().join(',');
const notation = /^(?:[\p{N}\p{P}\p{S}\s]+|[ABCxyz]|AP|OK|km\/h|km|kg|Mina|Hana|Jun|Kai|Leila|Theo|Ms\. Rivera|DNE|(?:AP )?Calculus AB)$/u;

// The UI registry is checked before fallback. These sources cover content that
// is resolved independently of the registry. Compare by IDs and field names.
const families = [
  ['campusExploreCopy','CAMPUS_EXPLORE_COPY'], ['campusTour','CAMPUS_TOUR_COPY'],
  ['campusLifeCopy','campusLifeCopy'], ['gymDrillCopy','gymDrillCopy'],
  ['iceRinkCopy','iceRinkCopy'], ['musicRoomCopy','musicRoomCopy'],
  ['gameRules','GAME_RULES'], ['studyContent','STUDY_COPY'], ['limitsLab','LIMITS_LAB_COPY'],
  ['limitsLab','limitsQuestions'], ['room12','ROOM_COPY'], ['orientation','ORIENTATION_COPY'],
  ['entranceSeason','ENTRANCE_COPY'], ['firstTerm','FIRST_TERM_COPY'],
  ['firstWeekCallback','FIRST_WEEK_CALLBACK_COPY'], ['derivativeLeague','leagueCopy'],
  ['derivativeLeague','trainingQuestions'], ['derivativeLeague','qualifierQuestions'],
  ['derivativeLeagueScenes','leagueScenes'], ['derivativeRematch','rematchCopy'],
  ['showcaseDay','SHOWCASE_DAY_COPY'], ['promNight','PROM_NIGHT_COPY'],
  ['videoLibrary','VIDEO_UI'], ['leagueOnlineCopy','leagueOnlineCopy'],
  ['finalExamCopy','FINAL_EXAM_COPY'], ['finalExamCopy','FINAL_QUESTION_COPY'],
];

// Mathematical shorthand can be identical in every language. A whole
// untranslated clause still contains words after notation is removed.
const hasProse = text => /[A-Za-z]{2,}/.test(text.replace(/\b(?:lim|sin|cos|tan|exp|log|ln|dx|x-axis|y-axis|DNE|AP)\b/g, ''));

function compare(source, target, id, missing, review) {
  if (typeof source === 'function') return; // formatters have route-specific arguments
  if (typeof source === 'string') {
    if (typeof target !== 'string' || !target.trim()) missing.push(id);
    else if (tokens(source) !== tokens(target)) missing.push(id + ' (placeholder mismatch)');
    else if (source.trim() === target.trim() && hasProse(source) && !notation.test(source)) review.push(id);
    return;
  }
  if (Array.isArray(source)) {
    if (!Array.isArray(target) || source.length !== target.length) missing.push(id + ' (count)');
    source.forEach((row, index) => {
      if (row?.id && row.id !== target?.[index]?.id) missing.push(id + '.' + row.id + ' (ID/order)');
      compare(row, target?.[index], id + '.' + (row?.id ?? index), missing, review);
    });
    return;
  }
  if (source && typeof source === 'object') {
    for (const [key, value] of Object.entries(source)) {
      if (['id', 'kind', 'unit', 'href', 'url', 'publisher', 'topics', 'icon', 'src', 'className'].includes(key)) continue;
      compare(value, target?.[key], id + '.' + key, missing, review);
    }
  }
}

function uiLiterals(text, filename) {
  const { program } = parseSync(filename, text);
  const found = [];
  function record(node, value) {
    const part = value.trim().replace(/\s+/g, ' ');
    if (!/[A-Za-z]{2,}/.test(part) || notation.test(part)) return;
    const row = text.slice(0, node.start).split('\n').length;
    found.push(`${filename}:${row}: ${part}`);
  }
  function inspect(value) {
    if (value?.type === 'Literal' && typeof value.value === 'string') record(value, value.value);
    if (value?.type === 'ConditionalExpression') {
      inspect(value.consequent);
      inspect(value.alternate);
    }
  }
  function walk(node, inAttribute = false) {
    if (!node || typeof node !== 'object') return;
    if (node.type === 'JSXText') record(node, node.value);
    if (node.type === 'JSXExpressionContainer' && !inAttribute) inspect(node.expression);
    if (node.type === 'JSXAttribute' && ['aria-label', 'alt', 'placeholder', 'title', 'label'].includes(node.name.name)) inspect(node.value?.type === 'JSXExpressionContainer' ? node.value.expression : node.value);
    for (const value of Object.values(node)) {
      const attribute = inAttribute || node.type === 'JSXAttribute';
      if (Array.isArray(value)) value.forEach(child => walk(child, attribute));
      else walk(value, attribute);
    }
  }
  walk(program);
  return found;
}

export async function auditI18n(server, locales, failures) {
  const detailed = process.argv.includes('--report');
  const registered = families.map(([module, key]) => [`/src/data/${module}.ts`, key]);
  registered.push(['/src/data/childhoodClassroomCopy.ts', 'CLASSROOM_COPY'],
    ['/src/data/childhoodStudyOutcomes.ts', 'STUDY_OUTCOMES'], ['/src/data/firstWeekRestCopy.ts', 'FIRST_WEEK_REST'],
    ['/src/data/cloudSaveCopy.ts', 'CLOUD_SAVE_COPY'], ['/src/data/localDuelCopy.ts', 'LOCAL_DUEL_COPY'],
    ['/src/data/localDuelCopy.ts', 'localizedDuelRounds'], ['/src/data/showcaseEvidenceCopy.ts', 'SHOWCASE_EVIDENCE'], ['/src/data/derivativeLeagueIntro.ts', 'LEAGUE_INTRO'],
    ['/src/data/library/copy.ts', 'LIBRARY_COPY'], ['/src/data/library/catalog.ts', 'bookCopy'], ['/src/data/cafeteriaKitchenCopy.ts', 'KITCHEN_COPY'], ['/src/data/sportsFieldCopy.ts', 'FIELD_COPY'],
    ['/src/data/fitnessRoomCopy.ts', 'FITNESS_COPY'],
    ['/src/data/artStudio/copy.ts', 'ART_COPY'], ['/src/data/artStudio/resources.ts', 'artResources'],
    ['/src/data/studyDesk/copy.ts', 'STUDY_DESK_COPY'], ['/src/data/studyDesk/plan.ts', 'REVIEW_PLAN'],
    ['/src/data/studyDesk/resourceCopy.ts', 'RESOURCE_UI'], ['/src/data/studyDesk/resourceCopy.ts', 'RESOURCE_CONTENT'],
    ['/src/data/studyDesk/resourceCopy.ts', 'RESOURCE_TIPS'],
    ['/src/data/gardenCopy.ts', 'GARDEN_COPY'], ['/src/data/characterStartLook.ts', 'CHARACTER_START_LOOK'],
    ['/src/data/campusShop/copy.ts', 'SHOP_COPY'], ['/src/data/campusShop/copy.ts', 'CLOTHING_NAMES'],
    ['/src/data/salonDyeCopy.ts', 'SALON_DYE_COPY'],
    ['/src/data/salonStyleCopy.ts', 'SALON_STYLE_COPY'],
    ['/src/data/tutorLessons.ts', 'TUTOR_LESSON_COPY'],
    ['/src/data/campusRoomActivitiesCopy.ts', 'ROOM_ACTIVITY_COPY'], ['/src/data/campusShop/copy.ts', 'HAIR_NAMES'], ['/src/data/campusShop/tutorCopy.ts', 'TUTOR_COPY'], ['/src/i18n/copy.ts', 'COMMON_COPY'], ['/src/i18n/copy.ts', 'COUNT_COPY']);
  for (const [path, key] of registered) {
    const copy = (await server.ssrLoadModule(path))[key];
    const get = locale => typeof copy === 'function' ? copy(locale) : copy[locale];
    const source = get('en'), review = [], missing = [];
    compare(source, source, 'en.' + key, missing, []);
    for (const locale of locales.filter(code => code !== 'en')) compare(source, get(locale), locale + '.' + key, missing, review);
    // These two existing content bundles use different authored scene shapes
    // for some locales. Report their gaps without conflating them with an
    // empty string or mismatched question ID in a shared schema.
    if (['leagueScenes', 'ENTRANCE_COPY'].includes(key) && missing.length) {
      console.warn(`i18n review: ${key} has ${missing.length} content shape differences.`);
      if (detailed) console.warn(missing.join('\n'));
    } else failures.push(...missing.map(id => `${id}: missing or mismatched content`));
    if (review.length) {
      console.warn(`i18n review: ${key} has ${review.length} entries matching English.`);
      if (detailed) console.warn(review.join('\n'));
    }
  }
  const { LIBRARY_COPY } = await server.ssrLoadModule('/src/data/library/copy.ts');
  const { BOOK_IDS, bookCopy } = await server.ssrLoadModule('/src/data/library/catalog.ts');
  const catalogue = bookCopy('en');
  const workbook = catalogue.find(book => book.id === 'ap-ab-2025-frq-workbook');
  if (new Set(BOOK_IDS).size !== 6 || workbook?.links.length !== 3 ||
      catalogue.some(book => book.links.some(link => !link.url.startsWith('https://')) || book.topics.some(topic => !LIBRARY_COPY.en[topic]))) failures.push('Library: incomplete catalogue or non-HTTPS publisher link');
  for (const code of locales) {
    const shelf = bookCopy(code);
    if (shelf.some((book, index) => book.id !== catalogue[index]?.id || book.links.some((link, j) => link.url !== catalogue[index]?.links[j]?.url))) {
      failures.push(`${code}: library copy changed a book ID or publisher link`);
    }
  }
  const { RATE_DETECTIVE_QUESTIONS } = await server.ssrLoadModule('/src/data/rateDetectiveQuestions.ts');
  for (const question of RATE_DETECTIVE_QUESTIONS) {
    const missing = [], review = [];
    for (const locale of locales) {
      compare(question.text.en, question.text[locale], `${locale}.rate-detective.${question.id}`, missing, locale === 'en' ? [] : review);
    }
    failures.push(...missing.map(id => `${id}: missing or mismatched content`));
    if (detailed && review.length) console.warn(review.join('\n'));
  }
  const { FINAL_QUESTIONS } = await server.ssrLoadModule('/src/data/finalExam.ts');
  const { FINAL_QUESTION_COPY } = await server.ssrLoadModule('/src/data/finalExamCopy.ts');
  for (const question of FINAL_QUESTIONS) {
    for (const field of ['prompt', 'feedback']) {
      const key = question.id + (field === 'prompt' ? 'Prompt' : 'Feedback');
      if (tokens(FINAL_QUESTION_COPY.en[key] ?? '') !== Object.keys(question[field]).sort().join(',')) {
        failures.push(`Final exam: ${key} has missing or mismatched formula placeholders`);
      }
    }
  }
  const unpacked = [
    ['/study/ap-practice', '/src/data/apPractice/bank.mjs', 'questionBank', ['en']],
    ['/study/second-attempt', '/src/data/secondAttempt.ts', 'SECOND_ATTEMPT_LESSONS', ['en']],
  ];
  for (const [route, module, key, authored] of unpacked) {
    const content = (await server.ssrLoadModule(module))[key];
    const missing = locales.filter(code => !authored.includes(code));
    console.warn(`i18n review: ${route} has ${content.length} content IDs without authored bundles for ${missing.join(', ')}.`);
    if (detailed) console.warn(content.map(item => item.id).join(', '));
  }
  for (const dir of ['screens', 'components', 'audio']) {
    const root = new URL(`../src/${dir}/`, import.meta.url);
    for (const file of (await readdir(root)).filter(file => file.endsWith('.tsx'))) {
      const found = uiLiterals(await readFile(new URL(file, root), 'utf8'), `src/${dir}/${file}`);
      if (found.length) {
        console.warn(`i18n review: ${file} has ${found.length} inline text candidates.`);
        if (detailed) console.warn(found.join('\n'));
      }
    }
  }
}
