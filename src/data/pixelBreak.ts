import { copyByLocale } from '../i18n/copy';
import type { SaveGame } from '../types/save';
import { coinBalance } from './campusShop/catalog';

export const PIXEL_AVATARS = ['mushroom', 'cat', 'robot'] as const;
export const PIXEL_LOGO = '/assets/pixel-break/arcade-logo.png';
export type PixelAvatar = typeof PIXEL_AVATARS[number];
export const GREENHOUSE_STARS = [
  { x: 21, y: 39, light: 'sun' }, { x: 39, y: 36, light: 'sun' },
  { x: 25, y: 58, light: 'sun' }, { x: 44, y: 53, light: 'sun' },
  { x: 60, y: 40, light: 'moon' }, { x: 79, y: 34, light: 'moon' },
  { x: 64, y: 61, light: 'moon' }, { x: 81, y: 57, light: 'moon' },
] as const;
export const GREENHOUSE_LAMPS = [
  { x: 30, y: 76, light: 'sun' }, { x: 72, y: 76, light: 'moon' },
] as const;
export type GreenhouseLight = typeof GREENHOUSE_LAMPS[number]['light'];
export type GreenhouseLampState = { light: GreenhouseLight; until: number };
export const GREENHOUSE_LIGHT_SECONDS = 8;

export function greenhouseCoinAt(position: { x: number; y: number }, lamp: GreenhouseLampState | undefined,
  caught: ReadonlySet<number>, now: number) {
  if (!lamp || lamp.until <= now) return -1;
  return GREENHOUSE_STARS.findIndex((point, index) =>
    point.light === lamp.light && !caught.has(index) &&
    Math.hypot(point.x - position.x, (point.y - position.y) * .73) < 5.5);
}

export function payPixelBreak(save: SaveGame, round: string, reward: number): Partial<SaveGame> {
  if (!Number.isSafeInteger(reward) || reward <= 0 || save.pixelArcadeLastRound === round) return {};
  return {
    pixelArcadeLastRound: round,
    campusWallet: { ...save.campusWallet, coins: coinBalance(save) + reward },
  };
}

export const PIXEL_COPY = copyByLocale([
  'entry', 'lounge', 'choose', 'mushroom', 'cat', 'robot', 'leave', 'change', 'move', 'interact',
  'shelf', 'garden', 'earned', 'again', 'wallet', 'up', 'left', 'down', 'right',
], {
  en: ['Take a pixel break', 'Pixel lounge', 'Choose a character', 'Little Mushroom', 'Little Cat', 'Little Robot', 'Back to campus', 'Change character', 'Move with the arrow keys, WASD, or the direction buttons.', 'Interact', 'Bookshelf', 'Sun & Moon Greenhouse', 'You earned {coins} coins.', 'Play another round', 'Wallet', 'Up', 'Left', 'Down', 'Right'],
  'zh-CN': ['玩一会儿像素小游戏', '像素休息室', '选一个像素角色', '小蘑菇', '小猫', '小机器人', '返回校园', '换角色', '用方向键、WASD 或屏幕方向按钮移动。', '互动', '书架', '日月温室', '你赚到了 {coins} 枚金币。', '再玩一局', '金币余额', '上', '左', '下', '右'],
  'zh-TW': ['玩一下像素小遊戲', '像素休息室', '選一個像素角色', '小蘑菇', '小貓', '小機器人', '返回校園', '換角色', '用方向鍵、WASD 或螢幕方向按鈕移動。', '互動', '書架', '日月溫室', '你賺到了 {coins} 枚金幣。', '再玩一局', '金幣餘額', '上', '左', '下', '右'],
  ja: ['ピクセルゲームでひと休み', 'ピクセルラウンジ', 'キャラクターを選ぶ', '小さなキノコ', '子ネコ', '小さなロボット', 'キャンパスに戻る', 'キャラクターを変える', '矢印キー、WASD、または画面の方向ボタンで移動できます。', '調べる', '本棚', '太陽と月の温室', 'コインを{coins}枚獲得しました。', 'もう一度遊ぶ', '所持コイン', '上', '左', '下', '右'],
  ko: ['픽셀 게임으로 잠깐 쉬기', '픽셀 휴게실', '캐릭터를 골라요', '작은 버섯', '아기 고양이', '작은 로봇', '캠퍼스로 돌아가기', '캐릭터 바꾸기', '방향키, WASD 또는 화면의 방향 버튼으로 움직여요.', '살펴보기', '책장', '해와 달의 온실', '코인 {coins}개를 얻었어요.', '한 판 더', '보유 코인', '위', '왼쪽', '아래', '오른쪽'],
  ar: ['استرح مع لعبة بكسل', 'صالة البكسل', 'اختر شخصية', 'الفطر الصغير', 'القط الصغير', 'الروبوت الصغير', 'العودة إلى الحرم', 'تغيير الشخصية', 'تحرّك بمفاتيح الأسهم أو WASD أو بأزرار الاتجاه على الشاشة.', 'تفاعل', 'رف الكتب', 'دفيئة الشمس والقمر', 'ربحت {coins} عملات.', 'العب جولة أخرى', 'الرصيد', 'أعلى', 'يسار', 'أسفل', 'يمين'],
  hi: ['पिक्सेल खेल में थोड़ा आराम', 'पिक्सेल विश्राम कक्ष', 'एक किरदार चुनो', 'नन्हा मशरूम', 'नन्ही बिल्ली', 'नन्हा रोबोट', 'कैंपस लौटो', 'किरदार बदलो', 'तीर वाली कुंजियों, WASD या स्क्रीन के दिशा बटनों से चलो।', 'बातचीत या जाँच', 'किताबों की अलमारी', 'सूरज और चाँद का ग्रीनहाउस', 'तुमने {coins} सिक्के कमाए।', 'फिर खेलो', 'सिक्कों का बटुआ', 'ऊपर', 'बाएँ', 'नीचे', 'दाएँ'],
  fr: ['Faire une pause jeu pixel', 'Salon pixel', 'Choisis un personnage', 'Petit champignon', 'Petit chat', 'Petit robot', 'Retour au campus', 'Changer de personnage', 'Déplace-toi avec les flèches, WASD ou les boutons de direction.', 'Interagir', 'Bibliothèque', 'La serre du soleil et de la lune', 'Tu as gagné {coins} pièces.', 'Rejouer', 'Porte-monnaie', 'Haut', 'Gauche', 'Bas', 'Droite'],
  de: ['Kurze Pixelpause', 'Pixellounge', 'Wähle eine Figur', 'Kleiner Pilz', 'Kleine Katze', 'Kleiner Roboter', 'Zurück zum Campus', 'Figur wechseln', 'Nutze die Pfeiltasten, WASD oder die Richtungstasten auf dem Bildschirm.', 'Interagieren', 'Bücherregal', 'Gewächshaus von Sonne und Mond', 'Du hast {coins} Münzen verdient.', 'Noch eine Runde', 'Guthaben', 'Hoch', 'Links', 'Runter', 'Rechts'],
  es: ['Descansar con un minijuego pixelado', 'Sala pixelada', 'Elige un personaje', 'Setita', 'Gatito', 'Robotito', 'Volver al campus', 'Cambiar de personaje', 'Muévete con las flechas, WASD o los botones de dirección.', 'Interactuar', 'Estantería', 'Invernadero del Sol y la Luna', 'Ganaste {coins} monedas.', 'Jugar otra vez', 'Monedero', 'Arriba', 'Izquierda', 'Abajo', 'Derecha'],
  'pt-BR': ['Fazer uma pausa com um jogo pixelado', 'Sala pixelada', 'Escolha um personagem', 'Cogumelinho', 'Gatinho', 'Robozinho', 'Voltar ao campus', 'Trocar de personagem', 'Use as setas, WASD ou os botões de direção da tela.', 'Interagir', 'Estante', 'Estufa do Sol e da Lua', 'Você ganhou {coins} moedas.', 'Jogar novamente', 'Carteira', 'Cima', 'Esquerda', 'Baixo', 'Direita'],
});
