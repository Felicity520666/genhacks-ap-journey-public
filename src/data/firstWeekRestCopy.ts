import { copyByLocale } from '../i18n/copy';
import { AR_WEEK } from './arabicScenes';
import { FIRST_WEEK_ROUTE_COPY } from './firstWeekRoutes';

const { restore, continue: friday } = FIRST_WEEK_ROUTE_COPY;
export const FIRST_WEEK_REST = copyByLocale([
  'title', 'introBag', 'introTired', 'askCover', 'offerTomorrow', 'replyCover', 'replyTomorrow',
  'morningCover', 'morningTomorrow', 'morningTitle', 'nextMorning', 'friday',
  'reflectionCover', 'reflectionTomorrow', 'room14Map', 'room14Desk',
], {
  en: [restore.title, ...restore.intro, ...restore.choices, ...restore.replies.cover, ...restore.replies.tomorrow,
    ...restore.mornings.cover, ...restore.mornings.tomorrow, 'School — The Next Morning', 'Go to the next morning', friday,
    'Mina covered the first task, and you returned rested enough to plan the next one together.',
    'You kept your promise to help the next morning, and the materials were ready on time.',
    '“Our group is meeting in Room 14 tomorrow. Let’s take that covered courtyard shortcut again. I’ll show the others.”',
    '“Our group is meeting in Room 14 tomorrow. The help desk said the first digit is the floor. I’ll tell everyone to stay on the first floor.”'],
  ar: [AR_WEEK.title, AR_WEEK.intro[0], AR_WEEK.intro[1], AR_WEEK.choices[0], AR_WEEK.choices[1],
    AR_WEEK.replies.cover[0], AR_WEEK.replies.tomorrow[0], AR_WEEK.mornings.cover[0], AR_WEEK.mornings.tomorrow[0],
    AR_WEEK.morningTitle, AR_WEEK.nextMorning, AR_WEEK.friday, AR_WEEK.reflection.cover, AR_WEEK.reflection.tomorrow, AR_WEEK.room14.map, AR_WEEK.room14.desk],
  'zh-CN': [
    '家里 — 忙碌的一天之后', '你把书包放在椅子旁。群里发来消息，问谁能帮忙整理明天的材料。', '你想帮忙，但今天已经累坏了。你会怎么回？',
    '请米娜今天帮忙', '说明天可以帮忙', '米娜回复：“今天我来吧。你先休息，下次我们分头做。”', '米娜回复：“明天也行。我把标签留给你，今晚的清单我来处理。”',
    '第二天早上，米娜给你看整理好的材料。“你看起来好多了。下次我们分工吧。”', '第二天早上，米娜把留好的标签交给你。你贴标签，她核对清单，和约好的一样。',
    '学校 — 第二天早上', '继续到第二天早上', '继续到周五回顾', '米娜接下了第一项任务。你休息好后回来，和她一起规划下一项。', '你兑现了第二天早上来帮忙的承诺，材料及时准备好了。',
    '“我们小组明天在 14 号教室碰面。还走那条有顶的庭院近路吧，我带大家去。”', '“我们小组明天在 14 号教室碰面。服务台说第一个数字是楼层，我会告诉大家留在一楼。”',
  ],
  'zh-TW': [
    '家裡 — 忙了一天之後', '你把書包放在椅子旁。群組裡傳來訊息，問有沒有人能幫忙整理明天要用的材料。', '你想幫忙，可是今天真的累壞了。你要怎麼回？',
    '請米娜今天先幫忙', '提議明天再幫忙', '米娜回覆：「今天我來吧。你好好休息，下次我們再一起分工。」', '米娜回覆：「明天也可以。標籤留給你，今晚的清單我來處理。」',
    '隔天早上，米娜拿整理好的材料給你看。「你今天有精神多了。下次我們一起分工吧。」', '隔天早上，米娜把留好的標籤交給你。你貼標籤，她核對清單，就跟說好的一樣。',
    '學校 — 隔天早上', '繼續到隔天早上', '繼續到週五回顧', '米娜先接手了那項工作。你休息好回來，和她一起規劃下一項。', '隔天早上你照約定來幫忙，材料也準時備妥。',
    '「我們小組明天在 14 號教室碰面。再走那條有屋頂的庭院近路吧，我會帶大家去。」', '「我們小組明天在 14 號教室碰面。服務台說第一個數字是樓層，我會提醒大家待在一樓。」',
  ],
  ja: [
    '自宅 — 疲れた一日のあと', '椅子のそばにかばんを置く。グループに、明日の資料を整理できる人はいないかと連絡が来た。', '手伝いたいけれど、今日はもうへとへとだ。どう返事をする？',
    '今日はミナにお願いする', '明日なら手伝えると伝える', 'ミナから返事が来る。「今日は私がやるよ。休んでね。次は分担しよう」', 'ミナから返事が来る。「明日で大丈夫。ラベルは任せるね。今夜のリストは私がやるよ」',
    '翌朝、ミナが用意した資料を見せる。「元気になったね。次は分担しよう」', '翌朝、ミナが取っておいたラベルを渡す。約束どおり、あなたがラベルを仕上げ、ミナがリストを確認する。',
    '学校 — 翌朝', '翌朝へ進む', '金曜日の振り返りへ', '最初の作業はミナが引き受けた。しっかり休んで、次の作業は二人で計画できた。', '翌朝手伝う約束を守り、資料は時間どおりにそろった。',
    '「明日、私たちの班は14番教室に集合だよ。また中庭の屋根付き通路を使おう。みんなを案内するね」', '「明日、私たちの班は14番教室に集合だよ。案内所では最初の数字が階だって。みんなに1階だと伝えておくね」',
  ],
  ko: [
    '집 — 고단한 하루를 마치고', '의자 옆에 가방을 내려놓는다. 단체 메시지에 내일 쓸 자료를 정리할 사람이 있느냐는 질문이 올라온다.', '도와주고 싶지만 오늘은 기운이 다 빠졌다. 뭐라고 답할까?',
    '오늘은 미나에게 부탁하기', '내일 도와주겠다고 하기', '미나의 답장이 온다. “오늘은 내가 할게. 푹 쉬어. 다음에는 나눠서 하자.”', '미나의 답장이 온다. “내일도 좋아. 라벨은 남겨 둘게. 오늘 밤 목록은 내가 맡을게.”',
    '다음 날 아침, 미나가 준비한 자료를 보여 준다. “기운을 차린 것 같네. 다음 일은 나눠서 하자.”', '다음 날 아침, 미나가 남겨 둔 라벨을 건넨다. 약속한 대로 너는 라벨을 붙이고 미나는 목록을 확인한다.',
    '학교 — 다음 날 아침', '다음 날 아침으로', '금요일 돌아보기로', '미나가 첫 일을 맡아 준 덕분에 푹 쉬고 돌아와 다음 작업을 함께 계획했다.', '다음 날 아침에 돕겠다는 약속을 지켜 자료를 제때 준비했다.',
    '“우리 모둠은 내일 14번 교실에서 만나. 지난번처럼 안뜰의 지붕 덮인 지름길로 가자. 내가 친구들에게 길을 알려 줄게.”', '“우리 모둠은 내일 14번 교실에서 만나. 안내소에서 첫 숫자가 층이라고 했어. 다들 1층에 있으라고 할게.”',
  ],
  hi: [
    'घर — थका देने वाले दिन के बाद', 'तुम बैग कुर्सी के पास रखते हो। समूह में संदेश आता है कि क्या कोई कल की सामग्री व्यवस्थित कर सकता है।', 'तुम मदद करना चाहते हो, लेकिन आज बहुत थक गए हो। क्या जवाब दोगे?',
    'मीना से कहें कि आज वह संभाल ले', 'कल मदद करने की पेशकश करें', 'मीना जवाब देती है, “आज मैं कर लूँगी। आराम करो, अगला काम बाँट लेंगे।”', 'मीना जवाब देती है, “कल ठीक है। लेबल तुम्हारे लिए छोड़ दूँगी, आज रात की सूची मैं देख लूँगी।”',
    'अगली सुबह मीना तैयार सामग्री दिखाती है। “आज तुम तरोताज़ा लग रहे हो। अगला काम बाँट लेंगे।”', 'अगली सुबह मीना बचाकर रखे लेबल देती है। जैसा तय हुआ था, तुम उन्हें पूरा करते हो और वह सूची जाँचती है।',
    'स्कूल — अगली सुबह', 'अगली सुबह पर जाएँ', 'शुक्रवार की समीक्षा पर जाएँ', 'मीना ने पहला काम संभाला। तुम आराम करके लौटे और दोनों ने अगले काम की योजना बनाई।', 'तुमने सुबह मदद करने का वादा निभाया और सामग्री समय पर तैयार हो गई।',
    '“हमारा समूह कल कमरा 14 में मिलेगा। फिर से आँगन के छत वाले छोटे रास्ते से चलें। मैं सबको रास्ता दिखा दूँगी।”', '“हमारा समूह कल कमरा 14 में मिलेगा। सहायता डेस्क ने कहा कि पहला अंक मंज़िल बताता है। मैं सबको पहली मंज़िल पर रहने को कहूँगी।”',
  ],
  fr: [
    'À la maison — Après une journée éprouvante', 'Tu poses ton sac près de la chaise. Dans le groupe, quelqu’un demande un coup de main pour organiser le matériel de demain.', 'Tu veux aider, mais la journée t’a vidé de ton énergie. Que vas-tu répondre ?',
    'Demander à Mina de s’en charger aujourd’hui', 'Proposer de donner un coup de main demain', 'Mina répond : « Je m’en charge aujourd’hui. Repose-toi, on se partagera la prochaine tâche. »', 'Mina répond : « Demain, ça marche. Je te laisse les étiquettes et je m’occupe de la liste ce soir. »',
    'Le lendemain matin, Mina te montre le matériel prêt. « Tu as l’air en forme. On se partagera la suite. »', 'Le lendemain matin, Mina te tend les étiquettes. Tu les termines pendant qu’elle vérifie la liste, comme convenu.',
    'À l’école — Le lendemain matin', 'Passer au lendemain matin', 'Passer au bilan du vendredi', 'Mina a pris en charge la première tâche. Tu as pu te reposer et préparer la suivante avec elle.', 'Tu as tenu ta promesse d’aider le lendemain matin et le matériel était prêt à temps.',
    '« Notre groupe se retrouve demain en salle 14. Reprenons le passage couvert de la cour. Je montrerai le chemin aux autres. »', '« Notre groupe se retrouve demain en salle 14. À l’accueil, on m’a dit que le premier chiffre indique l’étage. Je dirai à tout le monde de rester au premier. »',
  ],
  de: [
    'Zu Hause — Nach einem anstrengenden Tag', 'Du stellst deine Tasche neben den Stuhl. Im Gruppenchat fragt jemand, wer das Material für morgen vorbereiten kann.', 'Du möchtest helfen, aber heute bist du völlig erschöpft. Was schreibst du?',
    'Mina bitten, heute zu übernehmen', 'Anbieten, morgen zu helfen', 'Mina antwortet: „Heute übernehme ich. Ruh dich aus, die nächste Aufgabe teilen wir uns.“', 'Mina antwortet: „Morgen passt. Ich lasse dir die Etiketten da und kümmere mich heute Abend um die Liste.“',
    'Am nächsten Morgen zeigt Mina dir das fertige Material. „Du wirkst erholt. Die nächste Aufgabe teilen wir uns.“', 'Am nächsten Morgen gibt Mina dir die Etiketten. Du machst sie fertig, während sie die Liste prüft, genau wie vereinbart.',
    'In der Schule — Am nächsten Morgen', 'Zum nächsten Morgen', 'Zum Freitagsrückblick', 'Mina übernahm die erste Aufgabe. Du kamst ausgeruht zurück und ihr habt die nächste zusammen geplant.', 'Du hast am nächsten Morgen wie versprochen geholfen und das Material war rechtzeitig fertig.',
    '„Unsere Gruppe trifft sich morgen in Raum 14. Nehmen wir wieder die überdachte Abkürzung über den Hof. Ich zeige den anderen den Weg.“', '„Unsere Gruppe trifft sich morgen in Raum 14. Laut Infopunkt zeigt die erste Ziffer das Stockwerk an. Ich sage allen, sie sollen im ersten Stock bleiben.“',
  ],
  es: [
    'En casa — Después de un día agotador', 'Dejas la mochila junto a la silla. En el grupo preguntan si alguien puede ayudar a organizar los materiales de mañana.', 'Quieres ayudar, pero hoy ya no te quedan fuerzas. ¿Qué mensaje enviarás?',
    'Pedirle a Mina que se encargue hoy', 'Ofrecer ayuda para mañana', 'Mina responde: «Hoy me encargo yo. Descansa, ya nos repartiremos la próxima tarea.»', 'Mina responde: «Mañana está bien. Te dejo las etiquetas y me encargo de la lista esta noche.»',
    'A la mañana siguiente, Mina te muestra los materiales listos. «Se te ve con más energía. Nos repartiremos lo siguiente.»', 'A la mañana siguiente, Mina te entrega las etiquetas que guardó. Tú las terminas mientras ella revisa la lista, tal como acordaron.',
    'En la escuela — A la mañana siguiente', 'Pasar a la mañana siguiente', 'Ir al balance del viernes', 'Mina se encargó de la primera tarea. Volviste con energía para planificar juntos la siguiente.', 'Cumpliste tu promesa de ayudar por la mañana y los materiales estuvieron listos a tiempo.',
    '«Mañana el grupo se reúne en el aula 14. Tomemos otra vez el atajo cubierto del patio. Yo les mostraré el camino.»', '«Mañana el grupo se reúne en el aula 14. En información dijeron que la primera cifra indica el piso. Avisaré a todos que se queden en el primero.»',
  ],
  'pt-BR': [
    'Em casa — Depois de um dia cansativo', 'Você deixa a mochila ao lado da cadeira. No grupo, alguém pergunta quem pode ajudar a organizar o material de amanhã.', 'Você quer ajudar, mas hoje já gastou toda a energia. O que vai responder?',
    'Pedir para Mina cuidar disso hoje', 'Oferecer ajuda amanhã', 'Mina responde: “Hoje eu cuido disso. Descanse e, na próxima, a gente divide o trabalho.”', 'Mina responde: “Amanhã dá certo. Deixo as etiquetas com você e cuido da lista hoje à noite.”',
    'Na manhã seguinte, Mina mostra o material pronto. “Você parece mais disposto. Na próxima, a gente divide o trabalho.”', 'Na manhã seguinte, Mina entrega as etiquetas que guardou. Você termina as etiquetas enquanto ela confere a lista, como combinaram.',
    'Na escola — Na manhã seguinte', 'Ir para a manhã seguinte', 'Ir para a reflexão de sexta', 'Mina cuidou da primeira tarefa. Você voltou com energia para planejar a próxima junto com ela.', 'Você cumpriu a promessa de ajudar de manhã, e o material ficou pronto a tempo.',
    '“Nosso grupo se reúne amanhã na sala 14. Vamos pelo atalho coberto do pátio de novo. Mostro o caminho ao pessoal.”', '“Nosso grupo se reúne amanhã na sala 14. No balcão disseram que o primeiro algarismo indica o andar. Vou avisar todo mundo para ficar no primeiro.”',
  ],
});
