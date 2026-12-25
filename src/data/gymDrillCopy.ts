import type { LocaleCode } from '../i18n/types';
const keys = ["power","basketballGuide","volleyballGuide","relaxed","relaxedGuide","timing","zone"] as const;
const rows = {
  'en': ["Shot power","Aim at the hoop and set enough power to reach it.","Choose the highlighted zone and serve when the marker reaches the middle.","Relaxed practice","Choose the highlighted zone and serve at your own pace.","Serve timing","Zone"],
  'zh-CN': ["投篮力度","对准篮筐并调整力度，让球够得到。","选择亮起的区域，在标记到达中间时发球。","轻松练习","选择亮起的区域，按自己的节奏发球。","发球时机","区域"],
  'zh-TW': ["投籃力道","對準籃框並調整力道，讓球能到達。","選擇亮起的區域，在標記到達中間時發球。","輕鬆練習","選擇亮起的區域，依自己的步調發球。","發球時機","區域"],
  'ja': ["シュートの強さ","ゴールを狙い、届くように強さを調整しよう。","光っているゾーンを選び、目印が中央に来たらサーブしよう。","ゆっくり練習","光っているゾーンを選び、自分のペースでサーブしよう。","サーブのタイミング","ゾーン"],
  'ko': ["슛의 힘","골대를 겨냥하고 공이 닿도록 힘을 조절하세요.","빛나는 구역을 선택하고 표시가 중앙에 올 때 서브하세요.","느긋한 연습","빛나는 구역을 선택하고 원하는 때에 서브하세요.","서브 타이밍","구역"],
  'ar': ["قوة الرمية","صوّب نحو السلة واضبط القوة حتى تصل إليها الكرة.","اختر المنطقة المضيئة وأرسل الكرة عندما يبلغ المؤشر المنتصف.","تدريب هادئ","اختر المنطقة المضيئة وأرسل الكرة على مهل.","توقيت الإرسال","المنطقة"],
  'hi': ["शॉट की ताकत","बास्केट पर निशाना लगाएँ और गेंद वहाँ पहुँचाने के लिए ताकत चुनें।","चमकता क्षेत्र चुनें और निशान बीच में आने पर सर्व करें।","आराम से अभ्यास","चमकता क्षेत्र चुनें और अपने समय पर सर्व करें।","सर्व का समय","क्षेत्र"],
  'fr': ["Puissance du tir","Vise le panier et règle la puissance pour l’atteindre.","Choisis la zone éclairée et sers quand le repère atteint le milieu.","Entraînement détente","Choisis la zone éclairée et sers à ton rythme.","Moment du service","Zone"],
  'de': ["Wurfkraft","Ziele auf den Korb und stelle genug Kraft ein, um ihn zu erreichen.","Wähle die markierte Zone und schlag auf, wenn die Markierung die Mitte erreicht.","Entspannt üben","Wähle die markierte Zone und schlag in deinem Tempo auf.","Aufschlagzeitpunkt","Zone"],
  'es': ["Potencia del tiro","Apunta a la canasta y ajusta la potencia para llegar.","Elige la zona iluminada y saca cuando el indicador llegue al centro.","Práctica relajada","Elige la zona iluminada y saca a tu ritmo.","Momento del saque","Zona"],
  'pt-BR': ["Força do arremesso","Mire na cesta e ajuste a força para alcançá-la.","Escolha a zona iluminada e saque quando o marcador chegar ao meio.","Treino tranquilo","Escolha a zona iluminada e saque no seu ritmo.","Momento do saque","Zona"],
} satisfies Record<LocaleCode, readonly string[]>;
export function gymDrillCopy(locale: LocaleCode) {
  const [wing, enter, backToWing] = wingCopy[locale];
  return { ...Object.fromEntries(keys.map((key, index) => [key, rows[locale][index]])) as Record<typeof keys[number], string>,
    wing, enter, backToWing };
}

const wingCopy = {
  'en': ["Athletics Wing","Enter Gym","Back to Athletics Wing"],
  'zh-CN': ["体育翼楼","进入体育馆","返回体育翼楼"],
  'zh-TW': ["體育翼樓","進入體育館","返回體育翼樓"],
  'ja': ["体育棟","体育館に入る","体育棟へ戻る"],
  'ko': ["체육동","체육관 들어가기","체육동으로 돌아가기"],
  'ar': ["جناح الرياضة","ادخل الصالة الرياضية","عُد إلى جناح الرياضة"],
  'hi': ["खेल प्रभाग","खेल हॉल में जाएँ","खेल प्रभाग में लौटें"],
  'fr': ["Aile sportive","Entrer au gymnase","Revenir à l’aile sportive"],
  'de': ["Sporttrakt","Sporthalle betreten","Zurück zum Sporttrakt"],
  'es': ["Ala deportiva","Entrar al pabellón","Volver al ala deportiva"],
  'pt-BR': ["Ala esportiva","Entrar no ginásio","Voltar à ala esportiva"],
} satisfies Record<LocaleCode, readonly [string, string, string]>;
