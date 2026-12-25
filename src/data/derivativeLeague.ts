import { LEAGUE_INTRO } from './derivativeLeagueIntro';
import { AR_LEAGUE, ltr } from './arabicScenes';
import type { LocaleCode } from '../i18n/types';
import type { DerivativePreparation, SchoolId } from '../types/save';

export const OPPONENT_BY_SCHOOL: Record<SchoolId, SchoolId> = {
  qinghe:'maplewood', maplewood:'dawnbridge', dawnbridge:'asterwave', asterwave:'meridian', meridian:'qinghe',
};

export interface DerivativeQuestion { id:string; prompt:string; options:string[]; correct:number; explanation:string }
export interface LeagueCopy {
  title:string; original:string; continue:string; home:string; announcement:string; opponent:string; prepare:string;
  announcements:Record<SchoolId,string>; opponentReveal:string; approaches:Record<DerivativePreparation,{label:string;detail:string;dialogue:string;hint:string;intro:string;reflection:string}>;
  training:string; qualifier:string; question:string; submit:string; tryAgain:string; next:string; finish:string; correct:string; incorrect:string; hint:string;
  qualifierIntro:string; locked:string; confirmTitle:string; confirmText:string; cancel:string; confirm:string; results:string; score:string; best:string; tier:string; points:string; attempt:string; firstAttempt:string; retake:string;
  tiers:Record<'developing'|'strong'|'standout',string>; tierMessages:Record<'developing'|'strong'|'standout',string>;
  token:string; tokenReward:string; aftermath:string; teaser:string; replay:string; invitation:string; item:string;
}

const EN: LeagueCopy = {
  title:'Derivative League', original:'Original AP-aligned practice — not official College Board questions.', continue:'Continue', home:'Home', announcement:'League announcement', opponent:'First opponent', prepare:'Choose your preparation',
  announcements:{qinghe:'Qinghe gathers beneath the green banners: careful reasoning will be our opening-league signature.',maplewood:'Maplewood answers the bell with a spirited challenge: make every line of working count.',dawnbridge:'Dawnbridge turns morning assembly into a team huddle: build each derivative from a sound first step.',asterwave:'Asterwave unveils the qualifier under a field of blue: precision, composure, and elegant solutions lead.',meridian:'Meridian traces a new point on its competition map: test every claim and let evidence set the direction.'},
  opponentReveal:'The opening qualifier pairs {school} with {opponent}. This is the first match, not a season final.',
  approaches:{independent:{label:'Independent review',detail:'+2 Knowledge · −1 Energy · Study Notebook',dialogue:'You organize a quiet wrong-answer log and work at your own pace.',hint:'Your notebook suggests expanding the expression one line at a time.',intro:'Your private review has made the page feel familiar.',reflection:'The notebook helped you turn uncertainty into a plan.'},mina:{label:'Practice with Mina',detail:'+1 Knowledge · +1 Mina friendship · Friendship Bracelet',dialogue:'Mina trades examples with you and reminds you that questions are part of learning.',hint:'Mina says: name the rule first, then apply it carefully.',intro:'Mina gives you a small nod before the timer begins.',reflection:'Practising with Mina made the match feel shared.'},team:{label:'Team warm-up',detail:'+1 Social · +1 Confidence · Lucky Pencil',dialogue:'Your team calls out rules, checks signs, and finishes with an encouraging cheer.',hint:'The team callback: check the operation, then check every sign.',intro:'The warm-up cheer settles your nerves as the qualifier opens.',reflection:'The team warm-up gave you confidence under the clock.'}},
  training:'Guided derivative training',qualifier:'Interschool qualifier',question:'Question',submit:'Submit',tryAgain:'Try again',next:'Next',finish:'Finish qualifier',correct:'Correct',incorrect:'Not yet',hint:'Preparation hint', qualifierIntro:'Six answers will be locked. Correctness is revealed only after the qualifier.',locked:'Answer locked',confirmTitle:'Submit final answer?',confirmText:'Question six ends this attempt. You can review explanations after submission.',cancel:'Go back',confirm:'Submit and score',results:'Opening qualifier result',score:'Score',best:'Best score',tier:'Performance tier',points:'League points',attempt:'Attempt',firstAttempt:'First attempt',retake:'Retake', tiers:{developing:'Developing',strong:'Strong Start',standout:'Standout'},tierMessages:{developing:'A foundation is taking shape. A future rematch remains open.',strong:'A strong opening with useful details to sharpen.',standout:'A composed, standout opening for your school.'},token:'Style Tokens',tokenReward:'Style Token reward',aftermath:'At the café, the noise of the qualifier softens into a useful debrief.',teaser:'The campus boutique will accept Style Tokens in a future chapter. Spending is not open yet.',replay:'Retake qualifier',invitation:'Boutique invitation',item:'Preparation item',
};

const translations: Record<LocaleCode, Partial<LeagueCopy>> = {
  en:{},
  'zh-CN':{title:'导数联赛',original:'AP 对齐原创练习，非 College Board 官方试题。',continue:'继续',home:'主页',announcement:'联赛通知',opponent:'首位对手',prepare:'选择备赛方式',training:'导数引导训练',qualifier:'校际资格赛',question:'题目',submit:'提交',tryAgain:'再试一次',next:'下一题',finish:'完成资格赛',correct:'正确',incorrect:'还不对',hint:'备赛提示',results:'首场资格赛结果',score:'得分',best:'最佳成绩',tier:'表现等级',points:'联赛积分',attempt:'次数',firstAttempt:'首次挑战',retake:'重赛',token:'造型代币',tokenReward:'造型代币奖励',aftermath:'在咖啡馆里，资格赛的喧闹渐渐变成有用的复盘。',teaser:'校园精品店将在未来章节接受造型代币，目前尚未开放消费。',replay:'重赛资格赛',invitation:'精品店邀请'},
  'zh-TW':{title:'導數聯賽',original:'AP 對齊原創練習，非 College Board 官方試題。',continue:'繼續',home:'主頁',announcement:'聯賽公告',opponent:'首位對手',prepare:'選擇備賽方式',training:'導數引導訓練',qualifier:'校際資格賽',question:'題目',submit:'提交',tryAgain:'再試一次',next:'下一題',finish:'完成資格賽',correct:'正確',incorrect:'還不對',hint:'備賽提示',results:'首場資格賽結果',score:'得分',best:'最佳成績',tier:'表現等級',points:'聯賽積分',attempt:'次數',firstAttempt:'首次挑戰',retake:'重賽',token:'造型代幣',tokenReward:'造型代幣獎勵',aftermath:'在咖啡館裡，資格賽的喧鬧漸漸變成有用的回顧。',teaser:'校園精品店將在未來章節接受造型代幣，目前尚未開放消費。',replay:'重賽資格賽',invitation:'精品店邀請'},
  ja:{title:'微分リーグ',original:'AP準拠のオリジナル練習です。College Board公式問題ではありません。',continue:'続ける',home:'ホーム',announcement:'リーグ発表',opponent:'最初の対戦校',prepare:'準備方法を選ぶ',training:'微分ガイド練習',qualifier:'学校対抗予選',question:'問題',submit:'提出',tryAgain:'もう一度',next:'次へ',finish:'予選を終える',correct:'正解',incorrect:'もう一歩',hint:'準備ヒント',results:'開幕予選の結果',score:'得点',best:'ベスト',tier:'評価',points:'リーグポイント',attempt:'挑戦',firstAttempt:'初挑戦',retake:'再挑戦',token:'スタイルトークン',tokenReward:'スタイルトークン報酬',aftermath:'カフェで予選のざわめきが、役立つ振り返りに変わっていく。',teaser:'今後の章でキャンパスブティックがスタイルトークンを受け付けます。まだ使用できません。',replay:'予選に再挑戦',invitation:'ブティックへの招待'},
  ko:{title:'미분 리그',original:'AP 연계 창작 연습이며 College Board 공식 문항이 아닙니다.',continue:'계속',home:'홈',announcement:'리그 발표',opponent:'첫 상대',prepare:'준비 방법 선택',training:'미분 안내 연습',qualifier:'학교 대항 예선',question:'문제',submit:'제출',tryAgain:'다시 시도',next:'다음',finish:'예선 완료',correct:'정답',incorrect:'다시 생각해요',hint:'준비 힌트',results:'개막 예선 결과',score:'점수',best:'최고 점수',tier:'성과 등급',points:'리그 포인트',attempt:'도전',firstAttempt:'첫 도전',retake:'재도전',token:'스타일 토큰',tokenReward:'스타일 토큰 보상',aftermath:'카페에서 예선의 소란이 차분한 복기로 바뀝니다.',teaser:'다음 장에서 캠퍼스 부티크가 스타일 토큰을 받습니다. 아직 사용할 수 없습니다.',replay:'예선 재도전',invitation:'부티크 초대'},
  de:{title:'Ableitungs-Liga',original:'Eigene AP-orientierte Übung – keine offizielle College-Board-Aufgabe.',continue:'Weiter',home:'Start',announcement:'Liga-Ankündigung',opponent:'Erster Gegner',prepare:'Vorbereitung wählen',training:'Geführtes Ableitungstraining',qualifier:'Schulübergreifende Qualifikation',question:'Aufgabe',submit:'Abgeben',tryAgain:'Erneut versuchen',next:'Weiter',finish:'Qualifikation beenden',correct:'Richtig',incorrect:'Noch nicht',hint:'Vorbereitungstipp',results:'Ergebnis der Auftaktqualifikation',score:'Punktzahl',best:'Bestwert',tier:'Leistungsstufe',points:'Ligapunkte',attempt:'Versuch',firstAttempt:'Erster Versuch',retake:'Wiederholung',token:'Stilmarken',tokenReward:'Stilmarken-Belohnung',aftermath:'Im Café wird aus dem Lärm der Qualifikation eine hilfreiche Nachbesprechung.',teaser:'In einem späteren Kapitel nimmt die Campus-Boutique Stilmarken an. Ausgeben ist noch nicht möglich.',replay:'Qualifikation wiederholen',invitation:'Boutique-Einladung'},
  es:{title:'Liga de Derivadas',original:'Práctica original alineada con AP; no son preguntas oficiales de College Board.',continue:'Continuar',home:'Inicio',announcement:'Anuncio de la liga',opponent:'Primer rival',prepare:'Elige tu preparación',training:'Práctica guiada de derivadas',qualifier:'Clasificatoria interescolar',question:'Pregunta',submit:'Enviar',tryAgain:'Intentar de nuevo',next:'Siguiente',finish:'Terminar clasificatoria',correct:'Correcto',incorrect:'Aún no',hint:'Pista de preparación',results:'Resultado de la clasificatoria inicial',score:'Puntuación',best:'Mejor puntuación',tier:'Nivel',points:'Puntos de liga',attempt:'Intento',firstAttempt:'Primer intento',retake:'Revancha',token:'Fichas de estilo',tokenReward:'Recompensa de fichas',aftermath:'En la cafetería, el ruido de la prueba se convierte en una reflexión útil.',teaser:'La boutique del campus aceptará fichas de estilo en un capítulo futuro. Aún no se pueden gastar.',replay:'Repetir clasificatoria',invitation:'Invitación a la boutique'},
  fr:{title:'Ligue des dérivées',original:'Exercices originaux alignés sur AP, non officiels du College Board.',continue:'Continuer',home:'Accueil',announcement:'Annonce de la ligue',opponent:'Premier adversaire',prepare:'Choisir la préparation',training:'Entraînement guidé',qualifier:'Qualification interscolaire',question:'Question',submit:'Valider',tryAgain:'Réessayer',next:'Suivant',finish:'Terminer',correct:'Correct',incorrect:'Pas encore',hint:'Indice de préparation',results:'Résultat de la qualification',score:'Score',best:'Meilleur score',tier:'Niveau',points:'Points de ligue',attempt:'Tentative',firstAttempt:'Première tentative',retake:'Nouvelle tentative',token:'Jetons de style',tokenReward:'Récompense en jetons',aftermath:'Au café, l’agitation laisse place à un bilan utile.',teaser:'La boutique du campus acceptera les jetons dans un prochain chapitre. Aucun achat pour le moment.',replay:'Rejouer la qualification',invitation:'Invitation à la boutique'},
  'pt-BR':{title:'Liga de Derivadas',original:'Prática original alinhada ao AP; não são questões oficiais do College Board.',continue:'Continuar',home:'Início',announcement:'Anúncio da liga',opponent:'Primeiro adversário',prepare:'Escolha a preparação',training:'Treino guiado de derivadas',qualifier:'Classificatória interescolar',question:'Questão',submit:'Enviar',tryAgain:'Tentar novamente',next:'Próxima',finish:'Concluir classificatória',correct:'Correto',incorrect:'Ainda não',hint:'Dica da preparação',results:'Resultado da classificatória',score:'Pontuação',best:'Melhor',tier:'Faixa',points:'Pontos da liga',attempt:'Tentativa',firstAttempt:'Primeira tentativa',retake:'Revanche',token:'Fichas de estilo',tokenReward:'Recompensa de fichas',aftermath:'No café, o barulho da prova vira uma reflexão útil.',teaser:'A boutique do campus aceitará fichas em um capítulo futuro. Ainda não é possível gastá-las.',replay:'Refazer classificatória',invitation:'Convite da boutique'},
  hi:{title:'डेरिवेटिव लीग',original:'मौलिक AP-अनुरूप अभ्यास—College Board के आधिकारिक प्रश्न नहीं।',continue:'जारी रखें',home:'होम',announcement:'लीग घोषणा',opponent:'पहला प्रतिद्वंद्वी',prepare:'तैयारी चुनें',training:'निर्देशित डेरिवेटिव अभ्यास',qualifier:'अंतर-विद्यालय क्वालिफ़ायर',question:'प्रश्न',submit:'जमा करें',tryAgain:'फिर कोशिश करें',next:'अगला',finish:'क्वालिफ़ायर पूरा करें',correct:'सही',incorrect:'अभी नहीं',hint:'तैयारी संकेत',results:'पहले क्वालिफ़ायर का परिणाम',score:'स्कोर',best:'सर्वश्रेष्ठ',tier:'प्रदर्शन स्तर',points:'लीग अंक',attempt:'प्रयास',firstAttempt:'पहला प्रयास',retake:'दोबारा प्रयास',token:'स्टाइल टोकन',tokenReward:'स्टाइल टोकन पुरस्कार',aftermath:'कैफ़े में क्वालिफ़ायर की हलचल उपयोगी समीक्षा में बदलती है।',teaser:'आगे के अध्याय में कैंपस बुटीक स्टाइल टोकन लेगा। अभी खर्च उपलब्ध नहीं है।',replay:'क्वालिफ़ायर दोहराएँ',invitation:'बुटीक निमंत्रण'},
  ar:{title:'دوري المشتقات',original:'تدريب أصلي متوافق مع AP، وليس من أسئلة College Board الرسمية.',continue:'متابعة',home:'الرئيسية',announcement:'إعلان الدوري',opponent:'المنافس الأول',prepare:'اختر طريقة الاستعداد',training:'تدريب مشتقات موجّه',qualifier:'تصفيات بين المدارس',question:'السؤال',submit:'إرسال',tryAgain:'حاول مجددًا',next:'التالي',finish:'إنهاء التصفيات',correct:'صحيح',incorrect:'ليس بعد',hint:'تلميح الاستعداد',results:'نتيجة التصفيات الافتتاحية',score:'النتيجة',best:'أفضل نتيجة',tier:'مستوى الأداء',points:'نقاط الدوري',attempt:'المحاولة',firstAttempt:'المحاولة الأولى',retake:'إعادة المحاولة',token:'رموز الأناقة',tokenReward:'مكافأة رموز الأناقة',aftermath:'في المقهى، يتحول صخب التصفيات إلى مراجعة مفيدة.',teaser:'سيقبل متجر الحرم رموز الأناقة في فصل لاحق. الإنفاق غير متاح بعد.',replay:'إعادة التصفيات',invitation:'دعوة المتجر'},
};

export const PREPARATION_NAMES: Record<LocaleCode, [string,string,string]> = {
 en:['Independent review','Practice with Mina','Team warm-up'],
 'zh-CN':['自己复习','和米娜一起练习','参加团队热身'],
 'zh-TW':['自行複習','和米娜一起練習','參加團隊熱身'],
 ar:['مراجعة فردية','تدرّب مع مينا','إحماء الفريق'],
 es:['Repaso individual','Práctica con Mina','Calentamiento en equipo'],
 fr:['Révision en autonomie','Entraînement avec Mina','Échauffement en équipe'],
 de:['Allein wiederholen','Mit Mina üben','Aufwärmen im Team'],
 'pt-BR':['Revisão individual','Prática com Mina','Aquecimento em equipe'],
 hi:['खुद दोहराएँ','मीना के साथ अभ्यास','टीम के साथ तैयारी'],
 ko:['혼자 복습','미나와 연습','팀 준비 운동'],
 ja:['一人で復習','ミナと練習','チームでウォームアップ'],
};

export function leagueCopy(locale:LocaleCode):LeagueCopy {
  const flat={...EN,...translations[locale]}; if(locale==='en')return flat;
  const zh = locale === 'zh-CN';
  const intro = LEAGUE_INTRO[locale];
  const approach=(index:number):LeagueCopy['approaches'][DerivativePreparation]=>{
    const label = PREPARATION_NAMES[locale][index];
    const dialogue = intro[(['independent', 'mina', 'team'] as const)[index]];
    const detail = (locale === 'ar' ? AR_LEAGUE.detail : zh ? ['知识 +2 · 精力 −1 · 学习笔记本','知识 +1 · 米娜友情 +1 · 友谊手链','社交 +1 · 自信 +1 · 幸运铅笔'] : [
      '+2 Knowledge · −1 Energy · Study Notebook', '+1 Knowledge · +1 Mina friendship · Friendship Bracelet', '+1 Social · +1 Confidence · Lucky Pencil',
    ])[index];
    return { label, detail: `${dialogue} ${detail}`, dialogue: `${label} · ${dialogue}`, hint: intro.hint, intro: label, reflection: label };
  };
  return {...flat,
    announcements: { qinghe: intro.qinghe, maplewood: intro.maplewood, dawnbridge: intro.dawnbridge, asterwave: intro.asterwave, meridian: intro.meridian },
    opponentReveal:locale === 'ar' ? 'تلتقي {school} مع {opponent} في الجولة التأهيلية الأولى.' : zh ? '首场资格赛由{school}对阵{opponent}，共六道题。' : `${flat.opponent}: {school} — {opponent}.`, approaches:{independent:approach(0),mina:approach(1),team:approach(2)},
    qualifierIntro: intro.qualifier,locked:`${flat.submit} ✓`,confirmTitle:flat.finish,confirmText:`${flat.question} 6/6 — ${flat.finish}`,cancel:flat.tryAgain,confirm:flat.finish,
    tiers:{developing:`${flat.score} 0–2`,strong:`${flat.score} 3–4`,standout:`${flat.score} 5–6`},tierMessages:{developing:flat.results,strong:flat.results,standout:flat.results},item:flat.prepare,
  };
}

const trainingBase:DerivativeQuestion[]=[
  {id:'dl-train-limit',prompt:"For f(x)=x², evaluate f′(3) using lim(h→0)[f(3+h)−f(3)]/h.",options:['3','6','9','12'],correct:1,explanation:'[(3+h)²−9]/h = 6+h, so the limit is 6.'},
  {id:'dl-train-continuity',prompt:'Which statement about differentiability at x=a is true?',options:['Continuity always implies differentiability.','Differentiability implies continuity; |x| at 0 disproves the converse.','Differentiability and continuity are unrelated.','|x| is differentiable at 0.'],correct:1,explanation:'Differentiability implies continuity. |x| is continuous at 0 but has unequal one-sided derivatives.'},
  {id:'dl-train-power',prompt:'Find d/dx(3x⁴−5x²+7).',options:['12x³−10x','12x⁴−10x²','3x³−5x','12x³−5x'],correct:0,explanation:'Apply the power rule term by term; the constant differentiates to zero.'},
  {id:'dl-train-product',prompt:'Find d/dx[x² sin(x)].',options:['2x cos(x)','x² cos(x)','2x sin(x)+x² cos(x)','2x sin(x)+cos(x)'],correct:2,explanation:'The product rule gives (2x)sin(x)+x²cos(x).'},
];
const qualifierBase:DerivativeQuestion[]=[
  {id:'dl-qual-poly',prompt:'Find d/dx(2x⁵−3x²+4).',options:['10x⁴−6x','10x⁴−3x','2x⁴−6x','10x⁵−6x²'],correct:0,explanation:'The power rule gives 10x⁴−6x; the constant contributes zero.'},
  {id:'dl-qual-product',prompt:'Find d/dx[(x²+1)eˣ].',options:['2xeˣ','eˣ(x²+2x+1)','eˣ(x²+1)','2x(x²+1)eˣ'],correct:1,explanation:'Product rule: 2xeˣ+(x²+1)eˣ=eˣ(x²+2x+1).'},
  {id:'dl-qual-quotient',prompt:'Find d/dx[(x+1)/(x−1)].',options:['2/(x−1)²','−2/(x−1)²','−1/(x−1)','2/(x+1)²'],correct:1,explanation:'[(x−1)−(x+1)]/(x−1)²=−2/(x−1)².'},
  {id:'dl-qual-trig',prompt:'Find d/dx[3sin(x)−2cos(x)].',options:['3cos(x)−2sin(x)','3sin(x)+2cos(x)','3cos(x)+2sin(x)','−3sin(x)−2cos(x)'],correct:2,explanation:'The derivatives are 3cos(x) and +2sin(x).'},
  {id:'dl-qual-tangent',prompt:'For f(x)=x³ at x=2, which is the tangent line?',options:['y−8=12(x−2)','y−2=8(x−12)','y−8=6(x−2)','y=12x+8'],correct:0,explanation:'The point is (2,8) and f′(2)=3(2²)=12.'},
  {id:'dl-qual-units',prompt:"Position s(t) is in metres and time is in seconds. What does s′(4)=6 mean?",options:['At 4 s, position is 6 m.','Average speed is 6 m/s.','At 4 s, instantaneous velocity is 6 m/s.','Acceleration is 6 m/s².'],correct:2,explanation:'A position derivative is instantaneous velocity, measured in metres per second.'},
];
const concept:Record<Exclude<LocaleCode,'en'>,{diff:string;implies:string;converse:string;units:string;instant:string;position:string;average:string;acceleration:string}>={
  'zh-CN':{diff:'关于 x=a 处可微，哪个说法正确？',implies:'可微必连续；|x| 在 0 处说明逆命题不成立。',converse:'连续必可微。',units:'s(t) 用米、t 用秒。s′(4)=6 表示什么？',instant:'t=4 时瞬时速度为 6 m/s。',position:'t=4 时位置为 6 m。',average:'平均速度为 6 m/s。',acceleration:'加速度为 6 m/s²。'},
  'zh-TW':{diff:'關於 x=a 處可微，哪個說法正確？',implies:'可微必連續；|x| 在 0 處說明逆命題不成立。',converse:'連續必可微。',units:'s(t) 用公尺、t 用秒。s′(4)=6 表示什麼？',instant:'t=4 時瞬時速度為 6 m/s。',position:'t=4 時位置為 6 m。',average:'平均速度為 6 m/s。',acceleration:'加速度為 6 m/s²。'},
  ja:{diff:'x=a での微分可能性について正しいものは？',implies:'微分可能なら連続。|x| の x=0 は逆が成り立たない例。',converse:'連続なら必ず微分可能。',units:'位置 s(t) は m、時間 t は s。s′(4)=6 の意味は？',instant:'t=4 の瞬間速度は 6 m/s。',position:'t=4 の位置は 6 m。',average:'平均速度は 6 m/s。',acceleration:'加速度は 6 m/s²。'},
  ko:{diff:'x=a에서 미분 가능성에 대한 옳은 설명은?',implies:'미분 가능하면 연속이다. |x|의 x=0은 역이 성립하지 않는 예다.',converse:'연속이면 항상 미분 가능하다.',units:'위치 s(t)는 m, 시간 t는 s이다. s′(4)=6의 뜻은?',instant:'t=4에서 순간 속도는 6 m/s이다.',position:'t=4에서 위치는 6 m이다.',average:'평균 속도는 6 m/s이다.',acceleration:'가속도는 6 m/s²이다.'},
  de:{diff:'Welche Aussage zur Differenzierbarkeit bei x=a stimmt?',implies:'Differenzierbarkeit impliziert Stetigkeit; |x| bei 0 widerlegt die Umkehrung.',converse:'Stetigkeit impliziert immer Differenzierbarkeit.',units:'s(t) in Metern, t in Sekunden: Was bedeutet s′(4)=6?',instant:'Bei t=4 beträgt die Momentangeschwindigkeit 6 m/s.',position:'Bei t=4 ist der Ort 6 m.',average:'Die Durchschnittsgeschwindigkeit ist 6 m/s.',acceleration:'Die Beschleunigung ist 6 m/s².'},
  es:{diff:'¿Qué afirmación sobre la derivabilidad en x=a es cierta?',implies:'Derivable implica continua; |x| en 0 refuta el recíproco.',converse:'Continua siempre implica derivable.',units:'s(t) está en metros y t en segundos. ¿Qué significa s′(4)=6?',instant:'La velocidad instantánea en t=4 es 6 m/s.',position:'La posición en t=4 es 6 m.',average:'La velocidad media es 6 m/s.',acceleration:'La aceleración es 6 m/s².'},
  fr:{diff:'Quelle affirmation sur la dérivabilité en x=a est vraie ?',implies:'Dérivable implique continue ; |x| en 0 réfute la réciproque.',converse:'Continue implique toujours dérivable.',units:'s(t) est en mètres et t en secondes. Que signifie s′(4)=6 ?',instant:'La vitesse instantanée à t=4 est 6 m/s.',position:'La position à t=4 est 6 m.',average:'La vitesse moyenne est 6 m/s.',acceleration:'L’accélération est 6 m/s².'},
  'pt-BR':{diff:'Qual afirmação sobre derivabilidade em x=a é verdadeira?',implies:'Derivável implica contínua; |x| em 0 refuta a recíproca.',converse:'Contínua sempre implica derivável.',units:'s(t) está em metros e t em segundos. O que significa s′(4)=6?',instant:'A velocidade instantânea em t=4 é 6 m/s.',position:'A posição em t=4 é 6 m.',average:'A velocidade média é 6 m/s.',acceleration:'A aceleração é 6 m/s².'},
  hi:{diff:'x=a पर अवकलनीयता के बारे में कौन-सा कथन सही है?',implies:'अवकलनीय होने पर सतत; x=0 पर |x| इसका विलोम गलत दिखाता है।',converse:'सतत होने पर हमेशा अवकलनीय।',units:'s(t) मीटर और t सेकंड में है। s′(4)=6 का क्या अर्थ है?',instant:'t=4 पर तात्कालिक वेग 6 m/s है।',position:'t=4 पर स्थिति 6 m है।',average:'औसत वेग 6 m/s है।',acceleration:'त्वरण 6 m/s² है।'},
  ar:{diff:'أي عبارة صحيحة عن قابلية الاشتقاق عند x=a؟',implies:'قابلية الاشتقاق تستلزم الاستمرارية؛ و|x| عند 0 ينفي العكس.',converse:'الاستمرارية تستلزم دائمًا قابلية الاشتقاق.',units:'الموضع s(t) بالمتر والزمن t بالثانية. ماذا يعني s′(4)=6؟',instant:'السرعة اللحظية عند t=4 هي 6 m/s.',position:'الموضع عند t=4 هو 6 m.',average:'السرعة المتوسطة 6 m/s.',acceleration:'التسارع 6 m/s².'},
};
function localizedQuestions(locale:Exclude<LocaleCode,'en'>,qualifier:boolean):DerivativeQuestion[]{const c=concept[locale];if(!qualifier)return[
  {...trainingBase[0],prompt:'f(x)=x²,  lim(h→0)[f(3+h)−f(3)]/h = ?',explanation:'[(3+h)²−9]/h = 6+h → 6.'},
  {...trainingBase[1],prompt:c.diff,options:[c.converse,c.implies,'|x|: x=0 ✓','|x|: x=0, f′(0)=0'],explanation:c.implies},
  {...trainingBase[2],prompt:'d/dx(3x⁴−5x²+7) = ?',explanation:'3·4x³−5·2x = 12x³−10x.'},
  {...trainingBase[3],prompt:'d/dx[x² sin(x)] = ?',explanation:'(2x)sin(x)+x²cos(x).'},
];const explanations=['d/dx = 10x⁴−6x.','(2x)eˣ+(x²+1)eˣ = eˣ(x²+2x+1).','[(x−1)−(x+1)]/(x−1)² = −2/(x−1)².','d/dx = 3cos(x)+2sin(x).','(2,8), f′(2)=12 ⇒ y−8=12(x−2).',c.instant];return qualifierBase.map((q,i)=>i===5?{...q,prompt:c.units,options:[c.position,c.average,c.instant,c.acceleration],explanation:c.instant}:{...q,prompt:i===4?'f(x)=x³, x=2: ?':q.prompt.replace(/^Find /,'').replace(/^For /,''),explanation:explanations[i]})}
export function trainingQuestions(locale: LocaleCode) {
  if (locale === 'en') return trainingBase;
  const questions = localizedQuestions(locale, false);
  if (locale !== 'ar') return questions;
  return [
    {...questions[0], prompt: `إذا كانت ${ltr('f(x) = x²')}، فما قيمة ${ltr('f′(3)')} باستخدام ${ltr('lim(h→0) [f(3+h) − f(3)]/h')}؟`, explanation: `بعد التبسيط نحصل على ${ltr('[(3+h)² − 9]/h = 6+h')}، فتكون النهاية 6.`},
    {...questions[1], prompt: `أي عبارة عن قابلية الاشتقاق عند ${ltr('x = a')} صحيحة؟`, options: ['الاستمرارية تستلزم دائمًا قابلية الاشتقاق.', `قابلية الاشتقاق تستلزم الاستمرارية، و${ltr('|x|')} عند الصفر مثال ينفي العكس.`, 'قابلية الاشتقاق والاستمرارية لا علاقة بينهما.', `الدالة ${ltr('|x|')} قابلة للاشتقاق عند الصفر.`], explanation: `قابلية الاشتقاق تستلزم الاستمرارية. الدالة ${ltr('|x|')} مستمرة عند الصفر، لكن مشتقتيها من الجانبين مختلفتان.`},
    {...questions[2], prompt: `احسب ${ltr('d/dx(3x⁴ − 5x² + 7)')}.`, explanation: `بقاعدة القوى يكون الناتج ${ltr('12x³ − 10x')}، ومشتقة الثابت صفر.`},
    {...questions[3], prompt: `احسب ${ltr('d/dx[x² sin(x)]')}.`, explanation: `تعطي قاعدة الضرب ${ltr('(2x)sin(x) + x²cos(x)')}.`},
  ];
}
export function qualifierQuestions(locale:LocaleCode){return locale==='en'?qualifierBase:localizedQuestions(locale,true)}
