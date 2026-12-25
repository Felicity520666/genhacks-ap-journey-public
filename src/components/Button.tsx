import { type ButtonHTMLAttributes } from 'react';
import { useAudio } from '../audio/AudioContext';
import type { SfxCue } from '../data/audioManifest';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  fullWidth?: boolean;
  audioCue?: SfxCue | false;
}

export default function Button({
  variant = 'primary',
  fullWidth = false,
  className = '',
  children,
  audioCue = 'ui-activate',
  onClick,
  ...rest
}: ButtonProps) {
  const { playSfx } = useAudio();
  return (
    <button
      className={`btn btn--${variant}${fullWidth ? ' btn--full' : ''} ${className}`.trim()}
      onClick={(event) => { if (audioCue) playSfx(audioCue); onClick?.(event); }}
      {...rest}
    >
      {children}
    </button>
  );
}
