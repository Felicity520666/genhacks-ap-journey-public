import { type ReactNode } from 'react';

interface PlaceholderPanelProps {
  icon?: string;
  title: string;
  description?: string;
  children?: ReactNode;
}

/** Honest "not yet built" placeholder shown for any unfinished feature. */
export default function PlaceholderPanel({ icon, title, description, children }: PlaceholderPanelProps) {
  return (
    <div className="placeholder-panel" role="note" aria-label={title}>
      {icon && <div className="placeholder-panel__icon" aria-hidden="true">{icon}</div>}
      <h2 className="placeholder-panel__title">{title}</h2>
      {description && <p className="placeholder-panel__desc">{description}</p>}
      {children}
    </div>
  );
}
