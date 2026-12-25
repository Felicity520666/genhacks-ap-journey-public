import { copyByLocale } from '../i18n/copy';

export const GUARDIAN_DISCLOSURE = copyByLocale([
  'prepared', 'preparedNote', 'generated', 'localOnly', 'timeout',
], {
  en: ['Reviewed offline hint', 'This prepared topic hint is not an AI answer to your question.', 'AI-generated', 'Live AI requires the game and Ollama on the same computer. Offline study still works.', 'The request timed out. Your question is still here; try again.'],
  'zh-CN': ['审核过的离线提示', '这是预先编写的单元提示，不是 AI 对你问题的回答。', 'AI 生成', '实时 AI 需要游戏和 Ollama 在同一台电脑运行。离线学习仍可使用。', '请求超时。你的问题仍保留在这里，可以重试。'],
  'zh-TW': ['審核過的離線提示', '這是預先編寫的單元提示，不是 AI 對你問題的回答。', 'AI 生成', '即時 AI 需要遊戲和 Ollama 在同一台電腦執行。離線學習仍可使用。', '請求逾時。你的問題仍保留在這裡，可以重試。'],
  es: ['Pista sin conexión revisada', 'Esta pista está preparada de antemano; no es una respuesta de IA a tu pregunta.', 'Generado por IA', 'La IA requiere el juego y Ollama en el mismo equipo. El estudio sin conexión sigue disponible.', 'Se agotó el tiempo. Tu pregunta sigue aquí; inténtalo de nuevo.'],
  'pt-BR': ['Dica offline revisada', 'Esta dica foi preparada antes; não é uma resposta da IA à sua pergunta.', 'Gerado por IA', 'A IA exige o jogo e o Ollama no mesmo computador. O estudo offline continua disponível.', 'Tempo esgotado. Sua pergunta continua aqui; tente novamente.'],
  fr: ['Indice hors ligne vérifié', 'Cet indice a été préparé à l’avance. Ce n’est pas une réponse de l’IA à ta question.', 'Généré par IA', 'L’IA nécessite le jeu et Ollama sur le même ordinateur. L’étude hors ligne reste disponible.', 'Délai dépassé. Ta question est conservée ici. Réessaie.'],
  de: ['Geprüfter Offline-Tipp', 'Dieser Tipp wurde vorbereitet, nicht von KI als Antwort auf deine Frage erzeugt.', 'KI-generiert', 'KI benötigt das Spiel und Ollama auf demselben Rechner. Offline-Lernen bleibt verfügbar.', 'Zeitüberschreitung. Deine Frage bleibt hier; versuche es erneut.'],
  hi: ['जाँचा गया ऑफ़लाइन संकेत', 'यह पहले से तैयार संकेत है, आपके सवाल का AI उत्तर नहीं।', 'AI से बना', 'AI के लिए गेम और Ollama एक ही कंप्यूटर पर चलने चाहिए। ऑफ़लाइन अध्ययन उपलब्ध है।', 'समय सीमा समाप्त। आपका सवाल यहीं है; फिर प्रयास करें।'],
  ar: ['تلميح مُراجع دون اتصال', 'هذا تلميح مُعد مسبقًا وليس إجابة من الذكاء الاصطناعي عن سؤالك.', 'مُولّد بالذكاء الاصطناعي', 'يتطلب الذكاء الاصطناعي تشغيل اللعبة وOllama على الكمبيوتر نفسه. تبقى الدراسة دون اتصال متاحة.', 'انتهت المهلة. سؤالك محفوظ هنا؛ حاول مجددًا.'],
  ko: ['검토된 오프라인 힌트', '미리 작성된 단원 힌트이며 질문에 대한 AI 답변이 아닙니다.', 'AI 생성', 'AI는 게임과 Ollama가 같은 컴퓨터에서 실행되어야 합니다. 오프라인 학습은 가능합니다.', '시간이 초과되었습니다. 질문은 남아 있으니 다시 시도하세요.'],
  ja: ['確認済みのオフラインヒント', 'これは事前に用意された単元のヒントで、質問に対するAIの回答ではありません。', 'AI生成', 'AIには同じパソコンでゲームとOllamaを実行する必要があります。オフライン学習は利用できます。', '時間切れです。質問は残っています。再試行してください。'],
});
