import { copyByLocale } from '../i18n/copy';
import type { SaveGame } from '../types/save';
import { tutorPaid, TUTOR_SHIFTS } from './campusShop/catalog';
import { finalExamScore } from './finalExam';

export type LaterPath = 'research' | 'teaching' | 'community';

export function resolveLaterPath(save: SaveGame): LaterPath {
  const balanced = Math.max(0, Math.min(save.energy, 12));
  const tutoring = TUTOR_SHIFTS.filter(shift => tutorPaid(save, shift)).length;
  const exam = finalExamScore(save.finalExam.answers);
  const points: Record<LaterPath, number> = {
    research: 1.5 * save.knowledge + exam + (save.finalExam.reflection === 'practice' ? 4 : 0),
    teaching: save.knowledge / 2 + save.social + tutoring * 4 + (save.finalExam.reflection === 'share' ? 4 : 0),
    community: save.social + save.confidence + balanced + (save.finalExam.reflection === 'rest' ? 3 : 0),
  };
  return (Object.keys(points) as LaterPath[]).reduce((best, path) => points[path] > points[best] ? path : best, 'community');
}

export const AFTERWORD_COPY = copyByLocale(
  ['open','return','years','wall','dizzy','bedside','promise','researchTitle','research','teachingTitle','teaching','communityTitle','community','notebook','knowledge','energy','confidence','social'],
  {
    en: [
      'Epilogue: See what happened later', 'Return to the ending', 'Many years later…',
      'Through high school, Mom called before the hard weeks and asked what you had learned, not just how you scored. Now she rests a hand on the wall, her cane beside her, and smiles at the photos you brought home.',
      'Mom closes her eyes. “I’m a little dizzy,” she says softly.',
      'Later, when she wakes in bed, you take her hand. “Mom, I still remember how you helped me when I got stuck. You gave me time to figure out the next step.”',
      'Her grip is light, but she squeezes your fingers. “I’m glad you’ve learned to be that patient with other people, too.”',
      'A degree in mathematics', 'You graduated in mathematics and joined a research team. Now you invite new students to bring one question they haven’t been able to ask out loud.',
      'A degree in education', 'You earned a degree in education. In your classroom, students can bring a crossed-out solution and show where they got stuck before anyone tries to correct it.',
      'A place to learn after hours', 'You helped set up evening study sessions at the library. Over time, people who once came for help began staying to help the next person.',
      'The notebook from your admissions prep became a one-page guide you now leave for new learners.', 'Knowledge', 'Energy', 'Confidence', 'Social',
    ],
    'zh-CN': [
      '番外：后来呢？','返回结局','许多年后……',
      '上高中时，每逢难熬的一周，妈妈总会打电话问你最近学到了什么，也会听你讲那些没做出来的题。如今她一手撑着墙，拐杖就在旁边。看到你带回来的照片，她还是笑了。',
      '妈妈闭上眼，眉头轻轻皱了一下。“唉，有点头晕。”',
      '后来，妈妈在床上醒过来。你坐到她身旁，握住她的手。“妈，我还记得卡住的时候，你总会陪我慢慢找下一步。这些年，你帮了我好多。”',
      '她轻轻握了握你的手。“看到你也愿意这样耐心地陪别人，我很高兴。”',
      '数学学位', '你拿到数学学位，加入了一个研究团队。每次有新同学来，你会先请他们说出一个一直没敢问的问题。',
      '教育学学位', '你拿到教育学学位，成了一名老师。学生可以拿着划得乱糟糟的草稿来，先说说自己卡在哪里，再一起把那一步走通。',
      '图书馆的晚间学习桌', '你和邻居在图书馆办起晚间学习小组。后来，有些曾经来求助的人，会多留半小时，陪下一位来学习的人做完一道题。',
      '你把当年备考时在图书馆写的笔记整理成一页讲义，留给刚开始学习的人。', '知识','精力','自信','社交',
    ],
    'zh-TW': [
      '番外：後來呢？','返回結局','許多年後……',
      '讀高中時，每逢難熬的一週，媽媽總會打電話問你最近學到了什麼，也會聽你說那些解不出的題目。如今她一手撐著牆，拐杖就在旁邊。看著你帶回來的照片，她還是笑了。',
      '媽媽閉上眼，眉頭輕輕皺了一下。「唉，有點頭暈。」',
      '後來，媽媽在床上醒過來。你坐到她身旁，握住她的手。「媽，我還記得卡住的時候，你總會陪我慢慢找下一步。這些年，你幫了我好多。」',
      '她輕輕握了握你的手。「看到你也願意這樣耐心地陪別人，我很高興。」',
      '數學學位','你拿到數學學位，加入研究團隊。每次有新同學來，你會先請他們說出一個一直不敢問的問題。',
      '教育學學位','你拿到教育學學位，成了老師。學生可以拿著劃得亂糟糟的草稿，先說說自己卡在哪裡，再一起把那一步解開。',
      '圖書館的晚間學習桌','你和鄰居在圖書館辦起晚間學習小組。後來，有些曾來求助的人會多留半小時，陪下一位學員做完一道題。',
      '你把當年備考時在圖書館寫的筆記整理成一頁講義，留給剛開始學習的人。','知識','精力','自信','社交',
    ],
    es: [
      'Epílogo: Lo que pasó después','Volver al final','Muchos años después…',
      'En secundaria, mamá te llamaba en las semanas difíciles para saber qué habías aprendido. Ahora se apoya en la pared, con su bastón al lado, y sonríe al ver tus fotos.',
      'Mamá cierra los ojos. «Me estoy mareando un poco», dice en voz baja.',
      'Más tarde abre los ojos en la cama. Le tomas la mano. «Mamá, cuando me atascaba, siempre me dabas tiempo para encontrar el siguiente paso».',
      'Te aprieta suavemente los dedos. «Me alegra verte tener esa misma paciencia con otras personas».',
      'Un título en matemáticas','Te graduaste en matemáticas y te uniste a un equipo de investigación. Cuando llega alguien nuevo, le pides que haga una pregunta que nunca se atrevió a formular.',
      'Un título en educación','Te graduaste en educación. En tu aula, cualquiera puede mostrar un borrador lleno de tachones y explicar dónde se atascó.',
      'Una mesa de estudio nocturna','Ayudaste a organizar sesiones nocturnas en la biblioteca. Con el tiempo, quienes habían pedido ayuda empezaron a quedarse para acompañar a otros.',
      'Convertiste tus apuntes de ingreso en una hoja que dejas para quienes empiezan.','Conocimientos','Energía','Confianza','Sociabilidad',
    ],
    fr: [
      'Épilogue : Et après ?','Revenir à la fin','Bien des années plus tard…',
      'Au lycée, maman appelait pendant les semaines difficiles pour te demander ce que tu avais appris. Maintenant, elle s’appuie au mur, sa canne à côté d’elle, et sourit devant les photos.',
      'Maman ferme les yeux. « J’ai un peu la tête qui tourne », murmure-t-elle.',
      'Plus tard, elle ouvre les yeux dans son lit. Tu prends sa main. « Maman, chaque fois que je bloquais, tu me laissais le temps de trouver la prochaine étape. »',
      'Elle serre doucement tes doigts. « Je suis heureuse de te voir offrir la même patience aux autres. »',
      'Un diplôme en mathématiques','Après ton diplôme de maths, tu as rejoint une équipe de recherche. Tu invites chaque nouvelle recrue à poser une question qu’elle n’a jamais osé formuler.',
      'Un diplôme en sciences de l’éducation','Après ton diplôme, tu es devenu prof. On peut apporter un brouillon raturé dans ta classe et expliquer précisément où l’on a bloqué.',
      'Les soirées d’étude à la bibliothèque','Tu as aidé à organiser des séances du soir à la bibliothèque. Peu à peu, des personnes venues se faire aider sont restées pour accompagner les suivantes.',
      'Tes notes de préparation sont devenues une fiche que tu laisses aux personnes qui débutent.','Connaissances','Énergie','Confiance','Sociabilité',
    ],
    de: [
      'Epilog: Wie es weiterging','Zurück zum Ende','Viele Jahre später…',
      'In schwierigen Schulwochen rief Mama an und fragte, was du gelernt hattest. Jetzt stützt sie sich an der Wand ab. Ihr Gehstock steht neben ihr, und beim Blick auf deine Fotos lächelt sie.',
      'Mama schließt die Augen. „Mir ist ein bisschen schwindlig“, sagt sie leise.',
      'Später wacht sie im Bett auf. Du nimmst ihre Hand. „Mama, wenn ich nicht weiterwusste, hast du mir Zeit gelassen, den nächsten Schritt zu finden.“',
      'Sie drückt sanft deine Finger. „Es freut mich, dass du auch mit anderen so geduldig bist.“',
      'Ein Abschluss in Mathematik','Nach deinem Mathematikabschluss bist du in ein Forschungsteam eingestiegen. Neue Studierende bittest du zuerst, eine Frage zu stellen, die sie sich bisher nicht zu stellen trauten.',
      'Ein Abschluss in Pädagogik','Nach deinem Pädagogikabschluss hast du angefangen zu unterrichten. Im Unterricht darf jede Person einen durchgestrichenen Entwurf zeigen und erklären, an welcher Stelle es schwierig wurde.',
      'Ein Lernabend in der Bibliothek','Du hast abendliche Lerntreffen organisiert. Mit der Zeit blieben Menschen, die einst Hilfe gesucht hatten, um den Nächsten zu helfen.',
      'Aus deinen Notizen zur Aufnahmeprüfung wurde ein Blatt für alle, die gerade anfangen.','Wissen','Energie','Selbstvertrauen','Kontakte',
    ],
    'pt-BR': [
      'Epílogo: O que aconteceu depois','Voltar ao final','Muitos anos depois…',
      'No ensino médio, sua mãe ligava nas semanas difíceis para perguntar o que você tinha aprendido. Agora ela se apoia na parede, com a bengala ao lado, e sorri para suas fotos.',
      'Sua mãe fecha os olhos. “Estou sentindo uma tontura”, diz baixinho.',
      'Mais tarde, ela acorda na cama. Você segura a mão dela. “Mãe, quando eu travava, você sempre me dava tempo para descobrir o próximo passo.”',
      'Ela aperta seus dedos de leve. “Fico feliz de ver você ter essa mesma paciência com os outros.”',
      'Um diploma em matemática','Você se formou em matemática e entrou para uma equipe de pesquisa. Quando chega alguém novo, você pede que faça uma pergunta que nunca teve coragem de fazer.',
      'Um diploma em educação','Você se formou em educação. Nas suas aulas, qualquer estudante pode mostrar um rascunho cheio de rasuras e explicar em qual passo se perdeu.',
      'Uma mesa de estudos à noite','Você ajudou a criar encontros noturnos de estudo na biblioteca. Com o tempo, quem antes buscava ajuda passou a ficar para acolher a próxima pessoa.',
      'Você transformou suas anotações para a prova de ingresso numa folha que deixa para quem está começando.','Conhecimento','Energia','Confiança','Convívio',
    ],
    ja: [
      '番外編：その後の物語','エンディングに戻る','それから長い年月が過ぎて……',
      '高校の頃、つらい週には母が電話をくれ、何を学んだのか聞いてくれた。今は杖をそばに置き、壁に手をついて、持ち帰った写真に微笑んでいる。',
      '母は目を閉じた。「少しめまいがするわ」と小さな声で言った。',
      'しばらくして、母はベッドで目を覚ました。手を握って言う。「行き詰まったとき、次の一歩が見つかるまで待っていてくれたね。」',
      '母はそっと指を握り返した。「あなたがほかの人にもそうしているのを見ると、うれしいわ。」',
      '数学の学位','数学の学位を取り、研究チームに入った。新しい学生が来ると、今まで口にできなかった疑問をひとつ聞かせてもらう。',
      '教育学の学位','教育学の学位を取り、教壇に立った。授業では、消した跡だらけのノートを広げて、どこで迷ったのか話せる。',
      '夜の図書館の勉強会','図書館で夜の勉強会を始めた。かつて助けを求めて来た人たちが、次の人を手伝うために残るようになった。',
      '入学準備で作ったノートを一枚の資料にまとめ、学び始めた人に渡している。','知識','体力','自信','交流',
    ],
    ko: [
      '외전: 그 후의 이야기','결말로 돌아가기','오랜 세월이 흐른 뒤…',
      '고등학교 때 힘든 주에는 엄마가 전화를 걸어 무엇을 배웠는지 물었다. 이제 엄마는 지팡이를 곁에 두고 벽에 기대어 네가 가져온 사진을 보며 웃는다.',
      '엄마가 눈을 감는다. “조금 어지럽구나.” 엄마가 조용히 말한다.',
      '얼마 뒤 엄마는 침대에서 눈을 뜬다. 손을 잡고 말한다. “엄마, 막힐 때마다 내가 다음 단계를 찾을 때까지 기다려 줬잖아.”',
      '엄마가 손가락을 가만히 쥔다. “네가 다른 사람을 그렇게 기다려 주는 걸 보니 기쁘다.”',
      '수학 학위','수학 학위를 받고 연구팀에 합류했다. 새로 온 학생에게는 그동안 차마 묻지 못했던 질문을 하나 들려 달라고 한다.',
      '교육학 학위','교육학 학위를 받고 교사가 되었다. 교실에서는 지운 자국이 많은 풀이를 꺼내 어느 단계에서 막혔는지 먼저 이야기한다.',
      '도서관의 저녁 공부 모임','도서관에서 저녁 공부 모임을 만들었다. 한때 도움을 받던 사람들이 이제는 다음 사람을 도와주려고 조금 더 남는다.',
      '입학을 준비할 때 써 둔 노트를 한 장의 자료로 정리해 새로 시작하는 사람들에게 남긴다.','지식','에너지','자신감','교류',
    ],
    hi: [
      'उपसंहार: आगे क्या हुआ','अंत पर लौटें','कई साल बाद…',
      'स्कूल के मुश्किल हफ़्तों में माँ फ़ोन करके पूछती थीं कि तुमने क्या सीखा। अब वह दीवार का सहारा लेती हैं, बगल में छड़ी है, और तुम्हारी तस्वीरें देखकर मुस्कुराती हैं।',
      'माँ आँखें बंद करती हैं। “थोड़ा चक्कर आ रहा है,” वह धीरे से कहती हैं।',
      'बाद में वह बिस्तर पर आँखें खोलती हैं। तुम उनका हाथ पकड़ते हो। “माँ, जब मैं अटकता था, आप मुझे अगला कदम खोजने का समय देती थीं।”',
      'वह तुम्हारी उँगलियाँ हल्के से दबाती हैं। “तुम्हें दूसरों के साथ भी इतना धैर्य रखते देखकर अच्छा लगता है।”',
      'गणित की डिग्री','गणित की डिग्री के बाद तुम एक शोध दल में शामिल हुए। नए विद्यार्थियों से तुम वह सवाल पूछने को कहते हो जिसे वे अब तक पूछने से हिचकते रहे हैं।',
      'शिक्षा की डिग्री','शिक्षा की डिग्री के बाद तुमने पढ़ाना शुरू किया। तुम्हारी कक्षा में विद्यार्थी अपनी काट-छाँट वाली कॉपी दिखाकर बताते हैं कि वे कहाँ अटके।',
      'पुस्तकालय की शाम की कक्षा','तुमने पुस्तकालय में शाम की पढ़ाई शुरू करवाई। जो कभी मदद लेने आते थे, वे अब अगले विद्यार्थी की मदद करने के लिए रुकते हैं।',
      'तुमने प्रवेश परीक्षा की तैयारी वाले नोट्स को एक पन्ने की मार्गदर्शिका बना दिया, ताकि नए विद्यार्थी उसका उपयोग कर सकें।','ज्ञान','ऊर्जा','आत्मविश्वास','मेलजोल',
    ],
    ar: [
      'فصل إضافي: ما حدث بعد ذلك','العودة إلى النهاية','بعد سنوات طويلة…',
      'كانت أمي تتصل في أسابيع الدراسة الصعبة وتسألك عمّا تعلمته. الآن تسند يدها إلى الحائط، وعصاها بجوارها، وتبتسم وهي تنظر إلى صورك.',
      'تغمض أمك عينيها وتقول بصوت خافت: «أشعر ببعض الدوار».',
      'لاحقًا تفتح عينيها في السرير. تمسك بيدها وتقول: «أمي، كلما تعثرتُ، كنت تمنحينني الوقت لأجد الخطوة التالية».',
      'تضغط على أصابعك برفق وتقول: «يسعدني أن أراك تمنح الآخرين الصبر نفسه».',
      'شهادة في الرياضيات','حصلت على شهادة في الرياضيات وانضممت إلى فريق بحثي. وتطلب من كل طالب جديد أن يطرح سؤالًا لم يجرؤ على طرحه من قبل.',
      'شهادة في التربية','حصلت على شهادة في التربية وبدأت التدريس. في صفّك، يستطيع أي طالب أن يعرض مسوّدة مليئة بالشطب ويشرح أين تعثّر.',
      'لقاءات مسائية في المكتبة','ساعدت على تنظيم لقاءات دراسية مسائية في المكتبة. وصار من جاءوا لطلب المساعدة يبقون بعدها لمساندة القادمين الجدد.',
      'حوّلت ملاحظاتك للتحضير للقبول إلى ورقة واحدة تتركها لمن يبدأ التعلّم.','المعرفة','الطاقة','الثقة','التواصل',
    ],
  },
);
