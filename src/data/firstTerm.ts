import type {LocaleCode} from '../i18n/types';import type{SchoolId}from'../types/save';
type Copy={title:string;uniform:string;fit:(x:string)=>string;continue:string;classroom:string;lab:string;choice:string;choices:[string,string,string];reflection:string;complete:string;next:string;mornings:Record<SchoolId,string>;callbacks:{study:string;play:string;library:string;mina:string;club:string;activities:string;lab:string}};
const en:Copy={title:'First School Week',uniform:'Your selected-school uniform is ready. The careful tailoring keeps your saved fit preference while using the school’s single official design.',fit:x=>`Saved fitting preference: ${x}.`,continue:'Continue',classroom:'Enter Limits Lab',lab:'Your first calculus class begins with Limits and Continuity.',choice:'How will you shape the rest of your first week?',choices:['Join a study circle','Return to a chosen orientation activity','Take restorative personal time'],reflection:'First-Friday reflection',complete:'First week complete. The next chapter is unlocked, but begins in a future update.',next:'Return home',mornings:{qinghe:'Evergreen opens the week with a calm courtyard route and a practical welcome from Sprig.',maplewood:'Maplewood begins beside its lively commons, where Maple introduces the student community.',dawnbridge:'Dawnbridge starts in its sunlit academic hall as Sol points out a tradition of steady teamwork.',asterwave:'Asterwave welcomes you through its precise learning wing, where Aster outlines an ambitious but supportive week.',meridian:'Meridian opens in its quiet design court; Vector frames the week as careful choices, not spectacle.'},callbacks:{study:'Your childhood study habit still helps you organize unfamiliar ideas.',play:'The confidence built through play helps you speak up.',library:'Your library preparation makes careful reading feel familiar.',mina:'Mina’s preparation support reminds you to ask for help.',club:'The club-fair preparation makes the busy week feel approachable.',activities:'Your orientation plan returns in the choice you make now.',lab:'Your Limits Lab progress gives the week a mathematical milestone.'}};
const labels:Record<LocaleCode,Partial<Copy>>={en,es:{title:'Primera semana escolar',uniform:'Tu uniforme de la escuela elegida está listo. Conserva tu preferencia de ajuste con el único diseño oficial.',continue:'Continuar',classroom:'Entrar al Laboratorio de límites',lab:'La primera clase comienza con Límites y continuidad.',choice:'¿Cómo completarás la primera semana?',choices:['Unirte a un grupo de estudio','Volver a una actividad elegida','Tomarte un descanso reparador'],reflection:'Reflexión del primer viernes',complete:'Primera semana completada. El siguiente capítulo llegará en una actualización.',next:'Volver a casa',mornings:{qinghe:'Evergreen abre la semana con una ruta tranquila y la bienvenida práctica de Sprig.',maplewood:'Maplewood comienza junto al animado centro estudiantil con Maple.',dawnbridge:'Dawnbridge inicia en su sala académica luminosa mientras Sol destaca el trabajo en equipo.',asterwave:'Asterwave te recibe en su ala de aprendizaje; Aster presenta una semana ambiciosa y solidaria.',meridian:'Meridian abre en su patio de diseño; Vector propone decisiones cuidadosas, sin espectáculo.'}},fr:{title:'Première semaine',uniform:'Ton uniforme est prêt selon la coupe choisie et le modèle officiel unique.',continue:'Continuer',classroom:'Entrer au laboratoire',lab:'Le premier cours porte sur les limites et la continuité.',choice:'Comment terminer cette première semaine ?',choices:['Rejoindre un groupe d’étude','Reprendre une activité choisie','Prendre un temps de repos'],reflection:'Bilan du premier vendredi',complete:'Première semaine terminée. La suite arrivera plus tard.',next:'Rentrer',mornings:{qinghe:'Evergreen commence par un parcours calme avec Sprig.',maplewood:'Maplewood s’ouvre sur une place animée présentée par Maple.',dawnbridge:'Dawnbridge débute dans son hall lumineux avec Sol et l’esprit d’équipe.',asterwave:'Asterwave accueille dans son aile d’étude où Aster présente une semaine ambitieuse.',meridian:'Meridian ouvre sa cour sobre ; Vector met l’accent sur des choix réfléchis.'}},de:{title:'Erste Schulwoche',uniform:'Deine Schuluniform ist im offiziellen Design und mit deiner gespeicherten Passform bereit.',continue:'Weiter',classroom:'Zum Grenzwert-Labor',lab:'Der erste Kurs beginnt mit Grenzwerten und Stetigkeit.',choice:'Wie gestaltest du den Rest der Woche?',choices:['Einem Lernkreis beitreten','Eine gewählte Aktivität besuchen','Erholungszeit nehmen'],reflection:'Rückblick am ersten Freitag',complete:'Erste Woche abgeschlossen. Das nächste Kapitel folgt später.',next:'Nach Hause',mornings:{qinghe:'Evergreen beginnt mit einem ruhigen Hofweg und Sprigs praktischem Willkommen.',maplewood:'Maplewood startet am lebhaften Treffpunkt mit Maple.',dawnbridge:'Dawnbridge beginnt in der hellen Lernhalle, wo Sol Teamarbeit betont.',asterwave:'Asterwave empfängt dich im Lernflügel; Aster plant eine ehrgeizige, unterstützende Woche.',meridian:'Meridian öffnet den stillen Gestaltungshof; Vector betont überlegte Entscheidungen.'}},'pt-BR':{title:'Primeira semana escolar',uniform:'Seu uniforme oficial está pronto com a preferência de ajuste salva.',continue:'Continuar',classroom:'Entrar no Laboratório',lab:'A primeira aula começa com Limites e continuidade.',choice:'Como você seguirá nesta semana?',choices:['Entrar num grupo de estudos','Voltar a uma atividade escolhida','Reservar tempo para descansar'],reflection:'Reflexão da primeira sexta-feira',complete:'Primeira semana concluída. O próximo capítulo virá depois.',next:'Voltar para casa',mornings:{qinghe:'Evergreen começa com uma rota tranquila e a recepção prática de Sprig.',maplewood:'Maplewood começa no centro animado apresentado por Maple.',dawnbridge:'Dawnbridge abre no salão claro enquanto Sol destaca o trabalho em equipe.',asterwave:'Asterwave recebe você na ala de estudos; Aster propõe uma semana ambiciosa e acolhedora.',meridian:'Meridian abre no pátio discreto; Vector valoriza escolhas cuidadosas.'}},hi:{title:'स्कूल का पहला सप्ताह',uniform:'आपकी आधिकारिक स्कूल वर्दी सहेजी गई फिट पसंद के साथ तैयार है।',continue:'जारी रखें',classroom:'सीमा प्रयोगशाला में जाएँ',lab:'पहली कक्षा सीमाएँ और सातत्य से शुरू होती है।',choice:'पहले सप्ताह को कैसे पूरा करेंगे?',choices:['अध्ययन समूह में जाएँ','चुनी गतिविधि में लौटें','आराम का समय लें'],reflection:'पहले शुक्रवार का चिंतन',complete:'पहला सप्ताह पूरा। अगला अध्याय बाद में आएगा।',next:'घर लौटें',mornings:{qinghe:'Evergreen में Sprig शांत आँगन से व्यावहारिक स्वागत करता है।',maplewood:'Maplewood के जीवंत केंद्र में Maple समुदाय से परिचय कराता है।',dawnbridge:'Dawnbridge के उजले कक्ष में Sol मिलकर काम करने की परंपरा बताता है।',asterwave:'Asterwave के अध्ययन खंड में Aster महत्वाकांक्षी पर सहायक सप्ताह समझाता है।',meridian:'Meridian के शांत प्रांगण में Vector सोच-समझकर चुनाव करने को कहता है।'}},ko:{title:'첫 학교 주간',uniform:'저장한 핏 선호를 반영한 공식 교복이 준비되었습니다.',continue:'계속',classroom:'극한 실험실 입장',lab:'첫 수학 수업은 극한과 연속성으로 시작합니다.',choice:'첫 주의 남은 시간을 어떻게 보낼까요?',choices:['학습 모임 참여','선택한 활동 다시 참여','회복을 위한 휴식'],reflection:'첫 금요일 돌아보기',complete:'첫 주 완료. 다음 장은 추후 공개됩니다.',next:'집으로',mornings:{qinghe:'Evergreen은 Sprig와 함께 차분한 안뜰 길에서 시작합니다.',maplewood:'Maplewood의 활기찬 광장에서 Maple이 공동체를 소개합니다.',dawnbridge:'Dawnbridge의 밝은 학습관에서 Sol이 협동 전통을 설명합니다.',asterwave:'Asterwave 학습동에서 Aster가 도전적이지만 따뜻한 한 주를 안내합니다.',meridian:'Meridian의 조용한 디자인 뜰에서 Vector가 신중한 선택을 강조합니다.'}},ja:{title:'最初の学校週間',uniform:'保存したフィット希望を反映した、学校唯一の公式制服が用意されました。',continue:'続ける',classroom:'極限ラボへ',lab:'最初の数学授業は極限と連続性から始まります。',choice:'最初の週の残りをどう過ごしますか。',choices:['学習サークルに参加','選んだ活動に戻る','休息の時間を取る'],reflection:'最初の金曜日の振り返り',complete:'最初の週が完了しました。次章は今後の更新で始まります。',next:'家に戻る',mornings:{qinghe:'EvergreenではSprigと静かな中庭を歩き、実用的な歓迎を受けます。',maplewood:'Maplewoodの活気ある広場でMapleが共同体を紹介します。',dawnbridge:'Dawnbridgeの明るい学習棟でSolが協力の伝統を語ります。',asterwave:'Asterwaveの学習棟でAsterが挑戦的で温かな一週間を案内します。',meridian:'Meridianの静かなデザインコートでVectorが慎重な選択を勧めます。'}},'zh-CN':{title:'开学第一周',uniform:'按已保存版型偏好准备的学校唯一正式校服已经就绪。',continue:'继续',classroom:'进入极限实验室',lab:'第一堂微积分课从极限与连续性开始。',choice:'你想如何安排第一周剩余时间？',choices:['参加学习小组','回到所选迎新活动','留出恢复精力的时间'],reflection:'第一个星期五回顾',complete:'第一周完成。下一章将在后续更新中开放。',next:'回家',mornings:{qinghe:'Evergreen以安静的庭院路线开场，Sprig带来务实的欢迎。',maplewood:'Maplewood从热闹的公共区开始，Maple介绍校园社群。',dawnbridge:'Dawnbridge在明亮的学习厅开场，Sol介绍合作传统。',asterwave:'Asterwave在严谨的学习区迎接你，Aster安排充实而支持性的第一周。',meridian:'Meridian从安静的设计庭院开始，Vector强调慎重选择而非浮华。'}},'zh-TW':{title:'開學第一週',uniform:'按已儲存版型偏好準備的學校唯一正式制服已就緒。',continue:'繼續',classroom:'進入極限實驗室',lab:'第一堂微積分課從極限與連續性開始。',choice:'你想如何安排第一週剩餘時間？',choices:['參加學習小組','回到所選迎新活動','留出恢復精力的時間'],reflection:'第一個星期五回顧',complete:'第一週完成。下一章將在後續更新中開放。',next:'回家',mornings:{qinghe:'Evergreen以安靜的庭院路線開場，Sprig帶來務實的歡迎。',maplewood:'Maplewood從熱鬧的公共區開始，Maple介紹校園社群。',dawnbridge:'Dawnbridge在明亮的學習廳開場，Sol介紹合作傳統。',asterwave:'Asterwave在嚴謹的學習區迎接你，Aster安排充實而支持性的第一週。',meridian:'Meridian從安靜的設計庭院開始，Vector強調慎重選擇而非浮華。'}},ar:{title:'الأسبوع المدرسي الأول',uniform:'أصبح الزي الرسمي الوحيد للمدرسة جاهزًا وفق تفضيل المقاس المحفوظ.',continue:'متابعة',classroom:'دخول مختبر النهايات',lab:'تبدأ أول حصة تفاضل بالنهايات والاستمرارية.',choice:'كيف ستقضي بقية أسبوعك الأول؟',choices:['الانضمام إلى حلقة دراسة','العودة إلى نشاط التهيئة المختار','أخذ وقت للراحة'],reflection:'تأمل الجمعة الأولى',complete:'اكتمل الأسبوع الأول. سيأتي الفصل التالي في تحديث لاحق.',next:'العودة إلى المنزل',mornings:{qinghe:'تبدأ إيفرغرين بمسار هادئ في الساحة وترحيب عملي من سبريغ.',maplewood:'تبدأ مابلوود في ساحتها الحيوية حيث يعرّف ميبل بالمجتمع.',dawnbridge:'تبدأ دونبريدج في قاعة مضيئة ويشرح سول تقاليد التعاون.',asterwave:'ترحب أسترويف في جناح التعلم حيث يضع أستر أسبوعًا طموحًا وداعمًا.',meridian:'تبدأ ميريديان في ساحة هادئة ويؤكد فيكتور الاختيارات المدروسة.'}}};
const localizedCallbacks = {
  "zh-CN": {
    "study": "小时候养成的学习习惯，仍在帮你整理陌生的知识。",
    "play": "玩耍时积累的自信让你敢于表达。",
    "library": "在图书馆做的准备让你更熟悉细心阅读的方法。",
    "mina": "米娜在准备阶段的帮助提醒你，遇到困难可以求助。",
    "club": "为社团招新活动做的准备让忙碌的一周更容易应对。",
    "activities": "迎新时的计划再次影响了你现在的选择。",
    "lab": "极限实验室的进展让这一周有了一个数学里程碑。"
  },
  "zh-TW": {
    "study": "小時候養成的讀書習慣，仍在幫你整理陌生的知識。",
    "play": "玩耍時累積的自信，讓你敢於發表想法。",
    "library": "在圖書館做的準備讓你熟悉仔細閱讀的方法。",
    "mina": "米娜在準備階段的協助提醒你，遇到困難時可以求助。",
    "club": "為社團博覽會做的準備，讓忙碌的一週更容易應付。",
    "activities": "迎新時的計畫再次影響了你現在的選擇。",
    "lab": "極限實驗室的進展讓這一週有了數學上的重要成果。"
  },
  "ja": {
    "study": "子どものころの勉強習慣が、初めての考え方を整理する力になっている。",
    "play": "遊びの中で身につけた自信が、発言する勇気をくれる。",
    "library": "図書館での準備のおかげで、丁寧に読むことに慣れている。",
    "mina": "準備を手伝ってくれたミナのおかげで、困ったときは頼っていいと思える。",
    "club": "部活動紹介の準備をしたおかげで、忙しい一週間にも落ち着いて臨める。",
    "activities": "オリエンテーションで立てた計画が、今の選択につながる。",
    "lab": "極限ラボでの進歩が、今週の数学の大きな成果になった。"
  },
  "ko": {
    "study": "어릴 때의 공부 습관이 낯선 개념을 정리하는 데 여전히 도움이 된다.",
    "play": "놀이로 쌓은 자신감 덕분에 의견을 말할 수 있다.",
    "library": "도서관에서 준비한 덕분에 꼼꼼하게 읽는 데 익숙하다.",
    "mina": "준비를 도와준 미나 덕분에 어려울 때 도움을 청해도 된다는 걸 기억한다.",
    "club": "동아리 박람회 준비 덕분에 바쁜 한 주도 부담이 덜하다.",
    "activities": "오리엔테이션 때의 계획이 지금의 선택으로 이어진다.",
    "lab": "극한 실험실에서의 진전이 이번 주 수학의 중요한 성과가 된다."
  },
  "es": {
    "study": "Tu hábito de estudiar desde la infancia aún te ayuda a organizar ideas nuevas.",
    "play": "La confianza que ganaste jugando te ayuda a participar.",
    "library": "Tu preparación en la biblioteca te ha acostumbrado a leer con atención.",
    "mina": "La ayuda de Mina durante la preparación te recuerda que puedes pedir apoyo.",
    "club": "La preparación para la feria de clubes hace más llevadera esta semana tan ocupada.",
    "activities": "Tu plan de orientación vuelve a influir en la decisión de ahora.",
    "lab": "Tus avances en el Laboratorio de límites marcan un logro matemático esta semana."
  },
  "fr": {
    "study": "Tes habitudes d’étude de l’enfance t’aident encore à organiser les idées nouvelles.",
    "play": "L’assurance acquise en jouant t’aide à prendre la parole.",
    "library": "Ta préparation à la bibliothèque t’a familiarisé avec la lecture attentive.",
    "mina": "L’aide de Mina pendant les préparatifs te rappelle que tu peux demander du soutien.",
    "club": "Les préparatifs du salon des clubs rendent cette semaine chargée plus abordable.",
    "activities": "Ton plan d’orientation revient dans le choix que tu fais maintenant.",
    "lab": "Tes progrès au laboratoire des limites marquent une étape importante en mathématiques."
  },
  "de": {
    "study": "Deine Lerngewohnheit aus der Kindheit hilft dir noch immer, neue Ideen zu ordnen.",
    "play": "Das beim Spielen gewonnene Selbstvertrauen hilft dir, deine Meinung zu äußern.",
    "library": "Durch die Vorbereitung in der Bibliothek bist du an sorgfältiges Lesen gewöhnt.",
    "mina": "Minas Hilfe bei der Vorbereitung erinnert dich daran, dass du um Unterstützung bitten kannst.",
    "club": "Die Vorbereitung auf die AG-Messe macht die arbeitsreiche Woche leichter.",
    "activities": "Dein Plan aus der Orientierungswoche fließt in deine jetzige Entscheidung ein.",
    "lab": "Deine Fortschritte im Grenzwert-Labor sind ein mathematischer Meilenstein dieser Woche."
  },
  "pt-BR": {
    "study": "Seu hábito de estudar desde a infância ainda ajuda a organizar ideias novas.",
    "play": "A confiança que você ganhou brincando ajuda a se expressar.",
    "library": "A preparação na biblioteca tornou a leitura cuidadosa mais familiar.",
    "mina": "O apoio de Mina durante a preparação lembra que você pode pedir ajuda.",
    "club": "A preparação para a feira de clubes torna a semana agitada mais tranquila.",
    "activities": "Seu plano de orientação volta a influenciar a escolha de agora.",
    "lab": "Seu progresso no Laboratório de limites marca uma conquista matemática nesta semana."
  },
  "hi": {
    "study": "बचपन की पढ़ाई की आदत अब भी नए विचार व्यवस्थित करने में मदद करती है।",
    "play": "खेल से मिला आत्मविश्वास अपनी बात कहने में मदद करता है।",
    "library": "पुस्तकालय में की गई तैयारी से ध्यान से पढ़ना परिचित लगता है।",
    "mina": "तैयारी में मीना की मदद याद दिलाती है कि ज़रूरत पर सहायता माँग सकते हैं।",
    "club": "क्लब मेले की तैयारी से व्यस्त सप्ताह सँभालना आसान लगता है।",
    "activities": "परिचय सप्ताह की योजना अब आपके चुनाव में फिर काम आती है।",
    "lab": "सीमा प्रयोगशाला की प्रगति इस सप्ताह की गणितीय उपलब्धि है।"
  },
  "ar": {
    "study": "لا تزال عادة الدراسة منذ الطفولة تساعدك على تنظيم الأفكار الجديدة.",
    "play": "تساعدك الثقة التي اكتسبتها من اللعب على التعبير عن رأيك.",
    "library": "جعلك الاستعداد في المكتبة أكثر اعتيادًا على القراءة المتأنية.",
    "mina": "يذكرك دعم مينا أثناء الاستعداد بأنه يمكنك طلب المساعدة.",
    "club": "يجعل الاستعداد لمعرض الأندية الأسبوع المزدحم أسهل.",
    "activities": "تعود خطة التهيئة لتؤثر في اختيارك الآن.",
    "lab": "يشكل تقدمك في مختبر النهايات إنجازًا رياضيًا هذا الأسبوع."
  }
} satisfies Record<Exclude<LocaleCode, 'en'>, Copy['callbacks']>;
const fitTemplates = {
  "en": "Saved fitting preference: {fit}.",
  "zh-CN": "已保存的版型偏好：{fit}。",
  "zh-TW": "已儲存的版型偏好：{fit}。",
  "ja": "保存した着こなしの好み：{fit}。",
  "ko": "저장된 교복 핏 선호: {fit}.",
  "es": "Preferencia de ajuste guardada: {fit}.",
  "fr": "Coupe préférée enregistrée : {fit}.",
  "de": "Gespeicherte Passform: {fit}.",
  "pt-BR": "Preferência de ajuste salva: {fit}.",
  "hi": "सहेजी गई फिट की पसंद: {fit}।",
  "ar": "تفضيل القَصّة المحفوظ: {fit}."
} satisfies Record<LocaleCode,string>;
export const FIRST_TERM_COPY:Record<LocaleCode,Copy>=Object.fromEntries(Object.entries(labels).map(([k,v])=>[k,{...en,...v,fit:(x:string)=>fitTemplates[k as LocaleCode].replace('{fit}',x),callbacks:k==='en'?en.callbacks:localizedCallbacks[k as Exclude<LocaleCode,'en'>]}])) as Record<LocaleCode,Copy>;
export const FIRST_TERM_STAT_COPY:Record<LocaleCode,{energy:string;confidence:string}>={en:{energy:'Energy',confidence:'Confidence'},es:{energy:'Energía',confidence:'Confianza'},fr:{energy:'Énergie',confidence:'Confiance'},de:{energy:'Energie',confidence:'Selbstvertrauen'},'pt-BR':{energy:'Energia',confidence:'Confiança'},hi:{energy:'ऊर्जा',confidence:'आत्मविश्वास'},ko:{energy:'에너지',confidence:'자신감'},ja:{energy:'エネルギー',confidence:'自信'},'zh-CN':{energy:'精力',confidence:'自信'},'zh-TW':{energy:'精力',confidence:'自信'},ar:{energy:'الطاقة',confidence:'الثقة'}};
