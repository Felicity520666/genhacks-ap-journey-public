import type { LocaleCode } from '../i18n/types';

export const STORY_ILLUSTRATION_COPY = {
  en: { replay: 'Replay', open: 'Open your notebook. Let’s look at it together.', bell: 'The bell rings. Mina is still talking with you about the toy-car problem.', bridge: 'The little notebook is full now. One morning, Mom slips on her reading glasses and opens an envelope with the dates for the school open days.' },
  'zh-CN': { replay: '再看一遍', open: '把笔记本打开吧，我们一起看看。', bell: '铃声响了，米娜还在和你聊那道小车题。', bridge: '那本小笔记本已经写满了。一天早上，妈妈戴上老花镜，拆开一封信。信里写着各所学校开放日的日期。' },
  'zh-TW': { replay: '再看一次', open: '把筆記本打開吧，我們一起看看。', bell: '鐘聲響了，米娜還在和你聊那道小車題。', bridge: '那本小筆記本已經寫滿了。一天早上，媽媽戴上老花眼鏡，拆開一封信。信裡寫著各所學校開放日的日期。' },
  es: { replay: 'Volver a ver', open: 'Abre el cuaderno. Vamos a mirarlo juntos.', bell: 'Suena el timbre y Mina sigue hablando contigo sobre el problema de los coches.', bridge: 'Pasan las estaciones y el cuaderno se va llenando. Una mañana llega un sobre con las fechas de las jornadas de puertas abiertas de los colegios.' },
  fr: { replay: 'Revoir', open: 'Ouvre ton carnet. Regardons ensemble.', bell: 'La cloche sonne. Mina discute encore avec toi du problème des petites voitures.', bridge: 'Les saisons passent et le petit carnet se remplit. Un matin, une enveloppe arrive avec les dates des journées portes ouvertes des écoles.' },
  de: { replay: 'Noch einmal ansehen', open: 'Mach dein Heft auf. Schauen wir gemeinsam hinein.', bell: 'Die Klingel läutet. Mina spricht noch mit dir über die Aufgabe mit den Spielzeugautos.', bridge: 'Die Jahreszeiten vergehen, und das kleine Notizbuch füllt sich. Eines Morgens kommt ein Brief mit den Terminen der Schulbesichtigungen an.' },
  'pt-BR': { replay: 'Ver de novo', open: 'Abra seu caderno. Vamos olhar juntos.', bell: 'O sinal toca. Mina ainda está conversando com você sobre o problema dos carrinhos.', bridge: 'As estações passam e o caderninho vai enchendo. Uma manhã, chega um envelope com as datas das visitas às escolas.' },
  hi: { replay: 'फिर से देखें', open: 'अपनी नोटबुक खोलो। चलो, साथ में देखते हैं।', bell: 'घंटी बजती है। मीना अब भी तुमसे खिलौना गाड़ियों वाले सवाल पर बात कर रही है।', bridge: 'मौसम बदलते हैं और छोटी-सी नोटबुक भरती जाती है। एक सुबह स्कूलों के खुले दिवसों की तारीख़ों वाला एक लिफ़ाफ़ा आता है।' },
  ar: { replay: 'شاهد مرة أخرى', open: 'افتح دفترك. فلننظر فيه معًا.', bell: 'يرن الجرس، ولا تزال مينا تتحدث معك عن مسألة السيارات الصغيرة.', bridge: 'تمرّ الفصول ويمتلئ الدفتر الصغير. وفي صباح أحد الأيام يصل ظرف فيه مواعيد الأيام المفتوحة للمدارس.' },
  ja: { replay: 'もう一度見る', open: 'ノートを開いてみて。一緒に見よう。', bell: 'チャイムが鳴る。ミナはまだ、おもちゃの車の問題について君と話している。', bridge: '季節が巡り、小さなノートは書き込みでいっぱいになった。ある朝、学校見学の日程が書かれた手紙が届く。' },
  ko: { replay: '다시 보기', open: '공책을 펼쳐 봐. 같이 보자.', bell: '종이 울린다. 미나는 아직 장난감 자동차 문제에 대해 너와 이야기하고 있다.', bridge: '계절이 바뀌고 작은 공책은 차츰 빼곡해진다. 어느 날 아침, 학교 공개 행사 날짜가 적힌 편지가 도착한다.' },
} satisfies Record<LocaleCode, { replay: string; open: string; bell: string; bridge: string }>;
