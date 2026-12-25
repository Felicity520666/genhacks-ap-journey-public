import { ARCADE_HEIGHT, FLYER_LEFT, FLYER_SIZE, LANTERN_WIDTH, type ArcadeMotion, type Obstacle } from './arcadeMotion';

export const FLIGHT_FRAME_SIZE = 48;
const CYCLE = [0, 1, 2, 1] as const;

export function spritePose(distance: number) {
  return distance === 0 ? 1 : CYCLE[Math.floor(distance / 17) % CYCLE.length];
}

export function flyerTop(y: number) {
  return Math.round(y) - Math.floor(FLYER_SIZE / 2);
}

export function lanternHeight(image: HTMLImageElement) {
  return Math.round(LANTERN_WIDTH * image.naturalHeight / image.naturalWidth);
}

export function* lanternTops(obstacle: Obstacle, height: number) {
  for (let y = obstacle.gapTop - height; y > -height; y -= height - 2) yield y;
  for (let y = obstacle.gapTop + obstacle.height; y < ARCADE_HEIGHT; y += height - 2) yield y;
}

export type SpriteMask = { width: number; height: number; pixels: Uint8ClampedArray };

export function opaqueOverlap(a: SpriteMask, ax: number, ay: number, b: SpriteMask, bx: number, by: number) {
  for (let y = Math.max(ay, by); y < Math.min(ay + a.height, by + b.height); y++) {
    for (let x = Math.max(ax, bx); x < Math.min(ax + a.width, bx + b.width); x++) {
      const aIndex = ((y - ay) * a.width + x - ax) * 4 + 3;
      const bIndex = ((y - by) * b.width + x - bx) * 4 + 3;
      if (a.pixels[aIndex] >= 128 && b.pixels[bIndex] >= 128) return true;
    }
  }
  return false;
}

export function createLanternCollision(flyer: HTMLImageElement, lantern: HTMLImageElement) {
  const context = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  if (!context) return;

  const mask = (image: HTMLImageElement, sourceX: number, sourceWidth: number, sourceHeight: number, width: number, height: number) => {
    context.canvas.width = width;
    context.canvas.height = height;
    context.imageSmoothingEnabled = false;
    context.drawImage(image, sourceX, 0, sourceWidth, sourceHeight, 0, 0, width, height);
    return { width, height, pixels: context.getImageData(0, 0, width, height).data };
  };

  const flyers = [0, 1, 2].map(pose => mask(flyer, pose * FLIGHT_FRAME_SIZE, FLIGHT_FRAME_SIZE, FLIGHT_FRAME_SIZE, FLYER_SIZE, FLYER_SIZE));
  const lanternMask = mask(lantern, 0, lantern.naturalWidth, lantern.naturalHeight, LANTERN_WIDTH, lanternHeight(lantern));

  return (state: ArcadeMotion, obstacle: Obstacle) => {
    const x = Math.round(obstacle.x);
    if (x >= FLYER_LEFT + FLYER_SIZE || x + LANTERN_WIDTH <= FLYER_LEFT) return false;
    const flyerMask = flyers[spritePose(state.distance)];
    const y = flyerTop(state.y);
    for (const top of lanternTops(obstacle, lanternMask.height)) {
      if (opaqueOverlap(flyerMask, FLYER_LEFT, y, lanternMask, x, top)) return true;
    }
    return false;
  };
}
