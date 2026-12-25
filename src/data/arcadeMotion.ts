export type Challenge = 'runner' | 'flight';
export const ARCADE_WIDTH = 480;
export const ARCADE_HEIGHT = 270;
export const RUNNER_FLOOR = 247;
export const ACTOR_X = 98;
export const FLYER_SIZE = 35;
export const FLYER_LEFT = ACTOR_X - Math.floor(FLYER_SIZE / 2);
export const LANTERN_WIDTH = 38;
export type Obstacle = { x: number; width: number; height: number; gapTop: number; passed: boolean };
export type ArcadeMotion = {
  y: number; velocity: number; score: number; lost: boolean;
  next: number; distance: number; sequence: number; obstacles: Obstacle[];
};
const GAPS = [78, 96, 67, 83, 55, 94, 61, 76];

export function newMotion(game: Challenge): ArcadeMotion {
  return { y: game === 'runner' ? RUNNER_FLOOR : 126, velocity: 0, score: 0, lost: false, next: 8, distance: 0, sequence: 0, obstacles: [] };
}

export function stepMotion(state: ArcadeMotion, game: Challenge, delta: number, action: boolean,
  hitsLantern?: (state: ArcadeMotion, obstacle: Obstacle) => boolean) {
  const flying = game === 'flight';
  const pace = flying ? 2.18 + Math.min(.85, state.score * .025) : 3.1 + Math.min(1.5, state.score * .06);
  const grounded = !flying && state.y >= RUNNER_FLOOR;
  if (action && (flying || grounded)) state.velocity = flying ? -4.35 : -9.1;
  state.velocity += (flying ? .18 : .46) * delta;
  state.y += state.velocity * delta;
  if (!flying && state.y >= RUNNER_FLOOR) { state.y = RUNNER_FLOOR; state.velocity = 0; }
  state.next -= delta;
  state.distance += pace * delta;
  if (state.next <= 0) {
    const n = state.sequence++;
    state.obstacles.push({
      x: ARCADE_WIDTH + 12,
      width: flying ? LANTERN_WIDTH : 22 + (n % 3) * 4,
      height: flying ? 112 - Math.min(22, state.score) : 21 + (n % 4) * 5,
      gapTop: GAPS[n % GAPS.length],
      passed: false,
    });
    state.next = flying ? 110 : 74 + (n % 3) * 8;
  }

  if (flying && (state.y <= 10 || state.y >= ARCADE_HEIGHT - 10)) state.lost = true;
  for (const obstacle of state.obstacles) {
    obstacle.x -= pace * delta;
    const hits = flying ? hitsLantern?.(state, obstacle)
      : obstacle.x < ACTOR_X + 8 && obstacle.x + obstacle.width > ACTOR_X - 8 &&
        state.y - 2 > RUNNER_FLOOR - obstacle.height;
    if (hits) state.lost = true;
    const right = obstacle.x + obstacle.width;
    const cleared = flying ? Math.round(right) <= FLYER_LEFT : right < ACTOR_X - 8;
    if (!state.lost && !obstacle.passed && cleared) {
      obstacle.passed = true;
      state.score++;
    }
  }
  state.obstacles = state.obstacles.filter(obstacle => obstacle.x + obstacle.width > -10);
}
