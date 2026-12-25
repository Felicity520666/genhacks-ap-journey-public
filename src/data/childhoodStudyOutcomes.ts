import { copyByLocale } from '../i18n/copy';
import { JAPANESE_STUDY_OUTCOMES } from './bedroomCopy';
import { STUDY_COPY_ZH_CN, getStoryNodeById } from './storyNodes';

type Scene = { lines: readonly string[]; choices: readonly string[] };
const from = (draw: Scene, toy: Scene) => [
  draw.lines[0], draw.lines[1], draw.lines[2], draw.choices[0],
  toy.lines[0], toy.lines[1], toy.lines[2], toy.choices[0],
] as const;
function canonical(id: string): Scene {
  const scene = getStoryNodeById(id)!;
  return { lines: scene.lines, choices: scene.choices.map(choice => choice.label) };
}
export const STUDY_OUTCOMES = copyByLocale(
  ['drawFirst', 'drawCount', 'drawReply', 'drawNext', 'toyFirst', 'toyCount', 'toyReply', 'toyNext'],
  {
    en: from(canonical('childhood-study-draw'), canonical('childhood-study-toy')),
    'zh-CN': from(STUDY_COPY_ZH_CN['childhood-study-draw']!, STUDY_COPY_ZH_CN['childhood-study-toy']!),
    ja: from(JAPANESE_STUDY_OUTCOMES['childhood-study-draw'], JAPANESE_STUDY_OUTCOMES['childhood-study-toy']),
    'zh-TW': [
      '你畫出數線，標記每一步：從 2 到 3、到 4、到 5，再從 4 到 5、到 6、到 7。', '第一輛小車走了三格，第二輛也走了三格。原來終點的數字看不出路程。', '媽媽笑著說：「你看的是整段路，連中間走了幾步都數到了。」', '去上課',
      '你把橡皮擦放在第 2 格旁標出起點，再一格一格地移動小車。走三格就到第 5 格。', '你把橡皮擦移到第 4 格，再試一次。小車走了三格到第 7 格，兩段路一樣長。', '媽媽點點頭：「用橡皮擦就能記住起點在哪裡。」', '去上課',
    ],
    ko: [
      '수직선을 그리고 한 칸씩 표시한다. 2에서 3, 4, 5까지 간 뒤, 4에서 5, 6, 7까지 표시한다.', '첫 번째 차도 세 칸, 두 번째 차도 세 칸이다. 도착 번호만으로는 거리를 알 수 없었다.', '엄마가 웃으며 말한다. “어디서 멈췄는지뿐 아니라 지나온 길 전체를 살펴봤구나.”', '수업에 가기',
      '2번 타일 옆에 지우개를 놓고 한 칸씩 차를 밀어 본다. 세 칸을 가니 5번에 닿는다.', '지우개를 4번으로 옮겨 다시 해 본다. 세 칸을 가니 7번에 닿는다. 이동 거리가 같다.', '엄마가 고개를 끄덕인다. “지우개 덕분에 출발점을 기억할 수 있었네.”', '수업에 가기',
    ],
    ar: [
      'ترسم خط الأعداد وتضع علامة عند كل خطوة: من ٢ إلى ٣ ثم ٤ ثم ٥، ومن ٤ إلى ٥ ثم ٦ ثم ٧.', 'ثلاث خطوات للسيارة الأولى وثلاث للثانية. لم يكن رقم النهاية كافيًا لمعرفة المسافة.', 'تبتسم أمك وتقول: «حسبتَ الطريق كاملًا، حتى الخطوات التي سبقت الوصول.»', 'اذهب إلى الصف',
      'تضع ممحاة قرب البلاطة ٢ لتحديد البداية وتحرّك السيارة بلاطةً بلاطة. تصل إلى البلاطة ٥ بعد ثلاث خطوات.', 'تنقل الممحاة إلى البلاطة ٤ وتجرّب من جديد. تصل السيارة إلى البلاطة ٧ بعد ثلاث خطوات. المسافتان متساويتان.', 'تومئ أمك: «أبقت الممحاة نقطة البداية واضحة.»', 'اذهب إلى الصف',
    ],
    hi: [
      'तुम संख्या रेखा पर हर कदम अंकित करते हो: 2 से 3, फिर 4 और 5; इसके बाद 4 से 5, फिर 6 और 7।', 'पहली गाड़ी ने तीन कदम लिए, दूसरी ने भी तीन। सिर्फ़ अंतिम नंबर से तय दूरी का पता नहीं चला।', 'माँ मुस्कुराती हैं, “तुमने पूरा रास्ता देखा, इसलिए हर कदम गिन पाए।”', 'कक्षा में जाएँ',
      'तुम शुरुआत दिखाने के लिए टाइल 2 के पास रबर रखते हो। गाड़ी को एक-एक टाइल आगे बढ़ाते हो और तीन कदम में टाइल 5 पर पहुँचते हो।', 'रबर को टाइल 4 के पास ले जाकर फिर कोशिश करते हो। गाड़ी तीन कदम में टाइल 7 पर पहुँचती है। दोनों दूरियाँ बराबर हैं।', 'माँ सिर हिलाती हैं, “रबर की मदद से शुरुआत याद रही।”', 'कक्षा में जाएँ',
    ],
    fr: [
      'Tu traces une droite graduée et marques chaque pas : de 2 à 3, puis 4 et 5 ; ensuite de 4 à 5, puis 6 et 7.', 'Trois pas pour la première voiture, trois pour la seconde. Le numéro d’arrivée ne suffisait pas pour connaître la distance.', 'Maman sourit. « Tu as examiné tout le trajet, jusqu’au dernier pas. »', 'Aller en cours',
      'Tu poses une gomme près de la dalle 2 pour marquer le départ. En avançant d’une dalle à la fois, la voiture atteint la dalle 5 en trois pas.', 'Tu déplaces la gomme près de la dalle 4 et recommences. Trois pas conduisent à la dalle 7. Les deux trajets ont la même longueur.', 'Maman acquiesce. « Grâce à la gomme, tu savais toujours où était le départ. »', 'Aller en cours',
    ],
    de: [
      'Du zeichnest einen Zahlenstrahl und markierst jeden Schritt: von 2 zu 3, 4 und 5, dann von 4 zu 5, 6 und 7.', 'Das erste Auto fährt drei Schritte, das zweite auch. An der Zielnummer allein konnte man die Strecke nicht erkennen.', 'Mama lächelt. „Du hast den ganzen Weg geprüft, Schritt für Schritt.“', 'Zum Unterricht gehen',
      'Du legst den Radiergummi neben Fliese 2, um den Start zu markieren. Du schiebst das Auto Fliese für Fliese vorwärts. Nach drei Schritten ist es bei Fliese 5.', 'Du legst den Radiergummi neben Fliese 4 und versuchst es erneut. Nach drei Schritten kommt das Auto bei Fliese 7 an. Beide Strecken sind gleich lang.', 'Mama nickt. „Mit dem Radiergummi wusstest du immer, wo der Start war.“', 'Zum Unterricht gehen',
    ],
    es: [
      'Dibujas una recta numérica y marcas cada paso: del 2 al 3, luego al 4 y al 5; después del 4 al 5, al 6 y al 7.', 'Tres pasos para el primer carrito y tres para el segundo. El número final por sí solo no indicaba la distancia.', 'Mamá sonríe. «Comprobaste todo el recorrido, paso a paso.»', 'Ir a clase',
      'Pones una goma junto a la baldosa 2 para marcar la salida y avanzas una baldosa a la vez. En tres pasos llegas a la baldosa 5.', 'Mueves la goma a la baldosa 4 y repites. El carrito llega a la baldosa 7 en tres pasos. Los dos trayectos miden lo mismo.', 'Mamá asiente. «La goma te ayudó a recordar dónde empezaba el trayecto.»', 'Ir a clase',
    ],
    'pt-BR': [
      'Você desenha uma reta numérica e marca cada passo: de 2 para 3, 4 e 5; depois, de 4 para 5, 6 e 7.', 'Três passos para o primeiro carrinho e três para o segundo. O número da chegada, sozinho, não indicava a distância.', 'Sua mãe sorri. “Você conferiu o caminho inteiro, passo a passo.”', 'Ir para a aula',
      'Você põe uma borracha junto ao ladrilho 2 para marcar a partida. Anda um ladrilho por vez e chega ao ladrilho 5 em três passos.', 'Você põe a borracha no ladrilho 4 e repete. O carrinho chega ao ladrilho 7 em três passos. Os dois trajetos têm a mesma distância.', 'Sua mãe concorda. “Com a borracha, você sabia sempre onde era a partida.”', 'Ir para a aula',
    ],
  },
);
