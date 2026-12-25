import { copyByLocale } from '../../i18n/copy';
import type { LocaleCode } from '../../i18n/types';
import english from './resources.en.json';

const sources = ['angles', 'front', 'crane', 'videoCrane'] as const;
const copy = copyByLocale([
  'angles', 'anglesNote', 'front', 'frontNote', 'crane', 'craneNote', 'videoCrane', 'videoCraneNote',
], {
  en: [english[0].title,english[0].note,english[1].title,english[1].note,english[2].title,english[2].note,english[3].title,english[3].note],
  'zh-CN': ['从不同角度画头部','先用简单的形状搭出头部，再练习从三个角度画同一个头部。','画正面人像','先画出头部的结构，确认五官的位置，再添加细节。','纸鹤 · 逐步折叠','按自己的节奏跟着图解折。先用废纸练习折出清楚的折痕。','纸鹤 · 视频和可打印指南','可以边折边看工作人员的视频，或打开图解说明。'],
  'zh-TW': ['從不同角度畫頭部','先用簡單的形狀畫出頭部結構，再練習從三個角度畫同一個頭部。','畫正面人像','先畫出頭部的結構，確認五官的位置，再加上細節。','紙鶴 · 一步一步摺','照著圖解慢慢來。可以先用廢紙練習壓出清楚的摺痕。','紙鶴 · 影片和可列印指南','摺紙時可以跟著工作人員的影片做，也可以開啟圖解說明。'],
  ja: ['さまざまな角度から頭を描く','単純な形から始め、同じ頭を三つの角度から描いてみましょう。','正面から顔を描く','最初に頭の形を決め、目や鼻の位置を確認してから細部を描きましょう。','折り鶴の折り方','図を見ながら自分のペースで。まずは余った紙で折り目をしっかりつけてみましょう。','折り鶴の動画と印刷用ガイド','スタッフの動画や図解を見ながら折ってみましょう。'],
  ko: ['여러 각도에서 머리 그리기','단순한 형태로 시작한 다음 같은 머리를 세 방향에서 그려 보세요.','정면 얼굴 그리기','머리의 기본 형태와 이목구비 위치를 먼저 잡은 뒤 세부를 그려 보세요.','종이학 접기 그림 안내','그림을 보면서 천천히 접어 보세요. 쓰고 남은 종이로 선명한 접힌 선을 먼저 연습해 보세요.','종이학 접기 영상과 인쇄용 안내','직원들의 영상을 따라 하거나 그림 설명을 보면서 접어 보세요.'],
  ar: ['رسم الرأس من زوايا مختلفة','ابدأ بأشكال بسيطة، ثم جرّب رسم الرأس نفسه من ثلاث زوايا.','رسم الوجه من الأمام','ارسم شكل الرأس أولًا وتحقّق من مواضع الملامح قبل إضافة التفاصيل.','طائر الكركي الورقي خطوة بخطوة','اتّبع الرسوم على مهل. جرّب عمل طيّات واضحة على ورق مستعمل أولًا.','طائر الكركي الورقي بالفيديو ودليل قابل للطباعة','تابع فيديو فريق المؤسسة أو افتح التعليمات المصوّرة أثناء الطي.'],
  hi: ['अलग-अलग कोणों से सिर बनाना','सरल आकृतियों से शुरू करें, फिर उसी सिर को तीन कोणों से बनाने का अभ्यास करें।','सामने से चेहरा बनाना','पहले सिर की आकृति बनाएँ। बारीकियाँ जोड़ने से पहले चेहरे के हिस्सों की जगह देखें।','काग़ज़ की सारस · हर मोड़ का चित्र','चित्र देखकर अपनी गति से मोड़ें। पहले बचे हुए काग़ज़ पर साफ़ तहें डालने का अभ्यास करें।','काग़ज़ की सारस · वीडियो और छापने योग्य गाइड','मोड़ते समय टीम का वीडियो देखें या चित्रों वाली हिदायतें खोलें।'],
  fr: ['Dessiner une tête sous plusieurs angles','Commence par des formes simples, puis dessine la même tête sous trois angles.','Dessiner un visage de face','Construis la forme de la tête et place les traits avant d’ajouter les détails.','Grue en papier, pli par pli','Suis les schémas à ton rythme. Entraîne-toi d’abord à faire des plis nets sur du papier de brouillon.','Grue en papier, vidéo et guide à imprimer','Suis la vidéo de l’équipe ou garde les instructions illustrées sous les yeux en pliant.'],
  de: ['Köpfe aus verschiedenen Blickwinkeln zeichnen','Beginne mit einfachen Formen und zeichne denselben Kopf aus drei Richtungen.','Ein Gesicht von vorn zeichnen','Skizziere erst die Kopfform und prüfe die Lage der Gesichtszüge, bevor du Details ergänzt.','Papierkranich, Falte für Falte','Folge den Zeichnungen in deinem Tempo. Übe saubere Knicke erst auf einem Reststück Papier.','Papierkranich, Video und Druckanleitung','Sieh beim Falten das Video des Teams an oder nutze die bebilderte Anleitung.'],
  es: ['Dibujar cabezas desde distintos ángulos','Empieza con formas sencillas y practica dibujar la misma cabeza desde tres ángulos.','Dibujar un rostro de frente','Traza la forma de la cabeza y comprueba la posición de los rasgos antes de añadir detalles.','Grulla de papel, pliegue a pliegue','Sigue los diagramas a tu ritmo. Practica primero pliegues nítidos en papel usado.','Grulla de papel, vídeo y guía imprimible','Sigue el vídeo del equipo o abre las instrucciones ilustradas mientras doblas el papel.'],
  'pt-BR': ['Desenhar cabeças de vários ângulos','Comece com formas simples e pratique desenhar a mesma cabeça de três ângulos.','Desenhar um rosto de frente','Trace a forma da cabeça e confira a posição dos traços antes de acrescentar detalhes.','Garça de papel, dobra por dobra','Siga os diagramas no seu ritmo. Pratique vincos bem definidos em papel de rascunho.','Garça de papel, vídeo e guia para imprimir','Acompanhe o vídeo da equipe ou abra as instruções ilustradas enquanto dobra o papel.'],
});

export function artResources(locale: LocaleCode) {
  const kinds = ['video', 'video', 'guide', 'both'] as const;
  return sources.map((key, index) => ({
    ...english[index], title: copy[locale][key], note: copy[locale][`${key}Note`], kind: kinds[index],
  }));
}
