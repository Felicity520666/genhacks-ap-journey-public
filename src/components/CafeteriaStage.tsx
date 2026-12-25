import type { SchoolId } from '../types/save';
import { campusMinaIdle } from './CourtyardStage';
import { GroundedFigure, GroundedStage, type Anchor } from './GroundedStage';

const floor: Record<SchoolId, readonly [left: Anchor, right: Anchor]> = {
  qinghe: [[.345, .91, .49], [.485, .91, .49]],
  maplewood: [[.405, .92, .50], [.545, .92, .50]],
  dawnbridge: [[.405, .92, .49], [.545, .92, .49]],
  asterwave: [[.315, .88, .48], [.445, .88, .48]],
  meridian: [[.395, .92, .49], [.535, .92, .49]],
};

export default function CafeteriaStage({ school, player, facesRight, child, mina, uniformMina }: {
  school: SchoolId;
  player: string;
  facesRight: boolean;
  child: boolean;
  mina: boolean;
  uniformMina?: string;
}) {
  const [left, right] = floor[school];
  const anchor = left;
  const playerAnchor: Anchor = child ? [anchor[0], anchor[1], anchor[2] * .77] : anchor;
  return <GroundedStage className="cafeteria-art">
    <GroundedFigure src={player} at={playerAnchor} role="player" mirror={!facesRight}/>
    {mina && <GroundedFigure src={uniformMina ?? campusMinaIdle(false)} at={right} role="mina" mirror={Boolean(uniformMina)}/>}
  </GroundedStage>;
}
