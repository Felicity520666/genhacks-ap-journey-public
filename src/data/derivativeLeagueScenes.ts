import type { DerivativePreparation, FirstWeekChoice, OrientationActivity } from '../types/save';
import { AR_LEAGUE, ltr } from './arabicScenes';

export function firstWeekLeagueCallback(choice: FirstWeekChoice | null, activity: OrientationActivity | null, locale = 'en') {
  if (locale === 'ar') return choice ? AR_LEAGUE.callbacks[choice] : AR_LEAGUE.opener;
  if (choice === 'study-circle') return 'The fundraiser sign from your study circle is still fresh in your mind: a rate must answer the question being asked.';
  if (choice === 'chosen-activity') return activity
    ? `Your return to the ${activity === 'club-fair' ? 'Club Fair' : activity === 'ap-preview' ? 'AP Learning Center' : 'campus help desk'} taught you to check what other people will actually see.`
    : 'Returning to an orientation activity taught you to test an idea where people will actually use it.';
  if (choice === 'restore') return 'The choice to protect your energy—and follow through the next morning—helps you arrive ready to think with the team.';
  return 'The opening qualifier brings your new school together for its first interschool calculus challenge.';
}

export const LEAGUE_SCENES = {
  preparations: {
    independent: {
      title: 'Independent Review — Timing Log',
      intro: ['You open the team’s timing log. A trial starts at 2 seconds with the cart at 8 metres and ends at 6 seconds with the cart at 20 metres.', 'The team wants the average change in position per second. Which calculation answers that question?'],
      choices: ['(20 − 8) ÷ (6 − 2)', '20 ÷ 6', '20 − 8'],
      result: 'You box (20 − 8) ÷ (6 − 2). Comparing both changes gives 3 metres per second over the trial.',
    },
    mina: {
      title: 'Practice with Mina — Two Readings',
      intro: ['Mina points to two notes: “The cart travelled 12 metres during the trial” and “The cart averaged 3 metres per second.”', '“Both are true, but the team asked for change per second. Which one should we report?”'],
      choices: ['Report 3 metres per second', 'Report 12 metres'],
      reasoning: ['Because it divides the position change by the time change', 'Because 12 metres is the total change'],
      responses: {
        rate: 'Mina nods. “Exactly. The units and the question both point to a rate: 3 metres per second.”',
        change: 'Mina taps the words “per second.” “Twelve metres is useful, but it does not answer this question until we compare it with four seconds.”',
      },
    },
    team: {
      title: 'Team Warm-up — What Did You Measure?',
      intro: ['Two teammates disagree. One says the result is 12 metres; the other says it is 3 metres per second.', 'Before writing on the practice sheet, you ask what each person measured.'],
      measures: ['“I measured the total change in position: 20 − 8 = 12 metres.”', '“I measured that change across four seconds: 12 ÷ 4 = 3 metres per second.”'],
      choices: ['Write 3 metres per second', 'Write 12 metres'],
      result: 'The team writes 3 metres per second on the practice sheet and adds “average change per second” underneath it.',
    },
  } satisfies Record<DerivativePreparation, unknown>,
  cart: {
    title: 'Team Cart Practice',
    setup: 'The cart’s position is s(t) = t² + 2t metres. From t = 1 to t = 3, it moves from 3 m to 15 m, so its average speed over the interval is 6 m/s. Its instantaneous speed at t = 3 is 8 m/s.',
    prompt: 'Which number describes the moment the cart crosses the finish line at t = 3?',
    choices: ['6 m/s — average over the whole interval', '8 m/s — speed at that moment'],
    wrong: 'Your 6 m/s calculation is correct for the whole interval from t = 1 to t = 3, but the finish-line question asks about one moment.',
    wrongChoices: ['Revise the answer', 'Ask a teammate to explain'],
    explanation: 'A teammate points to t = 3. “Average speed spreads the trip across two seconds. Instantaneous speed describes this single moment, so we use s′(3) = 2(3) + 2 = 8 m/s.”',
    routeDialogue: {
      independent: 'Your timing-log notes remind you to match the calculation to the exact time span.',
      mina: 'Mina circles “at t = 3” and waits for you to choose which reading matches it.',
      team: 'The team labels one column “interval” and the other “moment” before you answer.',
    },
    result: 'The team records “finish-line speed at t = 3: 8 m/s” on the practice sheet. The cart problem stays in practice; the scored qualifier is next.',
    continue: 'Start guided League training',
  },
} as const;

const ZH_SCENES = {
  preparations: {
    independent: {
      title: '自己复习 · 计时记录',
      intro: ['你翻开队伍的计时记录。第 2 秒小车在 8 米处，第 6 秒到达 20 米处。', '队伍要计算这段时间内的位置平均变化率。哪个算式能回答这个问题？'],
      choices: ['(20 − 8) ÷ (6 − 2)', '20 ÷ 6', '20 − 8'],
      result: '你框出 (20 − 8) ÷ (6 − 2)。位置变化除以时间变化，得到每秒 3 米。',
    },
    mina: {
      title: '和米娜一起练习 · 两个读数',
      intro: ['米娜指着两条记录：小车的位移是 12 米，平均速度是每秒 3 米。', '“两条都对。队伍问的是每秒变化多少，我们该报告哪条？”'],
      choices: ['报告每秒 3 米', '报告 12 米'],
      reasoning: ['因为位置变化量除以时间变化量', '因为 12 米是总位移'],
      responses: {
        rate: '米娜点点头：“对，题目问的是变化率，单位也是米每秒。”',
        change: '米娜指着“每秒”两个字：“12 米是位移，还要除以 4 秒才是这道题要的速度。”',
      },
    },
    team: {
      title: '团队热身 · 测的是什么？',
      intro: ['两位队友意见不同。一位说是 12 米，另一位说是每秒 3 米。', '你先问清他们各自测了什么，再填写练习表。'],
      measures: ['“我测的是位移：20 − 8 = 12 米。”', '“我用位移除以这 4 秒：12 ÷ 4 = 3 米每秒。”'],
      choices: ['填每秒 3 米', '填 12 米'],
      result: '大家在练习表上填下每秒 3 米，并注明这是这段时间内的平均速度。',
    },
  },
  cart: {
    title: '团队小车练习',
    setup: '小车的位置为 s(t) = t² + 2t，单位是米。从第 1 秒到第 3 秒，小车从 3 米处移到 15 米处，平均速度是每秒 6 米。第 3 秒的瞬时速度是每秒 8 米。',
    prompt: '哪个数描述小车在第 3 秒冲过终点的那一刻？',
    choices: ['每秒 6 米 · 整段时间的平均速度', '每秒 8 米 · 那一刻的速度'],
    wrong: '每秒 6 米是第 1 秒到第 3 秒的平均速度，题目问的是冲过终点的那一刻。',
    wrongChoices: ['修改答案', '请队友解释'],
    explanation: '队友指着第 3 秒：“平均速度对应两秒的时间段，瞬时速度只对应这一刻。所以 s′(3) = 2(3) + 2 = 8 m/s。”',
    routeDialogue: {independent:'计时记录提醒你先确认问题问的是哪段时间。',mina:'米娜圈出“第 3 秒”，等你判断哪条记录对应这一刻。',team:'队友把两栏分别标为“时间段”和“瞬间”。'},
    result: '大家在练习表上记下：第 3 秒冲过终点的速度为每秒 8 米。',
    continue: '开始导数训练',
  },
};

const AR_SCENES = {
  preparations: {
    independent: {
      title: 'مراجعة فردية — سجل التوقيت',
      intro: ['تفتح سجل التوقيت. عند الثانية 2 كانت العربة عند 8 أمتار، وعند الثانية 6 أصبحت عند 20 مترًا.', 'يريد الفريق متوسط تغيّر الموضع في الثانية. أي حساب يجيب عن السؤال؟'],
      choices: ['(20 − 8) ÷ (6 − 2)', '20 ÷ 6', '20 − 8'].map(ltr),
      result: `تضع إطارًا حول ${ltr('(20 − 8) ÷ (6 − 2)')}. متوسط التغيّر ثلاثة أمتار في الثانية.`,
    },
    mina: {
      title: 'تدريب مع مينا — قراءتان',
      intro: ['تشير مينا إلى ملاحظتين: «تحرّكت العربة 12 مترًا» و«كان متوسط سرعتها 3 أمتار في الثانية».', '«القراءتان صحيحتان. أيهما تجيب عن سؤال التغيّر في الثانية؟»'],
      choices: ['اذكر 3 أمتار في الثانية', 'اذكر 12 مترًا'],
      reasoning: ['لأنه يقسم تغيّر الموضع على تغيّر الزمن', 'لأن 12 مترًا هي الإزاحة الكلية'],
      responses: {rate: 'تومئ مينا: «بالضبط. السؤال والوحدة يدلان على المعدّل: ثلاثة أمتار في الثانية.»',change: 'تشير مينا إلى «في الثانية»: «نحتاج إلى قسمة الاثني عشر مترًا على أربع ثوانٍ.»'},
    },
    team: {
      title: 'إحماء الفريق — ماذا قستم؟',
      intro: ['يختلف زميلان. يقول أحدهما 12 مترًا، ويقول الآخر 3 أمتار في الثانية.', 'قبل ملء الورقة، تسأل كلًا منهما عمّا قاسه.'],
      measures: [`«قست الإزاحة الكلية: ${ltr('20 − 8 = 12')} مترًا.»`, `«قسّمت الإزاحة على أربع ثوانٍ: ${ltr('12 ÷ 4 = 3')} أمتار في الثانية.»`],
      choices: ['اكتب 3 أمتار في الثانية', 'اكتب 12 مترًا'],
      result: 'يكتب الفريق ثلاثة أمتار في الثانية، ويضيف «متوسط التغيّر في الثانية».',
    },
  },
  cart: {
    title: 'تدريب الفريق بالعربة',
    setup: `موضع العربة بالمتر هو ${ltr('s(t) = t² + 2t')}. من الثانية الأولى إلى الثالثة تنتقل من 3 إلى 15 مترًا. متوسط سرعتها خلال الفترة 6 أمتار في الثانية، وسرعتها اللحظية عند الثانية الثالثة 8 أمتار في الثانية.`,
    prompt: 'أي رقم يصف لحظة عبور العربة خط النهاية عند الثانية الثالثة؟',
    choices: [`${ltr('6 m/s')} — متوسط الفترة كلها`, `${ltr('8 m/s')} — السرعة في تلك اللحظة`],
    wrong: 'ستة أمتار في الثانية هو المتوسط خلال الفترة كلها. السؤال عن لحظة عبور خط النهاية.',
    wrongChoices: ['راجع الإجابة', 'اطلب شرحًا من أحد الزملاء'],
    explanation: `يشير زميلك إلى الثانية الثالثة: «المتوسط يصف فترة زمنية. لهذه اللحظة نستخدم ${ltr('s′(3) = 2(3) + 2 = 8 m/s')}.»`,
    routeDialogue: {independent:'يذكّرك سجل التوقيت بمراجعة الفترة المحددة في السؤال.',mina:'تضع مينا دائرة حول عبارة «عند الثانية الثالثة».',team:'يكتب الفريق «فترة» في عمود و«لحظة» في العمود الآخر.'},
    result: 'يسجّل الفريق سرعة عبور خط النهاية: ثمانية أمتار في الثانية.',
    continue: 'ابدأ تدريب الدوري الموجّه',
  },
};

export function leagueScenes(locale: string) {
  return locale === 'ar' ? AR_SCENES : locale === 'zh-CN' ? ZH_SCENES : LEAGUE_SCENES;
}
