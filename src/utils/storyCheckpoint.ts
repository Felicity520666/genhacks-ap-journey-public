import type { SaveGame } from '../types/save';

export function storyCheckpoint(save: SaveGame) {
  if (save.prom.completed) return '/final-exam';
  if (save.prom.attended) return '/prom-night';
  if (save.showcase.completed) return '/showcase-day';
  if (save.derivativeLeague.completed) return '/showcase';
  if (save.firstTerm.completed) return '/derivative-league';
  if (save.orientation.completed) return '/first-week';
  if (save.entranceSeason.chapterCompleted || save.schoolId) return '/orientation';
  if (save.entranceSeason.started || save.character?.ageStage === 'teen') return '/entrance';
  return '/story';
}
