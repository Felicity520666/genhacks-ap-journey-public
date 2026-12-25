import { gameText } from '../i18n/gameText';
import type { LocaleCode } from '../i18n/types';
const names:Record<LocaleCode,{title:string;create:string;join:string;back:string;offline:string}>={
 en:{title:'Interschool Calculus League',create:'Create room',join:'Join room',back:'Study Hub',offline:'Offline practice'},
 'zh-CN':{title:'校际微积分联赛',create:'创建房间',join:'加入房间',back:'学习中心',offline:'离线练习'},
 es:{title:'Liga Interescolar de Cálculo',create:'Crear sala',join:'Unirse a sala',back:'Centro de estudio',offline:'Práctica sin conexión'},
 'pt-BR':{title:'Liga Interescolar de Cálculo',create:'Criar sala',join:'Entrar na sala',back:'Central de estudos',offline:'Prática offline'},
 fr:{title:'Ligue interscolaire de calcul',create:'Créer une salle',join:'Rejoindre',back:'Centre d’étude',offline:'Exercice hors ligne'},
 de:{title:'Schulübergreifende Analysis-Liga',create:'Raum erstellen',join:'Raum beitreten',back:'Lernzentrum',offline:'Offline-Übung'},
 hi:{title:'अंतरविद्यालय कैलकुलस लीग',create:'कमरा बनाएँ',join:'कमरे में जाएँ',back:'अध्ययन केंद्र',offline:'ऑफ़लाइन अभ्यास'},
 ar:{title:'دوري التفاضل والتكامل بين المدارس',create:'إنشاء غرفة',join:'الانضمام إلى غرفة',back:'مركز الدراسة',offline:'تدريب دون اتصال'},
 ko:{title:'학교 대항 미적분 리그',create:'방 만들기',join:'방 참가',back:'학습 허브',offline:'오프라인 연습'},
 'zh-TW':{title:'校際微積分聯賽',create:'建立房間',join:'加入房間',back:'學習中心',offline:'離線練習'},
 ja:{title:'学校対抗微積分リーグ',create:'ルーム作成',join:'ルーム参加',back:'学習ハブ',offline:'オフライン練習'},
};
const labels = {duel:'Duel',relay:'Co-op Relay',code:'Room code',name:'Display name',start:'Start match',lock:'Lock answer',synthesis:'Lock team explanation',ready:'Ready to continue',leave:'Leave room',waiting:'Waiting for the other player…',reconnecting:'Connection interrupted. Reconnecting…',round:'Round',results:'Match results',draw:'Draw',team:'Team points',review:'Review round'} as const;
export const leagueOnlineCopy = (locale: LocaleCode) => {
  const localized = Object.fromEntries(Object.entries(labels).map(([key, label]) => [key, gameText(locale, label)])) as Record<keyof typeof labels, string>;
  return { ...names[locale], ...localized };
};
export const PAGES_LEAGUE_NOTICE = {
  en: 'Online matches are unavailable in this playtest. You can still play on this device.',
  'zh-CN': '此试玩版不提供在线比赛。你仍可在本机对战。',
  'zh-TW': '此試玩版不提供線上比賽。你仍可在這台裝置上對戰。',
  ja: 'この体験版ではオンライン対戦は利用できません。この端末での対戦はできます。',
  ko: '이 체험판에서는 온라인 대전을 이용할 수 없습니다. 이 기기에서 대전할 수 있어요.',
  ar: 'المباريات عبر الإنترنت غير متاحة في هذه النسخة التجريبية. يمكنك اللعب على هذا الجهاز.',
  hi: 'इस परीक्षण संस्करण में ऑनलाइन मुकाबले उपलब्ध नहीं हैं। आप इस डिवाइस पर खेल सकते हैं।',
  fr: 'Les matchs en ligne sont indisponibles dans cette version d’essai. Tu peux jouer sur cet appareil.',
  de: 'Onlinepartien sind in dieser Testversion nicht verfügbar. Du kannst auf diesem Gerät spielen.',
  es: 'Las partidas en línea no están disponibles en esta versión de prueba. Puedes jugar en este dispositivo.',
  'pt-BR': 'As partidas on-line estão indisponíveis nesta versão de teste. Você pode jogar neste dispositivo.',
} satisfies Record<LocaleCode, string>;
