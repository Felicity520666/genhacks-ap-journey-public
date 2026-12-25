import { copyByLocale } from '../../i18n/copy';

export const PRACTICE_STATUS_COPY = copyByLocale([
  'correct', 'incorrect', 'partial', 'skipped', 'unanswered', 'selfAssessment',
  'selfMet', 'selfNotMet', 'skipQuestion',
], {
  en: ['Correct', 'Incorrect', 'Partially correct', 'Skipped', 'Unanswered', 'Awaiting self-assessment', 'Criterion met', 'Criterion not met', 'Skip Question'],
  'zh-CN': ['正确', '错误', '部分正确', '已跳过', '未作答', '等待自我评估', '符合标准', '尚未符合标准', '跳过此题'],
  'zh-TW': ['正確', '錯誤', '部分正確', '已跳過', '未作答', '等待自我評估', '符合標準', '尚未符合標準', '跳過此題'],
  es: ['Correcta', 'Incorrecta', 'Parcialmente correcta', 'Omitida', 'Sin responder', 'Pendiente de autoevaluación', 'Criterio cumplido', 'Criterio aún no cumplido', 'Omitir pregunta'],
  'pt-BR': ['Correta', 'Incorreta', 'Parcialmente correta', 'Pulada', 'Sem resposta', 'Aguardando autoavaliação', 'Critério atendido', 'Critério ainda não atendido', 'Pular pergunta'],
  fr: ['Correcte', 'Incorrecte', 'Partiellement correcte', 'Passée', 'Sans réponse', 'En attente d’auto-évaluation', 'Critère rempli', 'Critère non rempli', 'Passer la question'],
  de: ['Richtig', 'Falsch', 'Teilweise richtig', 'Übersprungen', 'Unbeantwortet', 'Selbstbewertung ausstehend', 'Kriterium erfüllt', 'Kriterium noch nicht erfüllt', 'Frage überspringen'],
  hi: ['सही', 'गलत', 'आंशिक रूप से सही', 'छोड़ा गया', 'अनुत्तरित', 'स्व-मूल्यांकन बाकी है', 'मानदंड पूरा हुआ', 'मानदंड अभी पूरा नहीं हुआ', 'प्रश्न छोड़ें'],
  ar: ['صحيحة', 'غير صحيحة', 'صحيحة جزئيًا', 'تم التخطي', 'بلا إجابة', 'بانتظار التقييم الذاتي', 'تم استيفاء المعيار', 'لم يُستوفَ المعيار بعد', 'تخطَّ السؤال'],
  ko: ['정답', '오답', '부분 정답', '건너뜀', '미응답', '자기 평가 대기 중', '기준 충족', '기준 미충족', '문제 건너뛰기'],
  ja: ['正解', '不正解', '一部正解', 'スキップ済み', '未回答', '自己評価待ち', '基準を満たした', '基準をまだ満たしていない', '問題をスキップ'],
});
