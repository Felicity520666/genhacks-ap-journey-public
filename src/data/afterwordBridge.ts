import type { LocaleCode } from '../i18n/types';
import { copyByLocale } from '../i18n/copy';

export const AFTERWORD_NEW_LINES = copyByLocale(['prep', 'call', 'later'], {
  en: ['I nudged the glass of water toward your hand. From the doorway I heard you tell a friend, “Wait, let me try explaining it another way.”', 'When we finally spoke, I asked who you’d sat with at lunch. I smiled when you told me their names.', 'You called to say you finally knew how to explain the problem. I settled back into the cushions. “Go ahead. I’m listening.”'],
  'zh-CN': ['我把水杯往你手边推了推。站在门口，我听见你对朋友说：「等等，我换个讲法试试。」','终于通上电话时，我问你午饭和谁坐在一起。听你说出他们的名字，我笑了。','你打电话说终于知道怎么讲那道题了。我靠回坐垫上。「你讲吧，妈妈听着呢。」'],
  'zh-TW': ['我把水杯往你手邊推了推。站在門口，我聽見你對朋友說：「等等，我換個講法試試。」','終於通上電話時，我問你午飯和誰坐在一起。聽你說出他們的名字，我笑了。','你打電話說終於知道怎麼講那道題了。我靠回坐墊上。「你講吧，媽媽聽著呢。」'],
  ja: ['水の入ったコップをあなたの手元へそっと寄せた。戸口で、友だちに「待って、別の説明を試してみるね」と話す声が聞こえた。','ようやく電話で話せたとき、お昼に誰と座ったか聞いた。名前を聞いて、思わず笑顔になった。','あの問題の説明の仕方がやっと分かったと電話をくれた。私はクッションにもたれた。「話してごらん。聞いているよ。」'],
  ko: ['네 손 가까이로 물컵을 살짝 밀어 줬어. 문가에서 네가 친구에게 “잠깐, 다른 방법으로 설명해 볼게” 하는 말을 들었지.','드디어 통화했을 때 점심을 누구와 먹었는지 물었어. 네가 이름을 말하자 나도 모르게 웃었지.','그 문제를 어떻게 설명할지 드디어 알았다며 전화했지. 나는 쿠션에 기대었어. “말해 봐. 듣고 있어.”'],
  es: ['Te acerqué el vaso de agua a la mano. Desde la puerta te oí decirle a un amigo: «Espera, voy a intentar explicarlo de otra manera».','Cuando por fin hablamos, te pregunté con quién te habías sentado a comer. Sonreí al oír sus nombres.','Me llamaste para decirme que por fin sabías explicar el problema. Me acomodé entre los cojines. «Adelante. Te escucho».'],
  fr: ['J’ai poussé le verre d’eau vers ta main. Depuis la porte, je t’ai entendu dire à un ami : « Attends, je vais essayer de l’expliquer autrement. »','Quand on s’est enfin parlé, je t’ai demandé avec qui tu avais déjeuné. J’ai souri en entendant leurs prénoms.','Tu m’as appelé pour me dire que tu savais enfin expliquer le problème. Je me suis calée dans les coussins. « Vas-y. Je t’écoute. »'],
  de: ['Ich schob das Wasserglas näher an deine Hand. Von der Tür aus hörte ich dich zu einem Freund sagen: „Warte, ich versuche es anders zu erklären.“','Als wir endlich sprachen, fragte ich, neben wem du beim Mittagessen gesessen hattest. Bei den Namen musste ich lächeln.','Du riefst an und sagtest, du wüsstest endlich, wie man die Aufgabe erklärt. Ich lehnte mich in die Kissen zurück. „Erzähl. Ich höre zu.“'],
  'pt-BR': ['Empurrei o copo de água para perto da sua mão. Da porta, ouvi você dizer a um amigo: “Espera, vou tentar explicar de outro jeito.”','Quando enfim conversamos, perguntei com quem você tinha se sentado no almoço. Sorri ao ouvir os nomes.','Você ligou para contar que finalmente sabia explicar o problema. Recostei nas almofadas. “Pode falar. Estou ouvindo.”'],
  hi: ['मैंने पानी का गिलास तुम्हारे हाथ के पास खिसका दिया। दरवाज़े से मैंने तुम्हें दोस्त से कहते सुना, “रुको, मैं इसे दूसरे तरीके से समझाकर देखूँ।”','जब आख़िरकार बात हुई, मैंने पूछा कि दोपहर के खाने में तुम किसके साथ बैठे थे। नाम सुनकर मैं मुस्कुराई।','तुमने फ़ोन करके कहा कि आख़िर समझ आ गया कि सवाल कैसे समझाना है। मैं कुशन पर टिक गई। “बोलो। मैं सुन रही हूँ।”'],
  ar: ['دفعت كوب الماء برفق نحو يدك. ومن عند الباب سمعتك تقول لصديق: «انتظر، دعني أحاول شرحها بطريقة أخرى».','حين تحدثنا أخيرًا سألتك مع من جلست وقت الغداء. ابتسمت حين سمعت أسماءهم.','اتصلت لتقول إنك عرفت أخيرًا كيف تشرح المسألة. أسندت ظهري إلى الوسائد. «تابع، أنا أسمعك».'],
});

export const AFTERWORD_ACCEPTANCE: Record<LocaleCode, string> = {
  en: 'When you earned your place at that school, I read the news three times. That first week, I kept reaching for the phone. I wondered who you were sitting with at lunch, and whether you’d already found someone you could laugh with.',
  'zh-CN': '知道你靠自己的努力考进了那所学校，我把消息来回看了三遍。开学头几天，我几次拿起手机，又想着你也许正和新同学吃饭。那几天我最想知道的，就是你身边有没有一个能和你一起笑的人。',
  'zh-TW': '知道你靠自己的努力考進了那所學校，我把消息看了三遍。開學頭幾天，我幾次拿起手機，又想著你也許正和新同學吃飯。我最想知道的，就是你身邊有沒有一個能和你一起笑的人。',
  es: 'Cuando ganaste tu plaza en esa escuela, leí la noticia tres veces. Esa primera semana, miraba el teléfono pensando con quién almorzarías y si ya habías encontrado a alguien con quien reírte.',
  'pt-BR': 'Quando você conquistou sua vaga naquela escola, li a notícia três vezes. Na primeira semana, eu pegava o telefone pensando com quem você almoçava e se já tinha alguém com quem rir.',
  fr: 'Quand tu as décroché ta place dans cette école, j’ai relu la nouvelle trois fois. La première semaine, je prenais souvent mon téléphone en me demandant avec qui tu déjeunais et si tu avais déjà trouvé quelqu’un avec qui rire.',
  de: 'Als du dir deinen Platz an dieser Schule erarbeitet hattest, las ich die Nachricht dreimal. In der ersten Woche griff ich oft zum Telefon und fragte mich, mit wem du zu Mittag aßt und mit wem du schon lachen konntest.',
  hi: 'जब तुम्हें अपनी मेहनत से उस स्कूल में दाखिला मिला, मैंने खबर तीन बार पढ़ी। पहले हफ़्ते बार-बार फ़ोन उठाती थी। सोचती थी, दोपहर का खाना किसके साथ खाते होगे, और क्या वहाँ कोई मिला जिसके साथ हँस सको।',
  ar: 'حين حصلت على مقعدك في تلك المدرسة بفضل اجتهادك، قرأت الخبر ثلاث مرات. في الأسبوع الأول كنت أمد يدي إلى الهاتف وأتساءل مع من تتناول الغداء، وهل وجدت من تضحك معه.',
  ko: '네 노력으로 그 학교에 합격했다는 소식을 세 번이나 읽었어. 첫 주에는 자꾸 전화기에 손이 갔지. 점심은 누구랑 먹는지, 벌써 같이 웃을 친구가 생겼는지 궁금했어.',
  ja: 'あなたが自分の力であの学校に受かったとき、お知らせを三回も読み返したの。最初の一週間は何度も電話に手が伸びたわ。お昼は誰と食べてるかな、一緒に笑える子はできたかなって。',
};
