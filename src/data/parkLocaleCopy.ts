import type { LocaleCode } from '../i18n/types';
import { PARK_COPY_AR, PARK_COPY_ZH_CN, PARK_COPY_ZH_TW, PARK_TEACHER_ZH_TW } from './storyNodes';

type ParkCopy = typeof PARK_COPY_ZH_CN;
function park(open: string[], decisions: string[], team: string[], track: string[], next: string): ParkCopy {
  return {
    'childhood-home-played': { lines: open, choices: decisions },
    'childhood-park-team': { lines: team, choices: [next] },
    'childhood-park-track': { lines: track, choices: [next] },
  };
}

export const PARK_COPY: Record<Exclude<LocaleCode, 'en'>, ParkCopy> = {
  ar: PARK_COPY_AR, 'zh-CN': PARK_COPY_ZH_CN, 'zh-TW': PARK_COPY_ZH_TW,
  ja: park(
    ['ねえ、私の紙飛行機を飛ばしてみない？ 片方の翼に星を貼ったから、向きが変わるのが見えるよ。', 'ベンチの向こうへ飛ばすと、風が片方の翼を持ち上げ、紙飛行機は生け垣の奥へ消えた。', 'ノートの最後の白紙だったのに！ どこに飛んでいったか見た人いる？'],
    ['ブランコのそばの子たちに聞く', '風を追って生け垣の裏へ回る'],
    ['ブランコのそばの子たちは、頭の上を通ったと言う。一人が滑り台の下に紙の端を見つけた。', '先はしわになったけれど、星は無事。膝の上で紙を伸ばした。', 'あと三回飛ばして、落ちた場所にチョークで印をつけた。雨が降る前にノートに写そう。'],
    ['あの葉っぱを見て。ベンチの向こうへ、紙飛行機と同じ方向に飛んでる。', '葉っぱを追って生け垣を回ると、草むらに紙飛行機があった。風の当たらない側からもう一度飛ばす。', '敷石を三枚分飛んだね。ノートに書いておく？'],
    '翌朝、授業へ行く'),
  ko: park(
    ['있잖아, 내 종이비행기 날려 볼래? 한쪽 날개에 별을 붙여서 도는 모습이 잘 보여.', '벤치 너머로 날리자 바람이 한쪽 날개를 들어 올렸고 종이비행기는 울타리 뒤로 사라졌다.', '내 공책의 마지막 빈 종이였는데! 어디로 날아갔는지 본 사람 있어?'],
    ['그네 옆 아이들에게 물어보기', '바람을 따라 울타리 뒤로 가 보기'],
    ['그네 옆 아이들은 머리 위로 날아갔다고 한다. 한 아이가 미끄럼틀 아래에서 종이 귀퉁이를 발견했다.', '앞부분은 구겨졌지만 별은 그대로였다. 무릎 위에 종이를 펴 놓았다.', '세 번 더 날리고 착륙 지점을 분필로 표시했다. 비가 오기 전에 공책에 옮겨 그려야지.'],
    ['저 나뭇잎을 봐. 종이비행기처럼 벤치 너머로 날아가고 있어.', '나뭇잎을 따라 울타리를 돌아가니 풀밭에 종이비행기가 있었다. 바람이 덜 부는 쪽에서 한 번 더 날려 봤다.', '바닥 돌 세 장을 지나갔어. 공책에 적어 둘까?'],
    '다음 날 아침 수업에 가기'),
  hi: park(
    ['अरे, मेरा कागज़ का ग्लाइडर उड़ाकर देखोगे? एक पंख पर तारा लगाया है, ताकि उसका घूमना दिखे।', 'ग्लाइडर बेंच के पार जाता है। हवा का झोंका एक पंख उठाता है और वह झाड़ियों के पीछे ओझल हो जाता है।', 'वह मेरी कॉपी का आखिरी कोरा पन्ना था! किसी ने देखा, वह कहाँ गया?'],
    ['झूलों के पास बच्चों से पूछें', 'हवा की दिशा में झाड़ियों के पीछे जाएँ'],
    ['झूलों के पास बच्चे बताते हैं कि वह उनके सिर के ऊपर से गया। एक बच्चे को फिसलपट्टी के नीचे कागज़ का कोना दिखा।', 'उसकी नोक मुड़ गई, पर तारा वहीं है। कागज़ को घुटने पर रखकर सीधा किया।', 'हमने उसे तीन बार और उड़ाया और हर बार उतरने की जगह पर खड़िया से निशान लगाया। बारिश से पहले ये निशान कॉपी में बना लूँ।'],
    ['उन पत्तों को देखो। वे बेंच के पार उसी दिशा में उड़ रहे हैं जिस ओर हमारा ग्लाइडर गया था।', 'पत्तों के पीछे झाड़ियों के उस पार घास में ग्लाइडर मिल गया। हमने हवा से बची तरफ़ से उसे फिर उड़ाया।', 'इस बार वह फ़र्श की तीन टाइलों के पार गया। मेरी कॉपी में लिख लें?'],
    'अगली सुबह कक्षा में जाएँ'),
  fr: park(
    ['Hé, tu veux essayer mon planeur en papier ? J’ai collé une étoile sur une aile pour qu’on le voie tourner.', 'Tu le lances par-dessus le banc. Une rafale soulève une aile et le planeur disparaît derrière la haie.', 'C’était la dernière page blanche de mon carnet ! Quelqu’un a vu où elle est passée ?'],
    ['Demander aux enfants près des balançoires', 'Suivre le vent derrière la haie'],
    ['Les enfants près des balançoires disent qu’il leur est passé au-dessus de la tête. L’un aperçoit un coin de papier sous le toboggan.', 'Le nez est froissé, mais l’étoile est toujours là. Tu aplatis le papier sur ton genou.', 'On le lance encore trois fois et on marque chaque point d’atterrissage à la craie. Je vais recopier les marques dans mon carnet avant la pluie.'],
    ['Regarde ces feuilles : elles passent le banc dans le même sens que notre planeur.', 'Tu suis les feuilles autour de la haie et retrouves le planeur dans l’herbe. On le relance du côté abrité.', 'Il a franchi trois dalles. On le note dans mon carnet ?'],
    'Aller en cours le lendemain matin'),
  de: park(
    ['Hey, willst du meinen Papierflieger ausprobieren? Auf einem Flügel klebt ein Stern, damit wir sehen, wie er sich dreht.', 'Du wirfst ihn über die Bank. Eine Böe hebt einen Flügel an und der Flieger verschwindet hinter der Hecke.', 'Das war die letzte leere Seite in meinem Heft! Hat jemand gesehen, wo sie hingeflogen ist?'],
    ['Die Kinder an den Schaukeln fragen', 'Dem Wind um die Hecke folgen'],
    ['Die Kinder an den Schaukeln sagen, er sei über ihre Köpfe geflogen. Eines entdeckt unter der Rutsche eine Ecke Papier.', 'Die Spitze ist zerknittert, aber der Stern ist noch da. Du streichst das Papier auf deinem Knie glatt.', 'Wir lassen ihn noch dreimal fliegen und markieren jede Landestelle mit Kreide. Vor dem Regen zeichne ich die Markierungen in mein Heft.'],
    ['Schau dir die Blätter an. Sie wehen an der Bank vorbei, genau wie unser Papierflieger.', 'Du folgst den Blättern um die Hecke und findest den Flieger im Gras. Wir lassen ihn von der windgeschützten Seite noch einmal fliegen.', 'Er ist über drei Pflastersteine geflogen. Sollen wir das in mein Heft schreiben?'],
    'Am nächsten Morgen zum Unterricht gehen'),
  es: park(
    ['¡Oye! ¿Quieres probar mi planeador de papel? Le pegué una estrella en un ala para ver cómo gira.', 'Lo lanzas por encima del banco. Una ráfaga levanta un ala y el planeador desaparece detrás del seto.', '¡Era la última hoja en blanco de mi cuaderno! ¿Alguien vio adónde fue?'],
    ['Preguntar a los niños junto a los columpios', 'Seguir el viento detrás del seto'],
    ['Los niños de los columpios dicen que les pasó por encima. Uno ve una esquina de papel debajo del tobogán.', 'La punta se arrugó, pero la estrella sigue ahí. Alisas el papel sobre tu rodilla.', 'Lo lanzamos otras tres veces y marcamos con tiza cada punto de aterrizaje. Quiero copiar las marcas en mi cuaderno antes de que llueva.'],
    ['Mira esas hojas. El viento las lleva más allá del banco, hacia donde fue el planeador.', 'Sigues las hojas alrededor del seto y encuentras el planeador en la hierba. Lo lanzamos otra vez desde el lado resguardado.', 'Voló por encima de tres losas. ¿Lo apuntamos en mi cuaderno?'],
    'Ir a clase a la mañana siguiente'),
  'pt-BR': park(
    ['Ei, quer testar meu planador de papel? Colei uma estrela numa asa para a gente ver como ele gira.', 'Você lança o planador por cima do banco. Uma rajada levanta uma asa e ele some atrás da cerca viva.', 'Era a última folha em branco do meu caderno! Alguém viu para onde foi?'],
    ['Perguntar às crianças perto dos balanços', 'Seguir o vento por trás da cerca viva'],
    ['As crianças perto dos balanços dizem que ele passou por cima delas. Uma vê um canto de papel debaixo do escorregador.', 'O bico amassou, mas a estrela continua lá. Você alisa o papel no joelho.', 'A gente faz mais três lançamentos e marca cada pouso com giz. Vou copiar as marcas no meu caderno antes que chova.'],
    ['Olhe aquelas folhas. O vento leva todas para além do banco, na direção em que o planador foi.', 'Você segue as folhas, dá a volta na cerca viva e acha o planador na grama. A gente lança de novo do lado protegido do vento.', 'Ele passou por três lajotas. Vamos anotar no meu caderno?'],
    'Ir para a aula na manhã seguinte'),
};

export const PARK_TEACHER: Record<LocaleCode, {team: string; track: string}> = {
  en: { team: 'Mina showed me where you marked the landings. Everyone standing in a different spot noticed something different.', track: 'Mina showed me the three paving stones you counted. Changing where you start can help you see a pattern you missed.' },
  'zh-CN': { team: '米娜给我看了你们画的落点记号。大家站在不同的地方，看到的东西也不一样。', track: '米娜给我看了你记下的三块地砖。换一处起点，有时就能看出原来忽略的规律。' },
  'zh-TW': PARK_TEACHER_ZH_TW,
  ar: { team: 'أرتني مينا علامات الهبوط. لاحظ كل شخص شيئًا مختلفًا لأنه كان يقف في مكان مختلف.', track: 'أرتني مينا البلاطات الثلاث التي عددتها. قد يساعدك تغيير نقطة البداية في ملاحظة نمط لم تنتبه له.' },
  ja: { team: 'ミナが着地の印を見せてくれました。立つ場所が違うと、見えることも変わりますね。', track: 'ミナが、敷石を三枚数えたと教えてくれました。出発点を変えると、見落としていた規則が見えることがあります。' },
  ko: { team: '미나가 착륙 지점에 표시한 곳을 보여 줬어요. 서 있는 곳이 다르면 보이는 것도 다르지요.', track: '미나가 여러분이 센 바닥 돌 세 장을 보여 줬어요. 출발점을 바꾸면 놓쳤던 규칙이 보이기도 해요.' },
  hi: { team: 'मीना ने मुझे उतरने की जगहों के निशान दिखाए। अलग-अलग जगह खड़े लोगों ने अलग बातें देखीं।', track: 'मीना ने मुझे वे तीन टाइलें दिखाईं जिन्हें तुमने गिना था। शुरुआत बदलने से कभी-कभी छूटा हुआ पैटर्न दिख जाता है।' },
  fr: { team: 'Mina m’a montré vos marques d’atterrissage. Chacun a remarqué autre chose selon l’endroit où il se tenait.', track: 'Mina m’a montré les trois dalles que vous avez comptées. En changeant de point de départ, on découvre parfois une régularité qui nous avait échappé.' },
  de: { team: 'Mina hat mir eure Landemarkierungen gezeigt. Je nachdem, wo man stand, fielen einem andere Dinge auf.', track: 'Mina hat mir die drei Pflastersteine gezeigt, die ihr gezählt habt. Ein anderer Ausgangspunkt kann ein übersehenes Muster sichtbar machen.' },
  es: { team: 'Mina me enseñó dónde marcaron los aterrizajes. Cada persona vio algo distinto según dónde estaba.', track: 'Mina me enseñó las tres losas que contaron. Cambiar el punto de partida a veces ayuda a ver un patrón que se nos había escapado.' },
  'pt-BR': { team: 'Mina me mostrou onde vocês marcaram os pousos. Cada pessoa percebeu algo diferente, dependendo de onde estava.', track: 'Mina me mostrou as três lajotas que vocês contaram. Mudar o ponto de partida pode revelar um padrão que passou despercebido.' },
};

export const RIVERA_HANDOFF: Record<LocaleCode, string> = {
  en: 'Ms. Rivera steps away to help another group. Mina comes over with her notebook.',
  'zh-CN': '里维拉老师走去帮助另一组。米娜拿着笔记本走了过来。',
  'zh-TW': '里維拉老師走去幫另一組。米娜拿著筆記本走了過來。',
  ja: 'リベラ先生は別の班を手伝いに行った。ミナがノートを持ってやって来る。',
  ko: '리베라 선생님은 다른 모둠을 도우러 간다. 미나가 공책을 들고 다가온다.',
  ar: 'تذهب الآنسة ريفيرا لمساعدة مجموعة أخرى، وتقترب مينا وهي تحمل دفترها.',
  hi: 'मिस रिवेरा दूसरे समूह की मदद करने चली जाती हैं। मीना अपनी कॉपी लेकर पास आती है।',
  fr: 'Mme Rivera va aider un autre groupe. Mina s’approche avec son carnet.',
  de: 'Frau Rivera hilft einer anderen Gruppe. Mina kommt mit ihrem Heft herüber.',
  es: 'La profesora Rivera se va a ayudar a otro grupo. Mina se acerca con su cuaderno.',
  'pt-BR': 'A professora Rivera vai ajudar outro grupo. Mina se aproxima com o caderno.',
};
