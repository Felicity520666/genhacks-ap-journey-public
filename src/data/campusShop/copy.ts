import { copyByLocale, fill } from '../../i18n/copy';
import type { LocaleCode } from '../../i18n/types';
import type { ShopItem } from './catalog';

export const SHOP_COPY = copyByLocale([
  'everyday', 'merch', 'sportswear', 'formal', 'departments', 'racks', 'goShop', 'shopUnlock',
  'wallet', 'coins', 'buy', 'owned', 'purchased', 'short', 'hangerOnly', 'schoolHoodie', 'schoolKit',
  'tutoring', 'cuts', 'styles', 'extensions', 'colour', 'catalog', 'model', 'hairUnavailable',
  'equip', 'equipped', 'closet', 'tryOn',
], {
  en: ['Everyday', 'School Merch', 'Sportswear', 'Prom & Formal', 'Shop departments', 'Clothing rack', 'Go to Shop', 'The campus shop opens during Orientation Week.',
    'Coin balance', '{count} coins', 'Buy outfit', 'Owned', 'Added to your wardrobe.', 'You need {count} more coins.', 'Hanger preview only. This outfit needs character art before you can wear it.', '{school} hoodie', '{school} team kit',
    'AP peer tutoring', 'Cuts', 'Styles', 'Extensions', 'Colour', 'Salon catalogue', 'Catalogue model', 'This style needs matching art for your character. You can browse it without spending coins.',
    'Wear this look', 'Equipped', 'Owned clothing', 'Try on available looks'],
  'zh-CN': ['日常装', '校园周边', '运动装', '舞会与礼服', '商店分区', '服装架', '去服装店', '校园服装店将在迎新周开放。',
    '金币余额', '{count} 枚金币', '购买套装', '已拥有', '已加入你的衣柜。', '还差 {count} 枚金币。', '当前仅提供挂衣预览。等角色立绘准备好后，就能穿这套衣服。', '{school}连帽衫', '{school}队服',
    'AP 同伴辅导', '剪发', '造型', '接发', '染发', '发型图册', '图册模特', '这款发型需要与你的角色匹配的立绘。浏览图册无需花费金币。',
    '穿上这套衣服', '已穿戴', '已有服装', '试穿可用造型'],
  'zh-TW': ['日常服', '校園周邊', '運動服', '舞會與正式服裝', '商店分區', '服裝架', '前往服飾店', '校園服飾店將在迎新週開放。',
    '金幣餘額', '{count} 枚金幣', '購買套裝', '已擁有', '已加入你的衣櫃。', '還差 {count} 枚金幣。', '目前提供衣架預覽。等角色立繪準備好後，就能穿上這套衣服。', '{school}連帽上衣', '{school}隊服',
    'AP 同儕輔導', '剪髮', '造型', '接髮', '染髮', '髮型圖冊', '圖冊模特兒', '這款髮型需要與你角色相符的立繪。瀏覽圖冊無須花費金幣。',
    '穿上這套服裝', '已穿戴', '擁有的服裝', '試穿可用造型'],
  ja: ['普段着', '学校グッズ', 'スポーツウェア', 'プロム・フォーマル', '売り場', '服のラック', 'ショップへ', 'キャンパスショップはオリエンテーション週間に開きます。',
    '所持コイン', '{count} コイン', 'この服を買う', '所持済み', 'ワードローブに追加しました。', 'あと {count} コイン必要です。', 'ハンガーのプレビューです。着用にはキャラクター用のイラストが必要です。', '{school}のパーカー', '{school}のチームウェア',
    'AP ピアチューター', 'カット', 'ヘアアレンジ', 'エクステ', 'カラー', 'ヘアカタログ', 'カタログモデル', 'この髪型にはキャラクター専用のイラストが必要です。コインを使わずにカタログを見られます。',
    'この服を着る', '着用中', '持っている服', '着用できる服を試す'],
  ko: ['평상복', '학교 굿즈', '운동복', '프롬·정장', '매장 구역', '옷걸이 진열대', '상점으로 가기', '캠퍼스 상점은 오리엔테이션 주간에 문을 엽니다.',
    '보유 코인', '코인 {count}개', '의상 구매', '보유 중', '옷장에 추가했어요.', '코인 {count}개가 더 필요해요.', '옷걸이 미리 보기예요. 캐릭터용 그림이 준비되면 입을 수 있어요.', '{school} 후드티', '{school} 팀 유니폼',
    'AP 또래 튜터링', '커트', '스타일', '붙임머리', '염색', '헤어 카탈로그', '카탈로그 모델', '이 머리에는 캐릭터 전용 그림이 필요해요. 코인 없이 둘러볼 수 있어요.',
    '이 옷 입기', '착용 중', '보유 의상', '입을 수 있는 옷 입어 보기'],
  ar: ['ملابس يومية', 'ملابس المدرسة', 'ملابس رياضية', 'ملابس الحفل والرسمية', 'أقسام المتجر', 'رف الملابس', 'اذهب إلى المتجر', 'يفتح متجر الحرم خلال أسبوع التهيئة.',
    'رصيد العملات', '{count} عملة', 'اشترِ الزي', 'في خزانتك', 'أُضيف الزي إلى خزانتك.', 'تحتاج إلى {count} عملة إضافية.', 'هذا عرض للزي على علّاقة. يحتاج الزي إلى رسم مخصص لشخصيتك قبل ارتدائه.', 'كنزة بقلنسوة من {school}', 'طقم فريق {school}',
    'دروس AP بين الزملاء', 'قصّات', 'تسريحات', 'وصلات شعر', 'صبغات', 'دليل تسريحات الشعر', 'عارض الدليل', 'تحتاج هذه التسريحة إلى رسم ملائم لشخصيتك. يمكنك تصفّح الدليل دون إنفاق أي عملة.',
    'ارتدِ هذا الزي', 'قيد الارتداء', 'الملابس التي تملكها', 'جرّب الإطلالات المتاحة'],
  hi: ['रोज़मर्रा', 'स्कूल के कपड़े', 'खेल के कपड़े', 'प्रॉम और औपचारिक', 'दुकान के विभाग', 'कपड़ों का रैक', 'दुकान पर जाएँ', 'कैंपस की दुकान ओरिएंटेशन सप्ताह में खुलेगी।',
    'सिक्कों की शेष राशि', '{count} सिक्के', 'पोशाक खरीदें', 'आपके पास है', 'पोशाक अलमारी में रख दी गई।', 'आपको {count} और सिक्के चाहिए।', 'यह हैंगर पर पोशाक की झलक है। इसे पहनने के लिए आपके किरदार की अलग चित्रकारी चाहिए।', '{school} की हुडी', '{school} की टीम किट',
    'साथियों को AP पढ़ाएँ', 'हेयरकट', 'हेयरस्टाइल', 'हेयर एक्सटेंशन', 'बालों का रंग', 'सैलून कैटलॉग', 'कैटलॉग का मॉडल', 'इस हेयरस्टाइल के लिए आपके किरदार से मेल खाती चित्रकारी चाहिए। कैटलॉग देखने के लिए सिक्के नहीं लगते।',
    'यह पोशाक पहनें', 'पहनी हुई है', 'आपके कपड़े', 'उपलब्ध पोशाकें पहनकर देखें'],
  fr: ['Tenues du quotidien', 'Articles de l’école', 'Tenues de sport', 'Bal et tenues habillées', 'Rayons de la boutique', 'Portant à vêtements', 'Aller à la boutique', 'La boutique du campus ouvre pendant la semaine d’orientation.',
    'Solde de pièces', '{count} pièces', 'Acheter la tenue', 'Dans ta garde-robe', 'Tenue ajoutée à ta garde-robe.', 'Il te manque {count} pièces.', 'Aperçu sur cintre. Une illustration adaptée à ton personnage est nécessaire pour porter la tenue.', 'Sweat à capuche · {school}', 'Tenue d’équipe · {school}',
    'Tutorat AP entre élèves', 'Coupes', 'Coiffures', 'Extensions', 'Coloration', 'Catalogue du salon', 'Modèle du catalogue', 'Cette coiffure nécessite une illustration adaptée à ton personnage. Tu peux consulter le catalogue sans dépenser de pièces.',
    'Porter cette tenue', 'Tenue portée', 'Tes vêtements', 'Essayer les tenues disponibles'],
  de: ['Alltagskleidung', 'Schulartikel', 'Sportkleidung', 'Ball- und Festmode', 'Abteilungen', 'Kleiderständer', 'Zum Laden gehen', 'Der Campusladen öffnet in der Orientierungswoche.',
    'Münzguthaben', '{count} Münzen', 'Outfit kaufen', 'Im Kleiderschrank', 'Das Outfit liegt jetzt in deinem Kleiderschrank.', 'Dir fehlen noch {count} Münzen.', 'Vorschau am Kleiderbügel. Zum Tragen muss das Outfit noch für deine Figur gezeichnet werden.', 'Kapuzenpullover · {school}', 'Teamkleidung · {school}',
    'AP-Nachhilfe unter Mitschülern', 'Haarschnitte', 'Frisuren', 'Haarverlängerungen', 'Haarfarben', 'Frisurenkatalog', 'Katalogmodell', 'Für diese Frisur fehlt noch eine Zeichnung für deine Figur. Das Durchblättern kostet keine Münzen.',
    'Dieses Outfit tragen', 'Wird getragen', 'Deine Kleidung', 'Verfügbare Looks anprobieren'],
  es: ['Ropa diaria', 'Ropa de la escuela', 'Ropa deportiva', 'Baile y ropa formal', 'Secciones de la tienda', 'Perchero', 'Ir a la tienda', 'La tienda del campus abre durante la semana de orientación.',
    'Saldo de monedas', '{count} monedas', 'Comprar atuendo', 'En tu armario', 'El atuendo se añadió a tu armario.', 'Te faltan {count} monedas.', 'Vista en percha. Para ponerte el atuendo hace falta una ilustración de tu personaje con él.', 'Sudadera con capucha de {school}', 'Uniforme del equipo de {school}',
    'Tutoría de AP entre estudiantes', 'Cortes', 'Peinados', 'Extensiones', 'Coloración', 'Catálogo de la peluquería', 'Modelo del catálogo', 'Este peinado necesita una ilustración para tu personaje. Puedes consultar el catálogo sin gastar monedas.',
    'Ponerte este atuendo', 'Puesto', 'Tu ropa', 'Probarte los atuendos disponibles'],
  'pt-BR': ['Roupas do dia a dia', 'Artigos da escola', 'Roupas esportivas', 'Baile e trajes formais', 'Seções da loja', 'Arara de roupas', 'Ir à loja', 'A loja do campus abre durante a semana de orientação.',
    'Saldo de moedas', '{count} moedas', 'Comprar este conjunto', 'No guarda-roupa', 'Conjunto adicionado ao guarda-roupa.', 'Faltam {count} moedas.', 'Prévia no cabide. Para vestir este conjunto, seu personagem precisa de uma ilustração com ele.', 'Moletom com capuz · {school}', 'Uniforme do time · {school}',
    'Tutoria de AP entre colegas', 'Cortes', 'Penteados', 'Alongamentos', 'Coloração', 'Catálogo do salão', 'Modelo do catálogo', 'Este visual precisa de uma ilustração para seu personagem. Você pode navegar sem gastar moedas.',
    'Vestir este conjunto', 'Em uso', 'Suas roupas', 'Experimentar os visuais disponíveis'],
});

export const CLOTHING_NAMES = copyByLocale([
  'cream-cardigan-lilac-skirt', 'sage-hoodie-jeans', 'orange-varsity-chinos', 'navy-overshirt-trousers', 'campus-hoodie',
  'burgundy-training-kit', 'gold-track-kit', 'violet-basketball-kit', 'rose-prom-dress', 'midnight-prom-gown', 'ivory-formal-set', 'plum-formal-suit',
], {
  en: ['Cream Cardigan & Lilac Skirt', 'Sage Hoodie & Dark Jeans', 'Orange Varsity Jacket & Chinos', 'Navy Overshirt & Trousers', 'Campus Hoodie', 'Burgundy Training Kit', 'Gold Track Kit', 'Violet Basketball Kit', 'Rose Prom Dress', 'Midnight Prom Gown', 'Ivory Formal Set', 'Plum Formal Suit'],
  'zh-CN': ['奶油色开衫配淡紫裙', '鼠尾草绿连帽衫配深色牛仔裤', '橘色校队夹克配斜纹裤', '藏蓝外搭衬衫配长裤', '校园连帽衫', '酒红色训练服', '金色田径服', '紫罗兰色篮球服', '玫瑰色舞会裙', '午夜蓝舞会礼服', '象牙白正装套装', '梅紫色正装西服'],
  'zh-TW': ['奶油色開襟衫配淡紫裙', '鼠尾草綠連帽上衣配深色牛仔褲', '橘色校隊外套配斜紋褲', '深藍外搭襯衫配長褲', '校園連帽上衣', '酒紅色訓練服', '金色田徑服', '紫羅蘭色籃球服', '玫瑰色舞會洋裝', '午夜藍舞會禮服', '象牙白正式套裝', '梅紫色正式西裝'],
  ja: ['クリーム色のカーディガンとライラック色のスカート', 'セージ色のパーカーと濃色ジーンズ', 'オレンジのスタジャンとチノパン', 'ネイビーのオーバーシャツとスラックス', 'キャンパスパーカー', 'バーガンディのトレーニングウェア', 'ゴールドの陸上ウェア', 'すみれ色のバスケットボールウェア', 'ローズ色のプロムドレス', 'ミッドナイトブルーのプロムドレス', 'アイボリーのフォーマルセット', 'プラム色のフォーマルスーツ'],
  ko: ['크림색 카디건과 라일락색 스커트', '세이지색 후드티와 짙은 청바지', '주황색 야구 점퍼와 치노 팬츠', '남색 오버셔츠와 슬랙스', '캠퍼스 후드티', '버건디 훈련복', '금색 육상복', '보라색 농구복', '장밋빛 프롬 드레스', '한밤색 프롬 롱드레스', '아이보리 정장 세트', '자두색 정장'],
  ar: ['سترة كريمية وتنورة ليلكية', 'كنزة خضراء بقلنسوة وجينز داكن', 'سترة فريق برتقالية وبنطال قطني', 'قميص كحلي خارجي وبنطال', 'كنزة الحرم بقلنسوة', 'طقم تدريب خمري', 'طقم جري ذهبي', 'طقم كرة سلة بنفسجي', 'فستان حفل وردي', 'فستان حفل بلون أزرق ليلي', 'طقم رسمي عاجي', 'بدلة رسمية أرجوانية'],
  hi: ['क्रीम कार्डिगन और हल्की बैंगनी स्कर्ट', 'सेज हरी हुडी और गहरी जीन्स', 'नारंगी टीम जैकेट और चीनो पैंट', 'नेवी ओवरशर्ट और पतलून', 'कैंपस हुडी', 'बरगंडी अभ्यास किट', 'सुनहरी दौड़ किट', 'बैंगनी बास्केटबॉल किट', 'गुलाबी प्रॉम ड्रेस', 'गहरे नीले रंग का प्रॉम गाउन', 'हाथीदाँत रंग का औपचारिक सेट', 'आलूबुखारे रंग का औपचारिक सूट'],
  fr: ['Cardigan crème et jupe lilas', 'Sweat vert sauge et jean foncé', 'Veste de sport orange et chino', 'Surchemise marine et pantalon', 'Sweat à capuche du campus', 'Tenue d’entraînement bordeaux', 'Tenue d’athlétisme dorée', 'Tenue de basket violette', 'Robe de bal rose', 'Robe longue bleu nuit', 'Ensemble habillé ivoire', 'Costume habillé prune'],
  de: ['Cremefarbene Strickjacke und fliederfarbener Rock', 'Salbeigrüner Hoodie und dunkle Jeans', 'Orange Collegejacke und Chinohose', 'Marineblaues Überhemd und Stoffhose', 'Campus-Kapuzenpullover', 'Bordeauxrotes Trainingsset', 'Goldenes Laufset', 'Violettes Basketballset', 'Rosafarbenes Ballkleid', 'Mitternachtsblaues Ballkleid', 'Elfenbeinfarbenes Festensemble', 'Pflaumenfarbener Festanzug'],
  es: ['Cárdigan crema y falda lila', 'Sudadera verde salvia y vaqueros oscuros', 'Chaqueta deportiva naranja y pantalones chinos', 'Sobrecamisa azul marino y pantalones', 'Sudadera del campus', 'Conjunto de entrenamiento burdeos', 'Uniforme dorado de atletismo', 'Uniforme violeta de baloncesto', 'Vestido rosa de baile', 'Vestido largo de baile azul noche', 'Conjunto formal marfil', 'Traje formal color ciruela'],
  'pt-BR': ['Cardigã creme e saia lilás', 'Moletom verde-sálvia e jeans escuros', 'Jaqueta esportiva laranja e calça chino', 'Sobrecamisa azul-marinho e calça', 'Moletom do campus', 'Conjunto de treino bordô', 'Uniforme dourado de atletismo', 'Uniforme violeta de basquete', 'Vestido rosa de baile', 'Vestido longo de baile azul-noite', 'Conjunto formal marfim', 'Terno formal cor de ameixa'],
});

export const HAIR_NAMES = copyByLocale([
  'textured-crop', 'layered-bob', 'curly-lob', 'long-layers', 'curly-ponytail', 'braid-extensions', 'pink-waves', 'copper-curls',
], {
  en: ['Short Textured Crop', 'Layered Bob', 'Curly Long Bob', 'Long Straight Layers', 'High Curly Ponytail', 'Long Braid Extensions', 'Bright Pink', 'Copper Auburn'],
  'zh-CN': ['短碎发', '层次波波头', '中长卷发波波头', '层次长直发', '高卷马尾', '长辫接发', '亮粉色', '铜红棕色'],
  'zh-TW': ['俐落短碎髮', '層次鮑伯頭', '中長捲髮鮑伯頭', '層次長直髮', '高捲馬尾', '長辮接髮', '亮粉色', '銅紅棕色'],
  ja: ['束感ショート', 'レイヤーボブ', 'カーリーロングボブ', 'ストレートロングレイヤー', '高めのカーリーポニー', 'ロング三つ編みエクステ', 'ブライトピンク', 'カッパーオーバーン'],
  ko: ['질감 있는 짧은 크롭', '레이어드 단발', '곱슬 긴 단발', '긴 생머리 레이어', '높게 묶은 곱슬 포니테일', '긴 땋은 붙임머리', '선명한 분홍색', '구리빛 적갈색'],
  ar: ['قصّة قصيرة مدرّجة', 'قصّة قصيرة بطبقات', 'قصّة متوسطة مجعّدة', 'شعر طويل مستقيم بطبقات', 'ذيل حصان مرتفع ومجعّد', 'وصلات ضفيرة طويلة', 'وردي زاهٍ', 'كستنائي نحاسي'],
  hi: ['छोटे टेक्सचर्ड बाल', 'परतों वाला बॉब', 'घुँघराला लंबा बॉब', 'लंबे सीधे बालों की परतें', 'ऊँची घुँघराली पोनीटेल', 'लंबी चोटी के एक्सटेंशन', 'चमकीला गुलाबी', 'ताँबई लाल-भूरा'],
  fr: ['Coupe courte texturée', 'Carré dégradé', 'Carré long bouclé', 'Longueurs lisses dégradées', 'Queue-de-cheval haute et bouclée', 'Extensions en longues tresses', 'Rose vif', 'Auburn cuivré'],
  de: ['Strukturierter Kurzhaarschnitt', 'Gestufter Bob', 'Lockiger Long Bob', 'Langes glattes Haar mit Stufen', 'Hoher lockiger Pferdeschwanz', 'Lange Flecht-Extensions', 'Leuchtendes Rosa', 'Kupferrotbraun'],
  es: ['Corte corto con textura', 'Melena corta a capas', 'Melena media rizada', 'Pelo largo liso a capas', 'Coleta alta rizada', 'Extensiones de trenzas largas', 'Rosa intenso', 'Castaño rojizo cobrizo'],
  'pt-BR': ['Corte curto texturizado', 'Chanel repicado', 'Long bob cacheado', 'Cabelo longo liso em camadas', 'Rabo de cavalo alto e cacheado', 'Alongamento de tranças longas', 'Rosa vibrante', 'Castanho acobreado'],
});

export function clothingName(locale: LocaleCode, item: ShopItem, schoolName?: string) {
  if (!item.school) return CLOTHING_NAMES[locale][item.id as keyof typeof CLOTHING_NAMES.en];
  return fill(SHOP_COPY[locale][item.department === 'merch' ? 'schoolHoodie' : 'schoolKit'], { school: schoolName ?? item.school });
}

export function coinLabel(locale: LocaleCode, count: number) {
  return fill(SHOP_COPY[locale].coins, { count: new Intl.NumberFormat(locale).format(count) });
}
