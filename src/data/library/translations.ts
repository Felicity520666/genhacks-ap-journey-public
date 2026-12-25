import type { LocaleCode } from '../../i18n/types';
import type { BookId } from './catalog';

type BookText = { title: string; summary: string; studyNote: string; links: { label: string }[] };
type Text = readonly [title: string, summary: string, studyNote: string, ...links: string[]];
function books(map: Text, archive: Text, workbook: Text, textbook: Text, khan: Text, lamar: Text): Record<BookId, BookText> {
  const read = ([title, summary, studyNote, ...labels]: Text): BookText => ({title, summary, studyNote, links: labels.map(label => ({ label }))});
  return {
    'ap-ab-course-map': read(map), 'ap-ab-frq-archive': read(archive), 'ap-ab-2025-frq-workbook': read(workbook),
    'openstax-calculus': read(textbook), 'khan-ap-ab': read(khan), 'lamar-calc-i-practice': read(lamar),
  };
}

export const bookTranslations: Record<Exclude<LocaleCode, 'en' | 'zh-CN'>, Record<BookId, BookText>> = {
  'zh-TW': books(
    ['College Board · AP 微積分 AB 課程地圖', '從官方課程頁了解各單元怎麼銜接，再挑一個主題作為今天的練習。', '如果會微分，卻不太會解釋導數在題目中的意思，可以先複習微分的應用。', '開啟官方課程與課綱'],
    ['College Board · 歷屆公開非選擇題', '在 AP Central 找到歷屆公開的非選擇題、評分指引，以及可查閱的學生作答範例。', '先獨立做一題，把列式和理由寫完，再對照評分指引。', '瀏覽歷屆公開非選擇題'],
    ['2025 年非選擇題練習冊 · 變化率、面積與體積', '第 1 題用模型描述入侵植物的擴散，並比較不同的變化率。第 2 題從兩條曲線之間的面積出發，建立求體積的算式。', '做第 1 題前，先寫清楚要求的是哪個量。第 2 題先畫一片截面、標出尺寸，再列積分式。', '開啟 2025 年官方試題', '開啟 2025 年官方評分指引', '查看第 1 題學生作答範例'],
    ['OpenStax · 極限與微積分基本定理', '從教科書的兩個部分入手，認識極限，以及導數與定積分的關聯。', '分清楚兩種做法：對累積函數微分，以及用反導函數算定積分。', '閱讀極限章節', '閱讀微積分基本定理'],
    ['Khan Academy · AP 微積分 AB', '依照單元複習，從極限到積分的應用都有講解和練習。', '遇到不熟悉的主題，先看一節課並做完練習，再試綜合題。', '開啟 AP 微積分 AB 課程'],
    ['Paul’s Online Math Notes · 微積分 I 專題練習', '依主題找練習題，並到各題頁面查看解題過程。', '打開解答前先寫出自己的第一步，再比較兩種解法怎麼開始。', '瀏覽微積分 I 練習題']),
  ja: books(
    ['College Board · AP 微積分 AB のコース案内', '公式ページで各単元のつながりを確認し、今日取り組むテーマを一つ選びましょう。', '微分の計算はできても意味の説明が難しいときは、微分の応用を復習しましょう。', '公式コースと学習範囲を開く'],
    ['College Board · 記述式の過去問題', 'AP Central では公開済みの記述式問題、採点基準、公開されている生徒の解答例を確認できます。', 'まず一問だけ解きましょう。採点基準を見る前に、式と理由を書きます。', '公開済みの記述式問題を見る'],
    ['2025年 記述式ワークブック · 変化率・面積・体積', '第1問は外来植物の広がりをモデル化し、異なる変化率を比べます。第2問は二つの曲線に挟まれた領域から体積の式を立てます。', '第1問では最初に求める量を明確にします。第2問では断面を描き、寸法を確認してから積分します。', '2025年の公式問題を開く', '2025年の公式採点基準を開く', '第1問の生徒の解答例を開く'],
    ['OpenStax · 極限と微積分学の基本定理', '教科書の二つの章から、極限と導関数・定積分のつながりを学べます。', '累積を表す関数を微分することと、原始関数で定積分を求めることを区別しましょう。', '極限の章を読む', '微積分学の基本定理を読む'],
    ['Khan Academy · AP 微積分 AB', '極限から積分の応用まで、単元ごとの解説と演習で復習しましょう。', '苦手なテーマは、総合問題に進む前に一つの解説と対応する演習で確認しましょう。', 'AP 微積分 AB コースを開く'],
    ['Paul’s Online Math Notes · 微積分 I の演習', 'テーマ別に演習を探せます。各問題のページで解き方を確認できます。', '解答を開く前に自分の最初の一手を書き、解き始め方を比べましょう。', '微積分 I の演習を探す']),
  ko: books(
    ['College Board · AP 미적분 AB 과정 안내', '공식 과정 페이지에서 단원의 연결을 살펴본 다음, 오늘 공부할 주제 하나를 고르세요.', '도함수를 계산할 수 있어도 문제 속 의미를 설명하기 어렵다면 미분의 응용을 복습하세요.', '공식 과정과 교육과정 열기'],
    ['College Board · 공개 서술형 기출 자료', 'AP Central에서 공개 서술형 문제, 채점 기준, 공개된 학생 답안 예시를 찾아보세요.', '한 문제부터 풀어 보세요. 채점 기준을 확인하기 전에 식과 근거를 적으세요.', '공개 서술형 문제 둘러보기'],
    ['2025 서술형 연습책 · 변화율, 넓이와 부피', '1번은 외래 식물의 확산을 모델로 나타내고 여러 변화율을 비교합니다. 2번은 두 곡선 사이의 영역에서 부피를 구하는 식을 세웁니다.', '1번은 구할 양부터 적으세요. 2번은 단면을 그리고 크기를 표시한 다음 적분하세요.', '2025 공식 문제 열기', '2025 공식 채점 기준 열기', '1번 학생 답안 예시 보기'],
    ['OpenStax · 극한과 미적분학의 기본정리', '교재의 두 부분에서 극한과 도함수·정적분의 관계를 알아보세요.', '누적 함수를 미분하는 일과 원시함수로 정적분을 계산하는 일을 구분하세요.', '극한 단원 읽기', '미적분학의 기본정리 읽기'],
    ['Khan Academy · AP 미적분 AB', '극한부터 적분의 응용까지 단원별 설명과 연습 문제로 복습하세요.', '낯선 주제는 종합 문제에 앞서 강의 하나와 관련 연습을 해 보세요.', 'AP 미적분 AB 과정 열기'],
    ['Paul’s Online Math Notes · 미적분 I 연습', '주제별 연습 문제를 찾아보세요. 각 문제 페이지에는 풀이가 있습니다.', '풀이를 열기 전에 첫 단계를 적고, 각 방법이 어떻게 시작하는지 비교하세요.', '미적분 I 연습 문제 보기']),
  ar: books(
    ['College Board · خريطة مقرر AP للتفاضل والتكامل AB', 'تعرّف إلى ترابط الوحدات في صفحة المقرر الرسمية، ثم اختر موضوعًا واحدًا لدراسة اليوم.', 'إذا كنت تحسب المشتقة لكن يصعب عليك تفسير معناها في المسألة، فراجع تطبيقات التفاضل.', 'افتح المقرر والإطار الرسميين'],
    ['College Board · أرشيف أسئلة الإجابة الحرة', 'يضم AP Central أسئلة الإجابة الحرة المنشورة، وإرشادات التصحيح، ونماذج الإجابات المتاحة.', 'ابدأ بسؤال واحد. اكتب خطوات الإعداد والتبرير قبل أن تطّلع على دليل التصحيح.', 'تصفّح الأسئلة المنشورة'],
    ['دفتر أسئلة 2025 · المعدلات والمساحة والحجم', 'يقدّم السؤال الأول نموذجًا لانتشار نبات غازٍ ويقارن معدلات التغيّر. ويستخدم الثاني المنطقة بين منحنيين لإعداد حساب الحجم.', 'في الأول، حدّد الكمية المطلوبة قبل الحساب. وفي الثاني، ارسم مقطعًا وحدّد أبعاده قبل التكامل.', 'افتح أسئلة 2025 الرسمية', 'افتح إرشادات تصحيح 2025 الرسمية', 'افتح نماذج إجابات الطلاب للسؤال الأول'],
    ['OpenStax · النهايات والنظرية الأساسية للتفاضل والتكامل', 'ابدأ بقسمين من الكتاب لفهم النهايات والعلاقة بين المشتقات والتكاملات المحددة.', 'ميّز بين اشتقاق دالة تراكم واستخدام دالة أصلية لحساب تكامل محدد.', 'اقرأ فصل النهايات', 'اقرأ النظرية الأساسية للتفاضل والتكامل'],
    ['Khan Academy · مقرر AP للتفاضل والتكامل AB', 'راجع وحدة بعينها عبر شروح وتدريبات تبدأ بالنهايات وتصل إلى تطبيقات التكامل.', 'عند مواجهة موضوع جديد، راجع درسًا وجرّب تدريبه قبل الانتقال إلى مسألة تجمع أكثر من موضوع.', 'افتح مقرر AP للتفاضل والتكامل AB'],
    ['Paul’s Online Math Notes · تمارين التفاضل والتكامل I', 'اعثر على تمارين مرتبة حسب الموضوع، مع حلول مفصلة في صفحات المسائل.', 'اكتب خطوتك الأولى قبل فتح الحل وقارن بين الطريقتين.', 'تصفّح تمارين التفاضل والتكامل I']),
  hi: books(
    ['College Board · AP कैलकुलस AB का पाठ्यक्रम', 'आधिकारिक पृष्ठ पर देखें कि इकाइयाँ कैसे जुड़ती हैं, फिर आज पढ़ने के लिए एक विषय चुनें।', 'अगर अवकलज निकाल लेते हैं लेकिन सवाल में उसका अर्थ समझाना कठिन है, तो अवकलन के अनुप्रयोग दोहराएँ।', 'आधिकारिक पाठ्यक्रम और रूपरेखा खोलें'],
    ['College Board · जारी किए गए लिखित प्रश्न', 'AP Central पर जारी लिखित प्रश्न, अंकन दिशानिर्देश और उपलब्ध छात्र उत्तरों के नमूने खोजें।', 'पहले एक सवाल चुनें। अंकन गाइड देखने से पहले गणना की रूपरेखा और तर्क लिखें।', 'जारी किए गए प्रश्न देखें'],
    ['2025 लिखित प्रश्न अभ्यासपुस्तिका · दर, क्षेत्रफल और आयतन', 'पहले प्रश्न में आक्रामक पौधे का फैलाव और परिवर्तन की अलग-अलग दरें हैं। दूसरे में दो वक्रों के बीच के क्षेत्र से आयतन का व्यंजक बनाना है।', 'पहले सवाल में गणना से पहले राशि का नाम लिखें। दूसरे में एक अनुप्रस्थ काट बनाएँ और समाकल लगाने से पहले उसके आयाम लिखें।', '2025 के आधिकारिक प्रश्न खोलें', '2025 के आधिकारिक अंकन दिशानिर्देश खोलें', 'प्रश्न 1 के छात्र उत्तरों के नमूने खोलें'],
    ['OpenStax · सीमाएँ और कैलकुलस का मूल प्रमेय', 'पाठ्यपुस्तक के इन दो हिस्सों से सीमाएँ और अवकलज व निश्चित समाकल के बीच का संबंध समझें।', 'संचय फलन का अवकलज निकालना और प्रतिअवकलज से निश्चित समाकल निकालना अलग काम हैं।', 'सीमाओं का अध्याय पढ़ें', 'कैलकुलस का मूल प्रमेय पढ़ें'],
    ['Khan Academy · AP कैलकुलस AB', 'सीमाओं से समाकलन के अनुप्रयोगों तक, इकाई के अनुसार पाठ और अभ्यास देखें।', 'अनजान विषय में मिश्रित सवाल से पहले एक पाठ पढ़ें और उसका अभ्यास करें।', 'AP कैलकुलस AB पाठ्यक्रम खोलें'],
    ['Paul’s Online Math Notes · कैलकुलस I अभ्यास', 'विषय के हिसाब से सवाल चुनें। हर सवाल के पृष्ठ पर उसका हल मिल सकता है।', 'हल खोलने से पहले अपना पहला कदम लिखें, फिर दोनों तरीकों की शुरुआत की तुलना करें।', 'कैलकुलस I के अभ्यास देखें']),
  fr: books(
    ['College Board · Plan du cours AP Calculus AB', 'Sur la page officielle, regarde comment les unités s’articulent, puis choisis un sujet pour ta séance.', 'Si tu sais calculer une dérivée mais que tu hésites à expliquer son sens dans un problème, révise les applications de la dérivation.', 'Ouvrir le cours officiel et son programme'],
    ['College Board · Annales des questions à réponse libre', 'AP Central réunit les questions publiées, les barèmes et les exemples de copies accessibles.', 'Commence par une seule question. Écris la démarche et sa justification avant de consulter le barème.', 'Parcourir les questions publiées'],
    ['Cahier d’exercices 2025 · Taux de variation, aire et volume', 'La question 1 modélise la propagation d’une plante envahissante et compare des taux de variation. La question 2 part de l’aire entre deux courbes pour établir des expressions de volume.', 'Dans la question 1, nomme la grandeur cherchée avant de poser le calcul. Dans la question 2, dessine une section et note ses dimensions avant d’intégrer.', 'Ouvrir les sujets officiels 2025', 'Ouvrir les barèmes officiels 2025', 'Voir les exemples de copies pour la question 1'],
    ['OpenStax · Limites et théorème fondamental de l’analyse', 'Deux sections du manuel pour comprendre les limites et le lien entre dérivées et intégrales définies.', 'Distingue la dérivation d’une fonction d’accumulation du calcul d’une intégrale définie à l’aide d’une primitive.', 'Lire le chapitre sur les limites', 'Lire le théorème fondamental de l’analyse'],
    ['Khan Academy · Cours AP Calculus AB', 'Révise une unité à la fois avec des cours et des exercices, des limites aux applications de l’intégration.', 'Quand un sujet te paraît nouveau, suis une leçon et fais son exercice avant d’aborder un problème de synthèse.', 'Ouvrir le cours AP Calculus AB'],
    ['Paul’s Online Math Notes · Exercices de calcul différentiel et intégral I', 'Trouve des exercices par thème. Les corrigés détaillés sont disponibles sur les pages des problèmes.', 'Écris ta première étape avant d’ouvrir le corrigé et compare les deux démarches.', 'Parcourir les exercices de calcul différentiel et intégral I']),
  de: books(
    ['College Board · Kursübersicht zu AP Calculus AB', 'Schau auf der offiziellen Kursseite nach, wie die Einheiten zusammenhängen, und wähle ein Thema für heute.', 'Wenn du eine Ableitung berechnen kannst, aber ihre Bedeutung in einer Aufgabe schwer erklären kannst, wiederhole die Anwendungen der Ableitung.', 'Offiziellen Kurs und Rahmenplan öffnen'],
    ['College Board · Archiv veröffentlichter Aufgaben mit freier Antwort', 'Auf AP Central findest du veröffentlichte Aufgaben, Bewertungsrichtlinien und verfügbare Beispiele von Schülerlösungen.', 'Beginne mit einer Aufgabe. Schreibe Ansatz und Begründung auf, bevor du die Bewertungshilfe ansiehst.', 'Veröffentlichte Aufgaben ansehen'],
    ['Aufgabenheft 2025 · Änderungsraten, Flächen und Volumen', 'Aufgabe 1 modelliert die Ausbreitung einer invasiven Pflanze und vergleicht Änderungsraten. Aufgabe 2 nutzt Flächen zwischen Kurven, um Volumenansätze zu entwickeln.', 'Benenne in Aufgabe 1 zuerst die gesuchte Größe. Zeichne in Aufgabe 2 einen Querschnitt und beschrifte seine Maße, bevor du integrierst.', 'Offizielle Aufgaben 2025 öffnen', 'Offizielle Bewertungsrichtlinien 2025 öffnen', 'Schülerlösungen zu Aufgabe 1 ansehen'],
    ['OpenStax · Grenzwerte und Hauptsatz der Differential- und Integralrechnung', 'Zwei Lehrbuchabschnitte erklären Grenzwerte und zeigen den Zusammenhang von Ableitungen und bestimmten Integralen.', 'Unterscheide das Ableiten einer Integralfunktion vom Berechnen eines bestimmten Integrals mit einer Stammfunktion.', 'Kapitel über Grenzwerte lesen', 'Hauptsatz lesen'],
    ['Khan Academy · AP Calculus AB', 'Wiederhole einzelne Einheiten mit Lektionen und Aufgaben, von Grenzwerten bis zu Integralanwendungen.', 'Sieh dir bei einem neuen Thema erst eine Lektion an und bearbeite die passende Übung, bevor du mehrere Themen kombinierst.', 'Kurs AP Calculus AB öffnen'],
    ['Paul’s Online Math Notes · Analysis-I-Übungen', 'Finde Übungen nach Thema. Die ausführlichen Lösungen stehen auf den jeweiligen Aufgabenseiten.', 'Schreib zuerst deinen eigenen Ansatz auf. Vergleiche dann, wie die Musterlösung beginnt.', 'Analysis-I-Übungen ansehen']),
  es: books(
    ['College Board · Mapa del curso AP de Cálculo AB', 'Consulta la página oficial para ver cómo se relacionan las unidades y elige un tema para estudiar hoy.', 'Si sabes calcular una derivada pero te cuesta explicar su significado en un problema, repasa las aplicaciones de la derivación.', 'Abrir el curso y el programa oficiales'],
    ['College Board · Archivo de preguntas de respuesta libre', 'Busca en AP Central las preguntas de respuesta libre publicadas, las pautas de puntuación y los ejemplos disponibles.', 'Empieza por una pregunta. Escribe el planteamiento y la justificación antes de consultar la pauta.', 'Explorar las preguntas publicadas'],
    ['Cuaderno de 2025 · Tasas, área y volumen', 'La primera pregunta modela la expansión de una planta invasora y compara tasas de cambio. La segunda parte del área entre dos curvas para plantear cálculos de volumen.', 'En la primera, identifica la cantidad que buscas antes de empezar los cálculos. En la segunda, dibuja una sección y señala sus dimensiones antes de integrar.', 'Abrir las preguntas oficiales de 2025', 'Abrir las pautas oficiales de puntuación de 2025', 'Ver ejemplos de respuesta a la pregunta 1'],
    ['OpenStax · Límites y teorema fundamental del cálculo', 'Dos secciones del libro para comprender los límites y la relación entre derivadas e integrales definidas.', 'Distingue entre derivar una función de acumulación y usar una antiderivada para calcular una integral definida.', 'Leer el capítulo de límites', 'Leer el teorema fundamental del cálculo'],
    ['Khan Academy · AP Cálculo AB', 'Repasa una unidad con lecciones y ejercicios, desde límites hasta aplicaciones de la integración.', 'Si un tema te resulta nuevo, repasa una lección y haz su ejercicio antes de intentar un problema mixto.', 'Abrir el curso AP de Cálculo AB'],
    ['Paul’s Online Math Notes · Ejercicios de Cálculo I', 'Encuentra ejercicios por tema. Las soluciones desarrolladas están en las páginas de los problemas.', 'Escribe tu primer paso antes de abrir la solución y compara cómo empieza cada método.', 'Explorar los ejercicios de Cálculo I']),
  'pt-BR': books(
    ['College Board · Mapa do curso AP de Cálculo AB', 'Consulte a página oficial para ver como as unidades se conectam. Escolha um tema para estudar hoje.', 'Se você sabe calcular uma derivada, mas tem dificuldade para explicar o que ela representa, revise as aplicações da derivação.', 'Abrir o curso e o programa oficiais'],
    ['College Board · Arquivo de questões discursivas', 'Encontre no AP Central questões discursivas divulgadas, critérios de correção e exemplos disponíveis de respostas de estudantes.', 'Comece por uma questão. Escreva como pretende resolvê-la e justifique o raciocínio antes de consultar os critérios.', 'Ver as questões divulgadas'],
    ['Caderno de questões de 2025 · Taxas, área e volume', 'A primeira questão modela a propagação de uma planta invasora e compara taxas de variação. A segunda usa a área entre duas curvas para montar expressões de volume.', 'Na primeira questão, identifique a grandeza procurada antes de montar o cálculo. Na segunda, desenhe uma seção e anote suas dimensões antes de integrar.', 'Abrir as questões oficiais de 2025', 'Abrir os critérios oficiais de correção de 2025', 'Ver exemplos de respostas à questão 1'],
    ['OpenStax · Limites e teorema fundamental do cálculo', 'Duas seções do livro para entender os limites e a relação entre derivadas e integrais definidas.', 'Diferencie derivar uma função de acumulação de calcular uma integral definida usando uma primitiva.', 'Ler o capítulo sobre limites', 'Ler o teorema fundamental do cálculo'],
    ['Khan Academy · AP Cálculo AB', 'Revise uma unidade com aulas e exercícios, dos limites às aplicações da integração.', 'Se o tema for novo, veja uma aula e faça o exercício correspondente antes de tentar um problema misto.', 'Abrir o curso AP de Cálculo AB'],
    ['Paul’s Online Math Notes · Exercícios de Cálculo I', 'Encontre exercícios por assunto. As resoluções detalhadas ficam nas páginas dos problemas.', 'Escreva seu primeiro passo antes de abrir a resolução. Compare como cada método começa.', 'Ver os exercícios de Cálculo I']),
};
