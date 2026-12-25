import type { LocaleCode } from './types';

export function copyByLocale<const Keys extends readonly string[]>(
  keys: Keys,
  rows: Record<LocaleCode, { [Index in keyof Keys]: string }>,
): Record<LocaleCode, Record<Keys[number], string>> {
  const result = {} as Record<LocaleCode, Record<Keys[number], string>>;
  for (const code of Object.keys(rows) as LocaleCode[]) {
    result[code] = Object.fromEntries(keys.map((key, index) => [key, rows[code][index]])) as Record<Keys[number], string>;
  }
  return result;
}

export const COMMON_COPY = copyByLocale(
  ['selected', 'schoolDetails', 'practice', 'time', 'velocity', 'cartGraph', 'cartTable', 'retry', 'chooseOne', 'yourAnswer', 'correctAnswer', 'incorrect', 'answerLocked', 'skip', 'back', 'next', 'finish', 'review', 'notStarted', 'versus', 'values', 'round', 'draw', 'start', 'resume'],
  {
    en: ['Selected', 'View school details', 'Practice', 'Time (s)', 'Velocity (m/s)', 'Velocity of the showcase cart', 'Showcase cart velocity data', 'Retry', 'Choose one answer', 'Your answer', 'Correct answer', 'Incorrect', 'Answer locked', 'Skip', 'Back', 'Next', 'Finish', 'Review', 'Not started', 'versus', 'Values for this question', 'Round', 'Draw', 'Start', 'Resume'],
    'zh-CN': ['已选', '查看学校详情', '练习', '时间（秒）', '速度（米/秒）', '展示小车的速度', '展示小车的速度数据', '重试', '请选择一个答案', '你的答案', '正确答案', '答错了', '答案已锁定', '跳过', '返回', '下一步', '完成', '回顾', '尚未开始', '对阵', '本题数据', '回合', '平局', '开始', '继续'],
    'zh-TW': ['已選取', '查看學校詳細資料', '練習', '時間（秒）', '速度（公尺／秒）', '展示小車的速度', '展示小車的速度資料', '再試一次', '請選擇一個答案', '你的答案', '正確答案', '答錯了', '答案已鎖定', '跳過', '返回', '下一步', '完成', '回顧', '尚未開始', '對陣', '本題資料', '回合', '平手', '開始', '繼續'],
    ja: ['選択済み', '学校の詳細を見る', '演習', '時間（秒）', '速度（m/s）', '発表で使う台車の速度', '発表で使う台車の速度データ', 'やり直す', '答えを一つ選ぶ', 'あなたの答え', '正しい答え', '不正解', '解答を確定しました', 'スキップ', '戻る', '次へ', '完了', '振り返る', '未開始', '対', 'この問題のデータ', 'ラウンド', '引き分け', '始める', '再開'],
    ko: ['선택됨', '학교 세부 정보 보기', '연습', '시간(초)', '속도(m/s)', '발표용 수레의 속도', '발표용 수레의 속도 데이터', '다시 시도', '답 하나를 고르세요', '내 답', '정답', '오답', '답안이 확정되었습니다', '건너뛰기', '뒤로', '다음', '마치기', '복습', '시작 전', '대', '이 문제의 값', '라운드', '무승부', '시작', '계속'],
    ar: ['محدد', 'عرض تفاصيل المدرسة', 'تدرّب', 'الزمن (ث)', 'السرعة المتجهة (م/ث)', 'السرعة المتجهة لعربة المعرض', 'بيانات سرعة عربة المعرض', 'أعد المحاولة', 'اختر إجابة واحدة', 'إجابتك', 'الإجابة الصحيحة', 'إجابة غير صحيحة', 'ثُبّتت الإجابة', 'تخطّ', 'رجوع', 'التالي', 'إنهاء', 'مراجعة', 'لم يبدأ بعد', 'ضد', 'قيم هذه المسألة', 'الجولة', 'تعادل', 'ابدأ', 'تابع'],
    hi: ['चयनित', 'स्कूल की जानकारी देखें', 'अभ्यास', 'समय (सेकंड)', 'वेग (मी/से)', 'प्रदर्शनी की गाड़ी का वेग', 'प्रदर्शनी की गाड़ी के वेग के आँकड़े', 'फिर कोशिश करें', 'एक उत्तर चुनें', 'आपका उत्तर', 'सही उत्तर', 'गलत', 'उत्तर दर्ज हो गया', 'छोड़ें', 'वापस', 'आगे', 'पूरा करें', 'समीक्षा', 'अभी शुरू नहीं हुआ', 'बनाम', 'इस प्रश्न के मान', 'दौर', 'बराबरी', 'शुरू करें', 'जारी रखें'],
    fr: ['Sélectionné', 'Voir les détails de l’école', 'S’exercer', 'Temps (s)', 'Vitesse (m/s)', 'Vitesse du chariot de l’exposition', 'Données de vitesse du chariot', 'Réessayer', 'Choisir une réponse', 'Votre réponse', 'Bonne réponse', 'Incorrect', 'Réponse validée', 'Passer', 'Retour', 'Suivant', 'Terminer', 'Revoir', 'Pas encore commencé', 'contre', 'Valeurs pour cette question', 'Manche', 'Égalité', 'Commencer', 'Reprendre'],
    de: ['Ausgewählt', 'Schuldetails ansehen', 'Üben', 'Zeit (s)', 'Geschwindigkeit (m/s)', 'Geschwindigkeit des Vorführwagens', 'Geschwindigkeitsdaten des Vorführwagens', 'Erneut versuchen', 'Eine Antwort wählen', 'Deine Antwort', 'Richtige Antwort', 'Falsch', 'Antwort festgeschrieben', 'Überspringen', 'Zurück', 'Weiter', 'Abschließen', 'Ansehen', 'Noch nicht begonnen', 'gegen', 'Werte für diese Aufgabe', 'Runde', 'Unentschieden', 'Starten', 'Fortsetzen'],
    es: ['Seleccionado', 'Ver detalles de la escuela', 'Practicar', 'Tiempo (s)', 'Velocidad (m/s)', 'Velocidad del carrito de la muestra', 'Datos de velocidad del carrito', 'Volver a intentar', 'Elige una respuesta', 'Tu respuesta', 'Respuesta correcta', 'Incorrecto', 'Respuesta registrada', 'Omitir', 'Atrás', 'Siguiente', 'Terminar', 'Revisar', 'Sin empezar', 'contra', 'Valores de esta pregunta', 'Ronda', 'Empate', 'Empezar', 'Continuar'],
    'pt-BR': ['Selecionado', 'Ver detalhes da escola', 'Praticar', 'Tempo (s)', 'Velocidade (m/s)', 'Velocidade do carrinho da mostra', 'Dados de velocidade do carrinho', 'Tentar novamente', 'Escolha uma resposta', 'Sua resposta', 'Resposta correta', 'Incorreto', 'Resposta registrada', 'Pular', 'Voltar', 'Próximo', 'Concluir', 'Revisar', 'Ainda não iniciado', 'contra', 'Valores desta questão', 'Rodada', 'Empate', 'Começar', 'Continuar'],
  },
);

export const COUNT_COPY = copyByLocale(['selectedOf', 'completedAndActive'], {
  en: ['{count} of {total} selected', 'Completed: {count} · In progress: {active}'],
  'zh-CN': ['已选 {count} 项，共 {total} 项', '已完成：{count} · 进行中：{active}'],
  'zh-TW': ['已選取 {count} 項，共 {total} 項', '已完成：{count} · 進行中：{active}'],
  ja: ['{total} 件中 {count} 件選択済み', '完了：{count} 件 · 進行中：{active} 件'],
  ko: ['{total}개 중 {count}개 선택', '완료 {count}개 · 진행 중 {active}개'],
  ar: ['تم اختيار {count} من {total}', 'مكتملة: {count} · جارية: {active}'],
  hi: ['{total} में से {count} चुने गए', 'पूरे सत्र: {count} · जारी सत्र: {active}'],
  fr: ['Sélection : {count} sur {total}', 'Terminées : {count} · En cours : {active}'],
  de: ['{count} von {total} ausgewählt', 'Abgeschlossen: {count} · Laufend: {active}'],
  es: ['Selección: {count} de {total}', 'Completadas: {count} · En curso: {active}'],
  'pt-BR': ['Seleção: {count} de {total}', 'Concluídas: {count} · Em andamento: {active}'],
});

export function fill(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (token, key: string) => String(values[key] ?? token));
}
