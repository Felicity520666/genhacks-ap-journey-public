import { copyByLocale } from '../i18n/copy';
import type { LocaleCode } from '../i18n/types';
const keys = ["free","target","skateGuide","targetGuide","aim","shoot","shots","final","retry","hit","miss","up","down","left","right","direction"] as const;
const rows = {
  'en': ["Free Skate","Target Practice","Use arrow keys or hold a direction button. Release to glide to a stop.","Aim at the target, then take three shots.","Aim","Shoot puck","Shots","Final score","Try again","Hit — you found the target.","Miss — adjust your aim for the next shot.","Up","Down","Left","Right","Skating direction"],
  'zh-CN': ["自由滑冰","冰球射门练习","使用方向键或按住方向按钮。松开后会滑行减速。","对准目标，然后完成三次射门。","瞄准","击打冰球","射门次数","最终得分","再试一次","击中目标。","未击中。下一球调整瞄准方向。","上","下","左","右","滑行方向"],
  'zh-TW': ["自由滑冰","冰球射門練習","使用方向鍵或按住方向按鈕。鬆開後會滑行減速。","對準目標，然後完成三次射門。","瞄準","擊打冰球","射門次數","最終得分","再試一次","擊中目標。","未擊中。下一球調整瞄準方向。","上","下","左","右","滑行方向"],
  'ja': ["自由滑走","パックの的当て","矢印キーか方向ボタンを長押ししよう。離すと滑りながら止まるよ。","的を狙ってパックを3回打とう。","狙い","パックを打つ","打った回数","最終得点","もう一度","命中！","外れた。次は狙いを調整しよう。","上","下","左","右","滑る方向"],
  'ko': ["자유 스케이팅","퍽 슛 연습","방향키나 방향 버튼을 길게 누르세요. 놓으면 천천히 멈춰요.","표적을 겨냥해 세 번 슛하세요.","조준","퍽 쏘기","슛 횟수","최종 점수","다시 시도","표적에 맞았어요.","빗나갔어요. 다음 슛은 조준을 조정해 보세요.","위","아래","왼쪽","오른쪽","스케이트 방향"],
  'ar': ["تزلّج حر","تدريب التصويب بالقرص","استخدم مفاتيح الأسهم أو اضغط مطولًا على زر اتجاه. عند الإفلات تنزلق حتى تتوقف.","صوّب نحو الهدف وسدّد القرص ثلاث مرات.","التصويب","سدّد القرص","التسديدات","النتيجة النهائية","حاول مجددًا","أصبت الهدف.","أخطأت الهدف. عدّل تصويبك في التسديدة التالية.","أعلى","أسفل","يسار","يمين","اتجاه التزلّج"],
  'hi': ["मुक्त स्केटिंग","पक निशाना अभ्यास","तीर कुंजियाँ या दिशा बटन दबाकर रखें। छोड़ने पर धीरे-धीरे रुकेंगे।","निशाना लगाकर तीन बार पक मारें।","निशाना","पक मारें","शॉट","अंतिम स्कोर","फिर कोशिश करें","निशाने पर लगा।","चूक गए। अगले शॉट के लिए निशाना बदलें।","ऊपर","नीचे","बाएँ","दाएँ","स्केटिंग की दिशा"],
  'fr': ["Patinage libre","Tirs de palet","Maintiens une flèche ou un bouton de direction. Relâche pour glisser jusqu’à l’arrêt.","Vise la cible, puis tire trois fois.","Visée","Tirer le palet","Tirs","Score final","Réessayer","Cible touchée.","Raté. Ajuste ta visée pour le prochain tir.","Haut","Bas","Gauche","Droite","Direction du patinage"],
  'de': ["Freies Eislaufen","Puck-Zieltraining","Halte eine Pfeiltaste oder eine Richtungstaste gedrückt. Lass los, um auszugleiten.","Visiere das Ziel an und schieß dreimal.","Zielen","Puck schießen","Schüsse","Endstand","Erneut versuchen","Ziel getroffen.","Daneben. Korrigiere beim nächsten Schuss dein Ziel.","Hoch","Runter","Links","Rechts","Laufrichtung"],
  'es': ["Patinaje libre","Práctica de tiro con disco","Mantén pulsada una flecha o un botón de dirección. Suelta para deslizarte hasta parar.","Apunta al blanco y tira tres veces.","Puntería","Lanzar el disco","Tiros","Puntuación final","Volver a intentar","Diste en el blanco.","Fallaste. Ajusta la puntería para el siguiente tiro.","Arriba","Abajo","Izquierda","Derecha","Dirección de patinaje"],
  'pt-BR': ["Patinação livre","Treino de arremesso com disco","Segure uma seta ou um botão de direção. Solte para deslizar até parar.","Mire no alvo e faça três arremessos.","Mira","Arremessar o disco","Arremessos","Placar final","Tentar de novo","Você acertou o alvo.","Errou. Ajuste a mira para o próximo arremesso.","Cima","Baixo","Esquerda","Direita","Direção da patinação"],
} satisfies Record<LocaleCode, readonly string[]>;

const courseCopy = copyByLocale(['course', 'courseGuide', 'checkpoints', 'courseDone', 'restart'], {
  en: ['Skating course', 'Glide through the numbered checkpoints in order. Use the arrow keys or hold the direction buttons.', 'Checkpoints', 'Course complete!', 'Restart course'],
  'zh-CN': ['滑冰路线', '按顺序滑过编号检查点。使用方向键或按住方向按钮。', '检查点', '完成路线！', '重新开始路线'],
  'zh-TW': ['滑冰路線', '依序滑過編號檢查點。使用方向鍵或按住方向按鈕。', '檢查點', '完成路線！', '重新開始路線'],
  ja: ['滑走コース', '番号順にチェックポイントを通ろう。矢印キーか方向ボタンを長押しして滑れます。', '通過した地点', 'コース完走！', '最初から滑る'],
  ko: ['스케이팅 코스', '번호 순서대로 체크포인트를 통과하세요. 방향키나 방향 버튼을 길게 누르세요.', '통과 지점', '코스 완주!', '코스 다시 시작'],
  ar: ['مسار التزلّج', 'مرّ بنقاط المرور المرقّمة بالترتيب. استخدم مفاتيح الأسهم أو اضغط مطولًا على أزرار الاتجاه.', 'نقاط المرور', 'أكملت المسار!', 'أعد بدء المسار'],
  hi: ['स्केटिंग मार्ग', 'नंबर के क्रम में हर पड़ाव से गुज़रें। तीर वाली कुंजियाँ या दिशा बटन दबाकर रखें।', 'पड़ाव', 'मार्ग पूरा हुआ!', 'मार्ग फिर से शुरू करें'],
  fr: ['Parcours de patinage', 'Passe par les points numérotés dans l’ordre. Maintiens les flèches du clavier ou les boutons de direction.', 'Points franchis', 'Parcours terminé !', 'Recommencer le parcours'],
  de: ['Eislaufparcours', 'Fahre die nummerierten Punkte der Reihe nach ab. Halte die Pfeiltasten oder die Richtungsknöpfe gedrückt.', 'Kontrollpunkte', 'Parcours geschafft!', 'Parcours neu starten'],
  es: ['Circuito de patinaje', 'Pasa por los puntos numerados en orden. Mantén pulsadas las flechas o los botones de dirección.', 'Puntos de control', '¡Circuito completado!', 'Reiniciar circuito'],
  'pt-BR': ['Percurso de patinação', 'Passe pelos pontos numerados em ordem. Segure as setas do teclado ou os botões de direção.', 'Pontos de controle', 'Percurso concluído!', 'Reiniciar percurso'],
});

export function iceRinkCopy(locale: LocaleCode) {
  const original = Object.fromEntries(keys.map((key, index) => [key, rows[locale][index]])) as Record<typeof keys[number], string>;
  return { ...original, ...courseCopy[locale] };
}
