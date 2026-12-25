import type { LocaleCode } from '../i18n/types';

export type RateRepresentation = 'graph' | 'table' | 'equation' | 'real-world' | 'sign-analysis' | 'unequal-intervals';
export interface RateQuestionText { prompt: string; options: string[]; explanation: string; hint: string; accessibleDescription: string }
export interface RateQuestion {
  id: string; representation: RateRepresentation; correctOption: number; apUnit: 2; apTopic: string;
  text: Record<LocaleCode, RateQuestionText>;
  table?: { headers: string[]; rows: string[][]; captionKey: string };
}

const L = (en: RateQuestionText, translations: Partial<Record<Exclude<LocaleCode, 'en'>, RateQuestionText>>): Record<LocaleCode, RateQuestionText> => ({ en, ...translations } as Record<LocaleCode, RateQuestionText>);
const tx = (prompt:string, options:string[], explanation:string, hint:string, accessibleDescription:string):RateQuestionText => ({prompt,options,explanation,hint,accessibleDescription});

export const RATE_DETECTIVE_QUESTIONS: RateQuestion[] = [
  { id:'rd-graph-average-rate', representation:'graph', correctOption:1, apUnit:2, apTopic:'Average rate of change and secant slopes', text:L(
    tx('Which interval has the greatest average rate of change?',['Interval A','Interval B','Interval C'],'A: (3−1)/(2−0)=1; B: (8−3)/(4−2)=2.5; C: (9−8)/(6−4)=0.5. Interval B is greatest.','Use change in y divided by change in x for each interval.','The graph contains the points (0,1), (2,3), (4,8), and (6,9). Interval A runs from x=0 to 2, B from x=2 to 4, and C from x=4 to 6.'), {
      es:tx('¿Qué intervalo tiene la mayor tasa de cambio promedio?',['Intervalo A','Intervalo B','Intervalo C'],'A: (3−1)/(2−0)=1; B: (8−3)/(4−2)=2,5; C: (9−8)/(6−4)=0,5. B es el mayor.','Divide el cambio en y entre el cambio en x.','Puntos: (0,1), (2,3), (4,8) y (6,9). A va de x=0 a 2, B de 2 a 4 y C de 4 a 6.'),
      fr:tx('Quel intervalle a le plus grand taux de variation moyen ?',['Intervalle A','Intervalle B','Intervalle C'],'A : (3−1)/(2−0)=1 ; B : (8−3)/(4−2)=2,5 ; C : (9−8)/(6−4)=0,5. B est maximal.','Divise la variation de y par celle de x.','Points : (0,1), (2,3), (4,8), (6,9). A va de x=0 à 2, B de 2 à 4, C de 4 à 6.'),
      de:tx('Welches Intervall hat die größte mittlere Änderungsrate?',['Intervall A','Intervall B','Intervall C'],'A: (3−1)/(2−0)=1; B: (8−3)/(4−2)=2,5; C: (9−8)/(6−4)=0,5. B ist am größten.','Teile die Änderung von y durch die Änderung von x.','Punkte: (0,1), (2,3), (4,8), (6,9). A: x=0 bis 2, B: 2 bis 4, C: 4 bis 6.'),
      'pt-BR':tx('Qual intervalo tem a maior taxa média de variação?',['Intervalo A','Intervalo B','Intervalo C'],'A: (3−1)/(2−0)=1; B: (8−3)/(4−2)=2,5; C: (9−8)/(6−4)=0,5. B é a maior.','Divida a variação de y pela de x.','Pontos: (0,1), (2,3), (4,8), (6,9). A vai de x=0 a 2, B de 2 a 4 e C de 4 a 6.'),
      hi:tx('किस अंतराल की औसत परिवर्तन दर सबसे अधिक है?',['अंतराल A','अंतराल B','अंतराल C'],'A: (3−1)/(2−0)=1; B: (8−3)/(4−2)=2.5; C: (9−8)/(6−4)=0.5। B सबसे अधिक है।','y का बदलाव x के बदलाव से भाग दें।','बिंदु (0,1), (2,3), (4,8), (6,9) हैं। A: x=0 से 2, B: 2 से 4, C: 4 से 6।'),
      ko:tx('평균변화율이 가장 큰 구간은?',['구간 A','구간 B','구간 C'],'A: (3−1)/(2−0)=1, B: (8−3)/(4−2)=2.5, C: (9−8)/(6−4)=0.5. B가 가장 큽니다.','y의 변화량을 x의 변화량으로 나누세요.','점은 (0,1), (2,3), (4,8), (6,9)입니다. A는 x=0~2, B는 2~4, C는 4~6입니다.'),
      ja:tx('平均変化率が最も大きい区間はどれですか？',['区間 A','区間 B','区間 C'],'A: (3−1)/(2−0)=1、B: (8−3)/(4−2)=2.5、C: (9−8)/(6−4)=0.5。B が最大です。','y の変化量を x の変化量で割ります。','点は (0,1)、(2,3)、(4,8)、(6,9)。A は x=0〜2、B は2〜4、C は4〜6です。'),
      'zh-CN':tx('哪个区间的平均变化率最大？',['区间 A','区间 B','区间 C'],'A：(3−1)/(2−0)=1；B：(8−3)/(4−2)=2.5；C：(9−8)/(6−4)=0.5。B 最大。','用 y 的变化量除以 x 的变化量。','点为 (0,1)、(2,3)、(4,8)、(6,9)。A 为 x=0 至2，B 为2至4，C 为4至6。'),
      'zh-TW':tx('哪個區間的平均變化率最大？',['區間 A','區間 B','區間 C'],'A：(3−1)/(2−0)=1；B：(8−3)/(4−2)=2.5；C：(9−8)/(6−4)=0.5。B 最大。','用 y 的變化量除以 x 的變化量。','點為 (0,1)、(2,3)、(4,8)、(6,9)。A 為 x=0 至2，B 為2至4，C 為4至6。'),
      ar:tx('أي فترة لها أكبر متوسط لمعدل التغير؟',['الفترة A','الفترة B','الفترة C'],'A: ‏(3−1)/(2−0)=1؛ B: ‏(8−3)/(4−2)=2.5؛ C: ‏(9−8)/(6−4)=0.5. الفترة B هي الأكبر.','اقسم التغير في y على التغير في x.','النقاط هي (0,1) و(2,3) و(4,8) و(6,9). تمتد A من x=0 إلى 2، وB من 2 إلى 4، وC من 4 إلى 6.')
    }) },
  { id:'rd-table-average-rate', representation:'table', correctOption:2, apUnit:2, apTopic:'Average rate from a table', table:{headers:['x','f(x)'],rows:[['0','1'],['2','7'],['5','10']],captionKey:'table'}, text:L(
    tx('Using the table, what is the average rate of change from x=0 to x=5?',['1.2','1.5','1.8','2'],'(10−1)/(5−0)=9/5=1.8.','Use only the two endpoint rows.','A table lists x values 0, 2, 5 and corresponding f(x) values 1, 7, 10.'), localized('table')) },
  { id:'rd-equation-average-rate', representation:'equation', correctOption:1, apUnit:2, apTopic:'Average rate from a formula', text:L(
    tx('For f(x)=x²−3x+2, what is the average rate of change from x=1 to x=4?',['1','2','3','6'],'f(1)=0 and f(4)=6, so (6−0)/(4−1)=2.','Evaluate the function at both endpoints first.','The function is f of x equals x squared minus 3x plus 2, on the interval from 1 to 4.'), localized('equation')) },
  { id:'rd-context-units', representation:'real-world', correctOption:2, apUnit:2, apTopic:'Average rate with units', text:L(
    tx('A tank holds 120 L at 2 minutes and 192 L at 8 minutes. What is the average fill rate?',['9 L/min','10 L/min','12 L/min','36 L/min'],'(192−120)/(8−2)=72/6=12 L/min.','Subtract volumes and divide by elapsed time.','A tank changes from 120 liters at 2 minutes to 192 liters at 8 minutes.'), localized('context')) },
  { id:'rd-rate-signs', representation:'sign-analysis', correctOption:0, apUnit:2, apTopic:'Signs of average rates', table:{headers:['','(x₁, y₁)','(x₂, y₂)'],rows:[['A','(−3, 4)','(−1, 0)'],['B','(−1, 0)','(1, 0)'],['C','(1, 0)','(4, 6)']],captionKey:'signs'}, text:L(
    tx('Which statement correctly describes the signs of the three average rates?',['A negative, B zero, C positive','A zero, B positive, C negative','All three positive','All three zero'],'A: (0−4)/(−1−(−3))=−2; B: (0−0)/(1−(−1))=0; C: (6−0)/(4−1)=2.','Compare whether y falls, stays level, or rises.','Interval endpoints are A: (−3,4) to (−1,0), B: (−1,0) to (1,0), and C: (1,0) to (4,6).'), localized('signs')) },
  { id:'rd-unequal-secants', representation:'unequal-intervals', correctOption:0, apUnit:2, apTopic:'Secant slopes over unequal intervals', table:{headers:['','(x, y)'],rows:[['P','(0, 2)'],['Q','(1, 5)'],['R','(5, 13)'],['S','(8, 10)']],captionKey:'unequal'}, text:L(
    tx('The intervals have unequal widths. Which secant slope is greatest?',['A: P to Q','B: Q to R','C: R to S'],'A: (5−2)/(1−0)=3; B: (13−5)/(5−1)=2; C: (10−13)/(8−5)=−1. A is greatest.','Divide by each interval’s own width; do not compare vertical change alone.','Points are P(0,2), Q(1,5), R(5,13), and S(8,10). Interval A joins P to Q, B joins Q to R, and C joins R to S.'), localized('unequal')) },
];

function localized(kind: 'table'|'equation'|'context'|'signs'|'unequal'): Partial<Record<Exclude<LocaleCode,'en'>, RateQuestionText>> {
  const simple: Record<typeof kind, Record<Exclude<LocaleCode,'en'>, RateQuestionText>> = {
    table: makeSet('table'), equation: makeSet('equation'), context: makeSet('context'), signs: makeSet('signs'), unequal: makeSet('unequal'),
  };
  return simple[kind];
}

function makeSet(kind:'table'|'equation'|'context'|'signs'|'unequal'): Record<Exclude<LocaleCode,'en'>, RateQuestionText> {
  const data = {
    table: {
      prompt:['Usando la tabla, ¿cuál es la tasa promedio de x=0 a x=5?','D’après le tableau, quel est le taux moyen de x=0 à x=5 ?','Wie groß ist laut Tabelle die mittlere Änderungsrate von x=0 bis x=5?','Pela tabela, qual é a taxa média de x=0 a x=5?','तालिका से x=0 से x=5 की औसत दर क्या है?','표에서 x=0부터 x=5까지의 평균변화율은?','表から x=0 から x=5 の平均変化率は？','根据表格，x=0 到 x=5 的平均变化率是多少？','根據表格，x=0 到 x=5 的平均變化率是多少？','باستخدام الجدول، ما متوسط معدل التغير من x=0 إلى x=5؟'], options:['1.2|1.5|1.8|2'], explanation:'(10−1)/(5−0)=9/5=1.8.', hint:['Usa solo las filas de los extremos.','Utilise seulement les deux lignes extrêmes.','Nutze nur die beiden Endzeilen.','Use apenas as linhas dos extremos.','केवल दोनों अंतिम पंक्तियाँ लें।','두 끝점 행만 사용하세요.','両端の行だけを使います。','只使用两个端点行。','只使用兩個端點列。','استخدم صفّي نقطتي النهاية فقط.'], desc:'x: 0, 2, 5; f(x): 1, 7, 10.'
    },
    equation: { prompt:['Para f(x)=x²−3x+2, ¿cuál es la tasa promedio de x=1 a x=4?','Pour f(x)=x²−3x+2, quel est le taux moyen de x=1 à x=4 ?','Für f(x)=x²−3x+2: mittlere Änderungsrate von x=1 bis x=4?','Para f(x)=x²−3x+2, qual é a taxa média de x=1 a x=4?','f(x)=x²−3x+2 के लिए x=1 से x=4 की औसत दर?','f(x)=x²−3x+2에서 x=1부터 x=4까지의 평균변화율은?','f(x)=x²−3x+2 の x=1 から x=4 の平均変化率は？','对 f(x)=x²−3x+2，x=1 到 x=4 的平均变化率是多少？','對 f(x)=x²−3x+2，x=1 到 x=4 的平均變化率是多少？','للدالة f(x)=x²−3x+2، ما متوسط المعدل من x=1 إلى x=4؟'], options:['1|2|3|6'], explanation:'f(1)=0; f(4)=6; (6−0)/(4−1)=2.', hint:['Evalúa primero ambos extremos.','Calcule d’abord les deux extrémités.','Berechne zuerst beide Endwerte.','Calcule primeiro os dois extremos.','पहले दोनों सिरों पर फलन निकालें।','먼저 두 끝점의 함수값을 구하세요.','まず両端の関数値を求めます。','先求两个端点的函数值。','先求兩個端點的函數值。','احسب قيمة الدالة عند الطرفين أولًا.'], desc:'f(x)=x²−3x+2; [1,4].' },
    context: { prompt:['Un tanque tiene 120 L a los 2 min y 192 L a los 8 min. ¿Tasa media?','Un réservoir contient 120 L à 2 min et 192 L à 8 min. Taux moyen ?','Ein Tank enthält nach 2 min 120 L und nach 8 min 192 L. Mittlere Rate?','Um tanque tem 120 L em 2 min e 192 L em 8 min. Taxa média?','टंकी में 2 मिनट पर 120 L और 8 मिनट पर 192 L है। औसत दर?','탱크가 2분에 120 L, 8분에 192 L입니다. 평균 유입률은?','タンクは2分で120 L、8分で192 L。平均注水率は？','水箱在2分钟时有120 L，8分钟时有192 L。平均注水率？','水箱在2分鐘時有120 L，8分鐘時有192 L。平均注水率？','يحتوي خزان على 120 لترًا عند دقيقتين و192 لترًا عند 8 دقائق. ما المعدل؟'], options:['9 L/min|10 L/min|12 L/min|36 L/min'], explanation:'(192−120)/(8−2)=72/6=12 L/min.', hint:['Resta volúmenes y divide por el tiempo.','Soustrais les volumes puis divise par le temps.','Volumendifferenz durch Zeitdifferenz.','Subtraia os volumes e divida pelo tempo.','आयतन का अंतर समय के अंतर से भाग दें।','부피 변화량을 시간 변화량으로 나누세요.','体積の差を時間の差で割ります。','用体积差除以时间差。','用體積差除以時間差。','اقسم فرق الحجم على الزمن المنقضي.'], desc:'120 L at 2 min; 192 L at 8 min.' },
    signs: { prompt:['¿Qué descripción de los signos es correcta?','Quelle description des signes est correcte ?','Welche Vorzeichenbeschreibung stimmt?','Qual descrição dos sinais está correta?','दरों के चिह्नों का सही वर्णन कौन-सा है?','세 평균변화율의 부호를 올바르게 설명한 것은?','3つの平均変化率の符号を正しく表すものは？','哪项正确描述三个平均变化率的符号？','哪項正確描述三個平均變化率的符號？','أي وصف لإشارات المعدلات الثلاثة صحيح؟'], options:['A negativa, B cero, C positiva|A cero, B positiva, C negativa|Todas positivas|Todas cero'], explanation:'A=−2; B=0; C=2.', hint:['Mira si y baja, queda igual o sube.','Observe si y baisse, reste stable ou monte.','Prüfe, ob y fällt, gleich bleibt oder steigt.','Veja se y cai, fica igual ou sobe.','देखें y घटता, समान रहता या बढ़ता है।','y가 감소, 일정, 증가하는지 보세요.','y が減少・一定・増加かを見ます。','判断 y 是下降、不变还是上升。','判斷 y 是下降、不變還是上升。','حدد هل تنخفض y أم تثبت أم ترتفع.'], desc:'A: (−3,4)→(−1,0); B: (−1,0)→(1,0); C: (1,0)→(4,6).' },
    unequal: { prompt:['Los intervalos tienen anchos distintos. ¿Qué pendiente secante es mayor?','Les intervalles ont des largeurs différentes. Quelle pente sécante est maximale ?','Die Intervalle sind verschieden breit. Welche Sekantensteigung ist am größten?','Os intervalos têm larguras diferentes. Qual inclinação secante é maior?','अंतरालों की चौड़ाई अलग है। सबसे बड़ी छेदक ढाल कौन-सी है?','구간 너비가 다릅니다. 가장 큰 할선 기울기는?','区間幅が異なります。最大の割線の傾きは？','区间宽度不同。哪条割线斜率最大？','區間寬度不同。哪條割線斜率最大？','الفترات مختلفة العرض. أي ميل قاطع هو الأكبر؟'], options:['A: P a Q|B: Q a R|C: R a S'], explanation:'A=3; B=2; C=−1. A.', hint:['Divide por el ancho de cada intervalo.','Divise par la largeur de chaque intervalle.','Teile durch die jeweilige Intervallbreite.','Divida pela largura de cada intervalo.','हर अंतराल की अपनी चौड़ाई से भाग दें।','각 구간의 너비로 나누세요.','各区間の幅で割ります。','分别除以各区间宽度。','分別除以各區間寬度。','اقسم على عرض كل فترة.'], desc:'P(0,2), Q(1,5), R(5,13), S(8,10); A=P–Q, B=Q–R, C=R–S.' }
  }[kind];
  const locales: Exclude<LocaleCode,'en'>[]=['es','fr','de','pt-BR','hi','ko','ja','zh-CN','zh-TW','ar'];
  const signOptions = [
    'A negativa, B cero, C positiva|A cero, B positiva, C negativa|Todas positivas|Todas cero',
    'A négatif, B nul, C positif|A nul, B positif, C négatif|Tous positifs|Tous nuls',
    'A negativ, B null, C positiv|A null, B positiv, C negativ|Alle positiv|Alle null',
    'A negativa, B zero, C positiva|A zero, B positiva, C negativa|Todas positivas|Todas zero',
    'A ऋणात्मक, B शून्य, C धनात्मक|A शून्य, B धनात्मक, C ऋणात्मक|सभी धनात्मक|सभी शून्य',
    'A 음수, B 0, C 양수|A 0, B 양수, C 음수|모두 양수|모두 0',
    'A は負、B は0、C は正|A は0、B は正、C は負|すべて正|すべて0',
    'A 负、B 为零、C 正|A 为零、B 正、C 负|全部为正|全部为零',
    'A 負、B 為零、C 正|A 為零、B 正、C 負|全部為正|全部為零',
    'A سالب، B صفر، C موجب|A صفر، B موجب، C سالب|كلها موجبة|كلها صفر',
  ];
  const contextDescriptions = [
    '120 L a los 2 min; 192 L a los 8 min.','120 L à 2 min ; 192 L à 8 min.','120 L nach 2 min; 192 L nach 8 min.','120 L em 2 min; 192 L em 8 min.','2 मिनट पर 120 L; 8 मिनट पर 192 L।','2분에 120 L, 8분에 192 L.','2分で120 L、8分で192 L。','2分钟时120 L；8分钟时192 L。','2分鐘時120 L；8分鐘時192 L。','120 لترًا عند دقيقتين؛ 192 لترًا عند 8 دقائق.',
  ];
  return Object.fromEntries(locales.map((locale,i)=>{
    const options = kind === 'signs' ? signOptions[i].split('|') : kind === 'unequal' ? ['A: P–Q','B: Q–R','C: R–S'] : data.options[0].split('|');
    const description = kind === 'context' ? contextDescriptions[i] : data.desc;
    return [locale,tx(data.prompt[i],options,data.explanation,data.hint[i],description)];
  })) as Record<Exclude<LocaleCode,'en'>,RateQuestionText>;
}
