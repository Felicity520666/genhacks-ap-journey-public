import type { AppearanceId } from '../types/save';

export const PARK_ART = '/assets/story/park/';
export const PARK_KNEELING: Record<AppearanceId, string> = {
  childF01: PARK_ART + 'flatten-f01.webp',
  childF02: PARK_ART + 'flatten-f02.webp',
  childM01: PARK_ART + 'flatten-m01.webp',
  childM02: PARK_ART + 'flatten-m02.webp',
};

const beats = {
  'childhood-home-played': ['offer', 'take', 'throw', 'lost'],
  'childhood-park-team': ['spot', 'found', 'flatten', 'chalk', 'bridge'],
  'childhood-park-track': ['leaves', 'retrieve', 'stones', 'bridge'],
} as const;

export type ParkBeat = typeof beats[keyof typeof beats][number];

export function parkBeat(nodeId: string, line: number): ParkBeat | undefined {
  return beats[nodeId as keyof typeof beats]?.[line];
}
