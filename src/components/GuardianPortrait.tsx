import type { TutorSpiritId } from '../data/tutorSpirits';
import './GuardianPortrait.css';

export default function GuardianPortrait({ spirit }: { spirit: TutorSpiritId }) {
  return <span className={`guardian-portrait guardian-portrait--${spirit}`} aria-hidden="true"/>;
}
