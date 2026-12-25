import type { LocaleCode } from '../i18n/types';

type BedroomCopy = { lines: [string, string, string]; choices: [string, string] };

// English is authored in storyNodes.ts. The order matches the three beats and
// two stable choice IDs of childhood-home-studied.
export const BEDROOM_COPY: Record<Exclude<LocaleCode, 'en'>, BedroomCopy> = {
  ja: {
    lines: ['ノートを開くと、番号つきのタイルの上を走るおもちゃの車の絵が二つ並んでいる。片方の車は２番のタイルから５番まで、もう片方は４番から７番まで進む。', '長く走ったほうだと思って、７に丸をつけた。お母さんが身を乗り出して、ノートをよく見る。', 'それぞれ、どこから出発したの？'],
    choices: ['何マス進んだか絵に描く', 'おもちゃの車で試す'],
  },
  'zh-CN': {
    lines: ['你打开笔记本，看到两幅玩具车在编号地砖上行驶的图。一辆从第 2 格走到第 5 格，另一辆从第 4 格走到第 7 格。', '你圈出 7，觉得第二辆车走得更远。妈妈俯身来看。', '两辆车分别从哪里出发？'],
    choices: ['画出每一步', '用玩具小车试一试'],
  },
  'zh-TW': {
    lines: ['你翻開筆記本，看見兩張玩具車在編號地磚上行駛的圖。一輛從第 2 格走到第 5 格，另一輛從第 4 格走到第 7 格。', '你圈起 7，覺得第二輛車走得比較遠。媽媽俯身過來看。', '兩輛車各是從哪裡出發的？'],
    choices: ['畫出每一步', '用玩具車試試看'],
  },
  ko: {
    lines: ['공책을 펼치니 번호가 적힌 바닥 타일 위를 달리는 장난감 자동차 그림이 두 개 있다. 한 대는 2번 타일에서 5번까지, 다른 한 대는 4번에서 7번까지 간다.', '두 번째 차가 더 멀리 갔다고 생각해서 7에 동그라미를 쳤다. 엄마가 몸을 기울여 공책을 자세히 들여다본다.', '두 차는 각각 어디에서 출발했니?'],
    choices: ['몇 칸 갔는지 그려 보기', '장난감 자동차로 해 보기'],
  },
  ar: {
    lines: ['تفتح دفترك فتجد رسمين لسيارة لعبة تسير فوق بلاطات مرقّمة. تسير سيارة من البلاطة ٢ إلى البلاطة ٥، وتسير الأخرى من البلاطة ٤ إلى البلاطة ٧.', 'تضع دائرة حول الرقم ٧ لأنك تظن أن السيارة الثانية قطعت مسافة أطول. تنحني أمي لتلقي نظرة على الدفتر.', 'من أين انطلقت كل سيارة؟'],
    choices: ['ارسم خطوات السيارتين', 'جرّب بسيارة اللعبة'],
  },
  hi: {
    lines: ['तुम कॉपी खोलते हो। उसमें नंबर वाली टाइलों पर चलती खिलौना गाड़ी के दो चित्र हैं। एक गाड़ी 2 नंबर की टाइल से 5 तक जाती है और दूसरी 4 से 7 तक।', 'तुमने 7 पर गोला लगाया है, क्योंकि तुम्हें लगा कि दूसरी गाड़ी ज़्यादा दूर गई। माँ थोड़ा झुककर कॉपी को ध्यान से देखती हैं।', 'दोनों गाड़ियाँ कहाँ-कहाँ से चली थीं?'],
    choices: ['हर कदम का चित्र बनाओ', 'खिलौना गाड़ी से आज़माओ'],
  },
  fr: {
    lines: ['Tu ouvres ton cahier. Deux dessins montrent une petite voiture qui roule sur des carreaux numérotés. L’une va du carreau 2 au carreau 5, l’autre du 4 au 7.', 'Tu as entouré le 7, en pensant que le deuxième trajet était plus long. Maman se penche pour mieux voir le cahier.', 'D’où est partie chaque voiture ?'],
    choices: ['Dessiner les sauts', 'Essayer avec la petite voiture'],
  },
  de: {
    lines: ['Du schlägst dein Heft auf. Darin sind zwei Zeichnungen von Spielzeugautos auf nummerierten Bodenfliesen. Das eine fährt von Fliese 2 bis Fliese 5, das andere von 4 bis 7.', 'Du hast die 7 eingekreist, weil du denkst, dass die zweite Strecke länger ist. Mama beugt sich vor, um genauer ins Heft zu schauen.', 'Von welcher Fliese ist jedes Auto losgefahren?'],
    choices: ['Die Schritte einzeichnen', 'Es mit dem Spielzeugauto ausprobieren'],
  },
  es: {
    lines: ['Abres el cuaderno y ves dos dibujos de coches de juguete sobre baldosas numeradas. Uno va de la baldosa 2 a la 5 y el otro de la 4 a la 7.', 'Has rodeado el 7 porque crees que el segundo recorrido es más largo. Mamá se inclina para mirar el cuaderno más de cerca.', '¿De dónde salió cada coche?'],
    choices: ['Dibujar los saltos', 'Probar con el coche de juguete'],
  },
  'pt-BR': {
    lines: ['Você abre o caderno e vê dois desenhos de carrinhos de brinquedo andando sobre ladrilhos numerados. Um vai do ladrilho 2 até o 5, e o outro vai do 4 até o 7.', 'Você circulou o 7 porque achou que o segundo carrinho andou mais. Mamãe se inclina para ver o caderno de perto.', 'De onde saiu cada carrinho?'],
    choices: ['Desenhar os passos', 'Testar com o carrinho de brinquedo'],
  },
};

export const JAPANESE_STUDY_OUTCOMES = {
  'childhood-study-draw': {
    lines: ['数直線を描いて、一つずつ進んだところに印をつける。２、３、４、５。次は４、５、６、７。', '最初の車は３マス。もう片方も３マス。止まった場所の番号だけでは、進んだ距離はわからないんだ。', 'お母さんがほほえむ。「止まった場所だけじゃなくて、通った道を全部たどったのね。」'],
    choices: ['学校へ行く'],
  },
  'childhood-study-toy': {
    lines: ['２番のタイルの横に消しゴムを置いて、出発点に印をつける。おもちゃの車を一マスずつ動かすと、３マスで５番に着く。', '消しゴムを４番に移して、もう一度試す。今度も３マスで７番に着いた。進んだ距離は同じだ。', 'お母さんがうなずく。「消しゴムがあると、どこから出発したか忘れないね。」'],
    choices: ['学校へ行く'],
  },
};
