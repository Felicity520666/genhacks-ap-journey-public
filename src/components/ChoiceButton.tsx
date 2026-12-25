// ─── ChoiceButton ─────────────────────────────────────────────────────────────
// Renders the choice button using CSS border-image nine-slice treatment.
// The decorative corners (defined by a 56px inset on each side) are preserved
// at their natural size while the center expands with the label content.
// No inline background-image; the WebP path is set via --choice-btn-src in CSS.
//
// variant='choice' (default) — story dialogue choices (~300–420 px)
// variant='end'              — compact end-of-scene Return Home (~220–300 px)

import { useAudio } from '../audio/AudioContext';

interface ChoiceButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  variant?: 'choice' | 'end';
}

export default function ChoiceButton({
  label,
  onClick,
  disabled = false,
  variant = 'choice',
}: ChoiceButtonProps) {
  const { playSfx } = useAudio();
  return (
    <button
      className={`choice-btn choice-btn--${variant}`}
      onClick={() => { playSfx(variant === 'choice' ? 'choice-select' : 'ui-activate'); onClick(); }}
      disabled={disabled}
      aria-label={label}
    >
      <span className="choice-btn__label">{label}</span>
    </button>
  );
}
