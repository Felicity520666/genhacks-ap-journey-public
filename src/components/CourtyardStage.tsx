import { useEffect, useState } from 'react';
import { campusTourBackground } from '../data/campusTour';
import type { AppearanceId, SchoolId } from '../types/save';

import { GroundedFigure, GroundedStage, type Anchor } from './GroundedStage';
const filenames: Record<AppearanceId, string> = {
  childF01: 'f01', childF02: 'f02', childM01: 'm01', childM02: 'm02',
};
const asset = (name: string) => `/assets/characters/courtyard/${name}.webp`;
export const courtyardCasual = (appearance: AppearanceId) => asset(`${filenames[appearance]}-teen-casual-courtyard`);
export const campusMinaIdle = (facesRight: boolean) => asset(facesRight ? 'mina-teen-casual-relaxed-right' : 'mina-teen-casual-relaxed-left');
export const casualFacesRight = (appearance: AppearanceId) => appearance === 'childF01' || appearance === 'childM01';

type Extra = readonly [name: string, ...Anchor];
const placements: Record<SchoolId, { left: Anchor; right: Anchor; extras: Extra[] }> = {
  qinghe: { left: [.36, .88, .37], right: [.50, .89, .37], extras: [['students-chatting', .22, .64, .125]] },
  maplewood: { left: [.45, .89, .37], right: [.59, .90, .37], extras: [['student-with-backpack', .65, .59, .12], ['students-laughing', .51, .65, .13]] },
  dawnbridge: { left: [.45, .88, .36], right: [.57, .89, .36], extras: [['student-with-backpack', .53, .61, .115], ['students-chatting', .59, .55, .10]] },
  asterwave: { left: [.35, .89, .37], right: [.49, .90, .37], extras: [['students-chatting', .64, .58, .12], ['student-with-backpack', .57, .67, .13]] },
  meridian: { left: [.39, .88, .37], right: [.53, .89, .37], extras: [['students-laughing', .68, .63, .12]] },
};

export default function CourtyardStage({ school, player, facesRight = false, mina, uniformMina, child }: {
  school: SchoolId; player?: string; facesRight?: boolean; mina?: boolean; uniformMina?: string; child?: boolean;
}) {
  const plan = placements[school];
  // Same-facing uniform poses remain native until a matching left-facing Mina exists.
  const playerLeft = facesRight;
  const position = playerLeft ? plan.left : plan.right;
  const [wave, setWave] = useState(false);
  useEffect(() => {
    if (!mina || playerLeft || uniformMina) { setWave(false); return; }
    setWave(true);
    const timer = setTimeout(() => setWave(false), 1150);
    return () => clearTimeout(timer);
  }, [mina, playerLeft, uniformMina]);
  const minaSrc = uniformMina ?? (wave && !playerLeft ? asset('mina-teen-casual-greeting-right') : campusMinaIdle(!playerLeft));

  return <GroundedStage className="courtyard-art" background={campusTourBackground(school, 0)}>
    {plan.extras.map(([name,x,y,size]) => <GroundedFigure key={name} src={asset(name)} at={[x,y,size]} role="extra"/>)}
    {player && <GroundedFigure src={player} at={child ? [position[0], position[1], position[2] * .77] : position} role="player"/>}
    {mina && <GroundedFigure src={minaSrc} at={playerLeft ? plan.right : plan.left} role="mina"/>}
  </GroundedStage>;
}
