import { useGameTranslation } from '../i18n/useGameTranslation';
// ─── DialoguePanel ────────────────────────────────────────────────────────────
// Renders the dialogue_panel_v002.webp as a background image (preserving alpha),
// with the nameplate and text layered above it as accessible HTML.

import { type ReactNode } from 'react';
import { UI_ASSETS } from '../data/sprites';

interface DialoguePanelProps {
  speakerName: string;
  children: ReactNode;    // the dialogue line(s)
  actions?: ReactNode;    // advance button, end-nav, etc.
}

export default function DialoguePanel({ speakerName, children, actions }: DialoguePanelProps) {
  const translate = useGameTranslation();

  const { dialoguePanel } = UI_ASSETS;

  return (
    <div className="dp-wrap" role="region" aria-live="polite" aria-label={speakerName || undefined}>
      <div
        className="dp-panel"
        style={{
          backgroundImage: `url(${dialoguePanel.src})`,
        }}
      >
        {speakerName && <span className="dp-speaker" aria-label={translate("Speaker: {value1}", {value1: speakerName})}>
          {speakerName}
        </span>}
        <div className="dp-panel__content">
          <div className="dp-line">{children}</div>
          {actions && <div className="dp-actions">{actions}</div>}
        </div>
      </div>
    </div>
  );
}
