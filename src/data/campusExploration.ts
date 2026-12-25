import type { SaveGame, SchoolId } from '../types/save';
import { ASSET_MANIFEST } from './assetManifest';
import { campusTourBackground } from './campusTour';
import { getSchoolById } from './schools';
import type { BookId } from './library/catalog';

export const CAMPUS_DESTINATIONS = [
  'courtyard', 'cafeteria', 'library', 'sports-field', 'club-workshop', 'arts-room', 'music-room', 'garden', 'residence-common-room',
  'ice-rink', 'athletics-wing', 'sports-gym', 'fitness-room', 'drama-room', 'clothing-shop', 'hair-salon',
] as const;
export type CampusDestination = typeof CAMPUS_DESTINATIONS[number];

export function campusSchool(save: SaveGame) {
  const id = save.entranceSeason.selectedSchool ?? save.schoolId;
  return save.character && id && getSchoolById(id) &&
    (save.orientation.phase !== 'transition' || save.firstTerm.started) ? id as SchoolId : null;
}

export function canVisitResidence(save: SaveGame) {
  return ['boarding', 'boarder', 'dorm', 'residence'].includes(save.residenceType ?? '');
}

export function explorationBackground(school: SchoolId, destination: CampusDestination) {
  const assets = ASSET_MANIFEST.backgroundScenes;
  switch (destination) {
    case 'courtyard': return campusTourBackground(school, 0);
    case 'music-room': return campusTourBackground(school, 0);
    case 'sports-field': return campusTourBackground(school, 2);
    case 'cafeteria': return `/assets/backgrounds/campus-explore/${school}/cafeteria.webp`;
    case 'library': return school === 'maplewood' ? '/assets/backgrounds/campus-explore/maplewood/library.webp' : assets['school-library-study']!;
    case 'club-workshop': return '/assets/backgrounds/campus-explore/shared/club-workshop.webp';
    case 'arts-room': return '/assets/backgrounds/campus-life/art-room.webp';
    case 'fitness-room': return '/assets/backgrounds/campus-life/fitness-stations.webp';
    case 'ice-rink': return `/assets/backgrounds/campus-life/ice-rink/${school}.webp`;
    case 'athletics-wing':
    case 'sports-gym':
    case 'drama-room':
    case 'clothing-shop':
    case 'hair-salon': return `/assets/backgrounds/campus-life/${destination}.webp`;
    case 'garden': return assets['school-rooftop-garden']!;
    case 'residence-common-room': return assets['boarding-residence-common-room']!;
  }
}

export function librarySceneBackground(school: SchoolId, view: 'main' | 'shelf' | BookId) {
  if (view === 'main') return explorationBackground(school, 'library');
  return view === 'shelf' ? '/assets/backgrounds/campus-life/library-research-room.webp'
    : '/assets/backgrounds/campus-life/library-study-desk.webp';
}

export const GYM_PRACTICE_BACKGROUND = '/assets/backgrounds/campus-life/sports-gym-practice.webp';

type CampusEvent = 'lunch' | 'garden-rest' | 'residence-rest' | 'mina-chat' | 'library-note';
const ENERGY_RECOVERY_TARGET = 5;

export function campusVisit(save: SaveGame, destination: CampusDestination): Partial<SaveGame> {
  const progress = save.campusExploration ?? { visited: [], rewarded: [] };
  if (progress.visited.includes(destination)) return {};
  return { campusExploration: { ...progress, visited: [...progress.visited, destination] } };
}

export function campusReward(save: SaveGame, event: CampusEvent): Partial<SaveGame> {
  const progress = save.campusExploration ?? { visited: [], rewarded: [] };
  if (progress.rewarded.includes(event)) return {};
  const patch: Partial<SaveGame> = {
    campusExploration: { ...progress, rewarded: [...progress.rewarded, event] },
  };
  if (event === 'mina-chat') {
    patch.relationships = { ...save.relationships, friendMina: save.relationships.friendMina + 1 };
  } else if (event === 'library-note') {
    if (!save.inventory.includes('study-notebook')) patch.inventory = [...save.inventory, 'study-notebook'];
  } else {
    patch.energy = Math.max(save.energy, Math.min(ENERGY_RECOVERY_TARGET, save.energy + 1));
  }
  return patch;
}
