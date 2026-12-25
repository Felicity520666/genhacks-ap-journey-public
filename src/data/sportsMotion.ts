import type { AppearanceId } from '../types/save';

// Frame order and outfit match the reviewed motion manifest in the sports pack.
export const TRACK_OUTFIT = 'default-teen-trackwear';
export const TRACK_BACKGROUNDS = {
  run: '/assets/backgrounds/campus-life/track-straight.webp',
  cartwheel: '/assets/backgrounds/campus-life/field-turf.webp',
} as const;
export type FieldMode = keyof typeof TRACK_BACKGROUNDS;

export const TRACK_FRAMES: Record<AppearanceId, Record<FieldMode, readonly string[]>> = {
  childF01: {
    run: [
      '/assets/characters/sports/f01/run-stride-a.webp',
      '/assets/characters/sports/f01/run-pass.webp',
      '/assets/characters/sports/f01/run-stride-b.webp',
      '/assets/characters/sports/f01/run-pass.webp',
    ],
    cartwheel: [
      '/assets/characters/sports/f01/cartwheel-ready.webp',
      '/assets/characters/sports/f01/cartwheel-plant.webp',
      '/assets/characters/sports/f01/cartwheel-invert.webp',
      '/assets/characters/sports/f01/cartwheel-land.webp',
    ],
  },
  childF02: {
    run: [
      '/assets/characters/sports/f02/run-stride-a.webp',
      '/assets/characters/sports/f02/run-pass.webp',
      '/assets/characters/sports/f02/run-stride-b.webp',
      '/assets/characters/sports/f02/run-pass.webp',
    ],
    cartwheel: [
      '/assets/characters/sports/f02/cartwheel-ready.webp',
      '/assets/characters/sports/f02/cartwheel-plant.webp',
      '/assets/characters/sports/f02/cartwheel-invert.webp',
      '/assets/characters/sports/f02/cartwheel-land.webp',
    ],
  },
  childM01: {
    run: [
      '/assets/characters/sports/m01/run-stride-a.webp',
      '/assets/characters/sports/m01/run-pass.webp',
      '/assets/characters/sports/m01/run-stride-b.webp',
      '/assets/characters/sports/m01/run-pass.webp',
    ],
    cartwheel: [
      '/assets/characters/sports/m01/cartwheel-ready.webp',
      '/assets/characters/sports/m01/cartwheel-plant.webp',
      '/assets/characters/sports/m01/cartwheel-invert.webp',
      '/assets/characters/sports/m01/cartwheel-land.webp',
    ],
  },
  childM02: {
    run: [
      '/assets/characters/sports/m02/run-stride-a.webp',
      '/assets/characters/sports/m02/run-pass.webp',
      '/assets/characters/sports/m02/run-stride-b.webp',
      '/assets/characters/sports/m02/run-pass.webp',
    ],
    cartwheel: [
      '/assets/characters/sports/m02/cartwheel-ready.webp',
      '/assets/characters/sports/m02/cartwheel-plant.webp',
      '/assets/characters/sports/m02/cartwheel-invert.webp',
      '/assets/characters/sports/m02/cartwheel-land.webp',
    ],
  },
};
