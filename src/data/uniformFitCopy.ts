import type { LocaleCode } from '../i18n/types';
import type { UniformFit } from '../types/save';

export const UNIFORM_FIT_DETAIL: Record<LocaleCode, Record<UniformFit, string>> = {
  en: { tailored: 'Closer at the shoulders and waist for a neat silhouette.', relaxed: 'A little more room through the body and sleeves for movement.' },
  'zh-CN': { tailored: '肩部和腰部更贴身，轮廓更利落。', relaxed: '衣身和袖子留量更大，活动更自在。' },
  'zh-TW': { tailored: '肩部和腰部更貼身，輪廓更俐落。', relaxed: '衣身和袖子留量更大，活動更自在。' },
  fr: { tailored: 'Une coupe plus ajustée aux épaules et à la taille.', relaxed: 'Plus d’aisance dans le corps et les manches pour bouger.' },
  es: { tailored: 'Más ajustado en los hombros y la cintura.', relaxed: 'Más holgura en el cuerpo y las mangas para moverte.' },
  de: { tailored: 'Enger an Schultern und Taille für eine klare Silhouette.', relaxed: 'Mehr Platz am Oberkörper und in den Ärmeln für Bewegungsfreiheit.' },
  'pt-BR': { tailored: 'Mais justo nos ombros e na cintura.', relaxed: 'Mais espaço no corpo e nas mangas para se movimentar.' },
  ja: { tailored: '肩とウエストに沿った、すっきりした着心地。', relaxed: '身頃や袖にゆとりがあり、動きやすい着心地。' },
  ko: { tailored: '어깨와 허리에 더 꼭 맞는 단정한 핏이에요.', relaxed: '몸통과 소매에 여유가 있어 움직이기 편해요.' },
  hi: { tailored: 'कंधों और कमर पर ज़्यादा सटी हुई सिलाई।', relaxed: 'हिलने-डुलने के लिए धड़ और बाँहों में थोड़ी ज़्यादा जगह।' },
  ar: { tailored: 'قَصّة أقرب إلى الجسم عند الكتفين والخصر.', relaxed: 'مساحة إضافية في الجذع والأكمام لتسهيل الحركة.' },
};
