import { createServer } from 'vite';
import { auditI18n } from './audit-i18n.mjs';

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'silent' });
try {
  const { LOCALES } = await server.ssrLoadModule('/src/i18n/index.ts');
  const { ENTRANCE_COPY, ENTRANCE_QUESTIONS, localizeEntranceQuestion, preparationCopy, childhoodCallbacks } = await server.ssrLoadModule('/src/data/entranceSeason.ts');
  const english = LOCALES.en;
  const canonicalKeys = Object.keys(english).sort();
  const allowIdentical = new Set([
    'characterName_friendMina', 'storySpeaker_friendMina',
    'schoolName_qinghe', 'schoolName_maplewood', 'schoolName_dawnbridge',
    'schoolName_asterwave', 'schoolName_meridian',
    'tutorName_sprig', 'tutorName_maple', 'tutorName_sol', 'tutorName_aster', 'tutorName_vector',
  ]);
  const localeAllowIdentical = {
    'pt-BR': new Set(['navMenu', 'schoolsTierElite']),
    fr: new Set(['appearanceLabel_childF01', 'appearanceLabel_childF02', 'appearanceLabel_childM01', 'appearanceLabel_childM02', 'createStyleA', 'createStyleB', 'navMenu', 'schoolsTierStandard']),
    de: new Set(['createNameLabel', 'schoolsTierElite', 'schoolsTierStandard']),
  };
  const failures = [];
  const identicalReview = [];
  const { PARK_COPY_AR, PARK_COPY_ZH_CN, PARK_COPY_ZH_TW, STORY_NODES } = await server.ssrLoadModule('/src/data/storyNodes.ts');
  const { PARK_COPY, PARK_TEACHER, RIVERA_HANDOFF } = await server.ssrLoadModule('/src/data/parkLocaleCopy.ts');
  const { PARK_CONTINUITY } = await server.ssrLoadModule('/src/data/parkContinuityCopy.ts');
  const { STORY_ILLUSTRATION_COPY } = await server.ssrLoadModule('/src/data/storyIllustrationCopy.ts');
  const { AGE_INTERTITLE } = await server.ssrLoadModule('/src/components/SceneFade.tsx');
  const { BEDROOM_COPY, JAPANESE_STUDY_OUTCOMES } = await server.ssrLoadModule('/src/data/bedroomCopy.ts');
  const { resolveChildhoodBeat } = await server.ssrLoadModule('/src/screens/Story.tsx');
  const bedroomId = 'childhood-home-studied';
  const tokens = value => [...value.matchAll(/\{([a-zA-Z][\w-]*)\}/g)].map(match => match[1]).sort().join(',');
  for (const code of Object.keys(LOCALES).filter(code => code !== 'en')) {
    checkEntries(code, 'age-reveal', 'intertitle', [AGE_INTERTITLE.en], [AGE_INTERTITLE[code]], '/orientation');
  }
  function checkEntries(code, id, kind, originals, translated, route = '/story') {
    if (translated?.length !== originals.length) failures.push(`${code} ${route} ${id} ${kind}: expected ${originals.length} entries, found ${translated?.length ?? 0}`);
    originals.forEach((source, index) => {
      const target = translated?.[index];
      const location = `${code} ${route} ${id} ${kind}[${index}]`;
      if (typeof target !== 'string' || !target.trim()) failures.push(`${location}: missing or blank source translation`);
      else if (target.trim() === source.trim()) identicalReview.push(location);
      else if (tokens(target) !== tokens(source)) failures.push(`${location}: interpolation tokens differ`);
    });
  }
  for (const code of Object.keys(LOCALES).filter(code => code !== 'en')) {
    const scenes = { [bedroomId]: BEDROOM_COPY[code], ...(code === 'ja' ? JAPANESE_STUDY_OUTCOMES : {}) };
    for (const [id, translation] of Object.entries(scenes)) {
      const source = STORY_NODES.find(node => node.id === id);
      checkEntries(code, id, 'lines', source.lines, translation?.lines);
      checkEntries(code, id, 'choices', source.choices.map(choice => choice.label), translation?.choices);
    }
    for (const id of ['study','play']) {
      checkEntries(code, `letter.${id}`, 'callback', [childhoodCallbacks.en[id]], [childhoodCallbacks[code]?.[id]], '/entrance');
    }
    for (const id of ['library','mina','club-fair']) {
      const entry = preparationCopy[code];
      checkEntries(code, id, 'outcome', preparationCopy.en.prepOutcome[id], entry?.prepOutcome?.[id], '/entrance');
      checkEntries(code, id, 'label and consequence', [preparationCopy.en.prepLabels[id], preparationCopy.en.prepConsequences[id]], [entry?.prepLabels?.[id], entry?.prepConsequences?.[id]], '/entrance');
    }
    for (const question of ENTRANCE_QUESTIONS) {
      const target = localizeEntranceQuestion(question, code);
      checkEntries(code, question.id, 'prompt, explanation, hint', [question.prompt, question.explanation, question.hint], [target?.prompt, target?.explanation, target?.hint], '/entrance');
      checkEntries(code, question.id, 'options', question.options, target?.options, '/entrance');
    }
  }
  const japaneseBedroom = resolveChildhoodBeat(bedroomId, 0, { locale: 'ja', t: LOCALES.ja }, { completedChoices: [] })?.lines[0];
  if (!japaneseBedroom || japaneseBedroom !== STORY_ILLUSTRATION_COPY.ja.open) {
    failures.push('ja /story childhood-home-studied lines[0]: opening narration did not resolve to Japanese');
  }
  const { leagueCopy, trainingQuestions, qualifierQuestions } = await server.ssrLoadModule('/src/data/derivativeLeague.ts');
  const { leagueScenes } = await server.ssrLoadModule('/src/data/derivativeLeagueScenes.ts');
  const { AR_WEEK, AR_REHEARSAL } = await server.ssrLoadModule('/src/data/arabicScenes.ts');
  const { AR_FOLLOW_UP, FIRST_WEEK_ROUTE_COPY } = await server.ssrLoadModule('/src/data/firstWeekRoutes.ts');
  const { rematchCopy } = await server.ssrLoadModule('/src/data/derivativeRematch.ts');
  for (const entry of [AR_WEEK, AR_REHEARSAL, AR_FOLLOW_UP, leagueScenes('ar'), rematchCopy('ar')]) {
    const strings = value => typeof value === 'string' ? [value] : Object.values(value).flatMap(strings);
    if (strings(entry).some(line => !/\p{Script=Arabic}/u.test(line) && !/^\u2066[^\u2069]+\u2069$/u.test(line))) {
      failures.push('Arabic First School Week or League contains an untranslated line');
    }
  }
  checkEntries('ar', 'restore', 'choices', FIRST_WEEK_ROUTE_COPY.restore.choices, AR_WEEK.choices, '/first-week');
  for (const [code, dictionary, script] of [['ar', PARK_COPY_AR, /\p{Script=Arabic}/u], ['zh-CN', PARK_COPY_ZH_CN, /\p{Script=Han}/u], ['zh-TW', PARK_COPY_ZH_TW, /\p{Script=Han}/u]]) {
    for (const id of ['childhood-home-played', 'childhood-park-team', 'childhood-park-track']) {
      const node = STORY_NODES.find(node => node.id === id);
      const scene = dictionary[id];
      if (!scene || scene.lines.length !== node.lines.length || scene.choices.length !== node.choices.length ||
        [...scene.lines, ...scene.choices].some(line => !script.test(line))) failures.push(`${code}: incomplete park scene ${id}`);
    }
    if (!Object.values(ENTRANCE_COPY[code].callbacks).every(line => script.test(line))) failures.push(`${code}: untranslated entrance callback`);
  }
  for (const code of Object.keys(LOCALES).filter(code => code !== 'en')) {
    for (const id of ['childhood-home-played', 'childhood-park-team', 'childhood-park-track']) {
      const source = STORY_NODES.find(node => node.id === id);
      const translated = PARK_COPY[code]?.[id];
      checkEntries(code, id, 'lines', source.lines, translated?.lines);
      checkEntries(code, id, 'choices', source.choices.map(choice => choice.label), translated?.choices);
      const beat = resolveChildhoodBeat(id, 0, {locale:code, t:LOCALES[code]}, {completedChoices:[]});
      const continuity = PARK_CONTINUITY[code];
      const expected = [...translated.lines];
      if (id === 'childhood-home-played') expected.splice(1, 0, continuity.take);
      if (id === 'childhood-park-team') expected.splice(0, 1, continuity.spot, continuity.found);
      if (id === 'childhood-park-team' || id === 'childhood-park-track') {
        expected.push(id === 'childhood-park-team' ? continuity.bridgeTeam : continuity.bridgeTrack);
      }
      if (!beat || expected.some((line, index) => beat.lines[index] !== line) || beat.lines.length !== expected.length) {
        failures.push(`${code}: park dialogue did not resolve to authored copy`);
      }
    }
    for (const [choice, branch] of [['choice-park-ask', 'team'], ['choice-park-track', 'track']]) {
      const beat = resolveChildhoodBeat('childhood-classroom', 0, {locale:code, t:LOCALES[code]}, {completedChoices:[choice]});
      checkEntries(code, choice, 'teacher callback', [PARK_TEACHER.en[branch]], [PARK_TEACHER[code]?.[branch]]);
      if (beat?.lines[0] !== PARK_TEACHER[code]?.[branch]) failures.push(`${code}: park choice did not resolve its teacher callback`);
    }
    checkEntries(code, 'childhood-classroom-correct', 'handoff', [RIVERA_HANDOFF.en], [RIVERA_HANDOFF[code]]);
  }
  for (const code of Object.keys(LOCALES)) {
    for (const questions of [trainingQuestions, qualifierQuestions]) {
      const source = questions('en');
      const target = questions(code);
      if (source.length !== target.length || source.some((question, index) => {
        const localized = target[index];
        return !localized || question.id !== localized.id || question.correct !== localized.correct ||
          question.options.length !== localized.options.length ||
          [localized.prompt, localized.explanation, ...localized.options].some(text => !text.trim());
      })) failures.push(`${code}: incomplete League question or changed answer mapping`);
    }
    if (Object.values(leagueCopy(code).approaches).some(approach => !approach.label || / [ABC]$/.test(approach.label))) {
      failures.push(`${code}: missing named League preparation route`);
    }
  }

  const { PAGES_LEAGUE_NOTICE } = await server.ssrLoadModule('/src/data/leagueOnlineCopy.ts');
  for (const code of Object.keys(LOCALES).filter(code => code !== 'en')) {
    checkEntries(code, 'pages-league', 'unavailable notice', [PAGES_LEAGUE_NOTICE.en],
      [PAGES_LEAGUE_NOTICE[code]], '/study/league');
  }
  const { gymDrillCopy } = await server.ssrLoadModule('/src/data/gymDrillCopy.ts');
  for (const code of Object.keys(LOCALES)) {
    if (Object.values(gymDrillCopy(code)).some(value => typeof value !== 'string' || !value.trim())) {
      failures.push(`${code}: missing Sports Gym instruction or control`);
    }
  }
  const { iceRinkCopy } = await server.ssrLoadModule('/src/data/iceRinkCopy.ts');
  for (const code of Object.keys(LOCALES)) {
    if (Object.values(iceRinkCopy(code)).some(value => typeof value !== 'string' || !value.trim())) {
      failures.push(`${code}: missing Ice Rink control or feedback`);
    }
  }
  const { campusLifeCopy } = await server.ssrLoadModule('/src/data/campusLifeCopy.ts');
  for (const code of Object.keys(LOCALES)) {
    if (Object.values(campusLifeCopy(code)).some(value => typeof value !== 'string' || !value.trim())) {
      failures.push(`${code}: missing Campus Life activity or fitting-room copy`);
    }
  }
  const { musicRoomCopy } = await server.ssrLoadModule('/src/data/musicRoomCopy.ts');
  const musicRoomKeys = Object.keys(musicRoomCopy('en'));
  for (const code of Object.keys(LOCALES)) {
    const room = musicRoomCopy(code);
    if (musicRoomKeys.some(key => typeof room[key] !== 'string' || !room[key].trim())) {
      failures.push(`${code}: missing Music Room control, instrument or hint`);
    }
  }
  const { CAMPUS_EXPLORE_COPY } = await server.ssrLoadModule('/src/data/campusExploreCopy.ts');
  const exploreKeys = Object.keys(CAMPUS_EXPLORE_COPY.en);
  for (const code of Object.keys(LOCALES).filter(code => code !== 'en')) {
    checkEntries(code, 'campus-explore', 'labels and outcomes', Object.values(CAMPUS_EXPLORE_COPY.en),
      exploreKeys.map(key => CAMPUS_EXPLORE_COPY[code]?.[key]), '/home');
  }
  const { CAMPUS_TOUR_COPY } = await server.ssrLoadModule('/src/data/campusTour.ts');
  for (const code of Object.keys(LOCALES).filter(code => code !== 'en')) {
    const keys = Object.keys(CAMPUS_TOUR_COPY.en);
    checkEntries(code, 'campus-tour', 'labels and captions', Object.values(CAMPUS_TOUR_COPY.en),
      keys.map(key => CAMPUS_TOUR_COPY[code]?.[key]), '/orientation');
  }
  const { ROOM_COPY } = await server.ssrLoadModule('/src/data/room12.ts');
  for (const code of Object.keys(LOCALES).filter(code => code !== 'en')) {
    const keys = Object.keys(ROOM_COPY.en);
    checkEntries(code, 'room-12', 'route copy', Object.values(ROOM_COPY.en), keys.map(key => ROOM_COPY[code]?.[key]), '/first-week');
  }
  for (const [code, dict] of Object.entries(LOCALES)) {
    const keys = Object.keys(dict).sort();
    const missing = canonicalKeys.filter((key) => !keys.includes(key));
    const unexpected = keys.filter((key) => !canonicalKeys.includes(key));
    const blank = canonicalKeys.filter((key) => typeof dict[key] !== 'string' || dict[key].trim() === '');
    if (missing.length) failures.push(`${code}: missing keys: ${missing.join(', ')}`);
    if (unexpected.length) failures.push(`${code}: unexpected keys: ${unexpected.join(', ')}`);
    if (blank.length) failures.push(`${code}: blank values: ${blank.join(', ')}`);
    if (code !== 'en') {
      const identical = canonicalKeys.filter((key) =>
        dict[key] === english[key] &&
        !allowIdentical.has(key) &&
        !localeAllowIdentical[code]?.has(key)
      );
      if (identical.length) identicalReview.push(...identical.map(key => `${code}.UI.${key}`));
    }
    const entrance = ENTRANCE_COPY[code];
    if (!entrance) failures.push(`${code}: missing V007 entrance copy`);
    else {
      const requiredStrings = ['title','originalLabel','submit','next','finish','hint','retake','compare','results','score','best','chosenPath','offers','locked','ready'];
      const blankV7 = requiredStrings.filter((key) => typeof entrance[key] !== 'string' || !entrance[key].trim());
      if (blankV7.length) failures.push(`${code}: blank V007 values: ${blankV7.join(', ')}`);
      if (entrance.letter.length < 5 || entrance.openDay.length < 6 || entrance.outlookLabels.length < 3) failures.push(`${code}: incomplete V007 narrative arrays`);
      for (const path of ['library','mina','club-fair']) if (!entrance.prepLabels[path] || !entrance.prepOutcome[path]?.length) failures.push(`${code}: incomplete V007 ${path} branch`);
      ENTRANCE_QUESTIONS.forEach((question) => {
        const localized = localizeEntranceQuestion(question, code);
        if (!localized.prompt || localized.options.length !== 4 || !localized.explanation || !localized.hint) failures.push(`${code}: incomplete assessment question ${question.id}`);
      });
    }
  }

  if (identicalReview.length) console.warn(`i18n review: ${identicalReview.length} registered strings match English.`);
  if (process.argv.includes('--report') && identicalReview.length) console.warn(identicalReview.join('\n'));
  await auditI18n(server, Object.keys(LOCALES), failures);

  if (failures.length) {
    console.error(`Localization validation failed:\n${failures.map((line) => `- ${line}`).join('\n')}`);
    process.exitCode = 1;
  } else {
    console.log(`Localization validation passed: ${Object.keys(LOCALES).length} locales, ${canonicalKeys.length} UI keys each, plus registered scene checks and Entrance assessment structure.`);
  }
} finally {
  await server.close();
}
