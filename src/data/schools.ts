// ─── School configuration — edit here to update all school data ─────────────

export type SchoolTier = 'standard' | 'elite';

export interface SchoolData {
  id: string;
  chineseName: string;
  englishName: string;
  tier: SchoolTier;
  themeColor: string;
  uniformDescription: string;
  tutorSpiritId: string;
}

export const SCHOOLS: SchoolData[] = [
  {
    id: 'qinghe',
    chineseName: '青禾学校',
    englishName: 'Qinghe School',
    tier: 'standard',
    themeColor: '#2F7D63',
    uniformDescription: 'Modern Chinese navy-and-white sports uniform with green school accents',
    tutorSpiritId: 'sprig',
  },
  {
    id: 'maplewood',
    chineseName: '枫林学校',
    englishName: 'Maplewood School',
    tier: 'standard',
    themeColor: '#A93A4A',
    uniformDescription: 'White top with burgundy plaid skirt or trousers',
    tutorSpiritId: 'maple',
  },
  {
    id: 'dawnbridge',
    chineseName: '晨桥学校',
    englishName: 'Dawnbridge School',
    tier: 'standard',
    themeColor: '#C89422',
    uniformDescription: 'White shirt, charcoal knitwear, grey plaid skirt or trousers',
    tutorSpiritId: 'sol',
  },
  {
    id: 'asterwave',
    chineseName: '澜星学校',
    englishName: 'Asterwave School',
    tier: 'elite',
    themeColor: '#2F5F9E',
    uniformDescription: 'Refined navy daily uniform with pale-blue piping',
    tutorSpiritId: 'aster',
  },
  {
    id: 'meridian',
    chineseName: '经纬学校',
    englishName: 'Meridian School',
    tier: 'elite',
    themeColor: '#6D4C8C',
    uniformDescription: 'Charcoal and deep-purple daily uniform with subtle geometric details',
    tutorSpiritId: 'vector',
  },
];

export function getSchoolById(id: string): SchoolData | undefined {
  return SCHOOLS.find((s) => s.id === id);
}
