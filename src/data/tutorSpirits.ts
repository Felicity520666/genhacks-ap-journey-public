import type { SchoolId } from '../types/save';

export type TutorSpiritId = 'sprig' | 'maple' | 'sol' | 'aster' | 'vector';

export interface TutorSpiritData {
  id: TutorSpiritId;
  chineseName: string;
  englishName: string;
  schoolId: SchoolId;
  approach: string;
}

export const TUTOR_SPIRITS: readonly TutorSpiritData[] = [
  { id: 'sprig', chineseName: '禾芽', englishName: 'Sprig', schoolId: 'qinghe', approach: 'Look for patterns with a few nearby values.' },
  { id: 'maple', chineseName: '枫团', englishName: 'Maple', schoolId: 'maplewood', approach: 'Explain the idea using slopes or a concrete change in a quantity.' },
  { id: 'sol', chineseName: '曜点', englishName: 'Sol', schoolId: 'dawnbridge', approach: 'Break the problem into intervals and check signs and turning points.' },
  { id: 'aster', chineseName: '澜星', englishName: 'Aster', schoolId: 'asterwave', approach: 'Explain accumulated change with a rate, its units, and a running total.' },
  { id: 'vector', chineseName: '维点', englishName: 'Vector', schoolId: 'meridian', approach: 'Turn equations into sketches, geometric relationships or a slope field when that helps.' },
];

export function getTutorSpiritById(id: string): TutorSpiritData | undefined {
  return TUTOR_SPIRITS.find(spirit => spirit.id === id);
}
