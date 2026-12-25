import { useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { campusLifeCopy } from '../data/campusLifeCopy';
import Button from './Button';

export const LIFE_ACTIVITY_ROOMS = ['drama-room'] as const;
type Mode = 'lead' | 'support';

export default function CampusLifeActivity() {
  const { locale } = useLocale();
  const copy = campusLifeCopy(locale);
  const [mode, setMode] = useState<Mode | null>(null);
  const [feedback, setFeedback] = useState<'calmDone' | 'boldDone' | null>(null);

  function begin(next: Mode) {
    setMode(next);
    setFeedback(null);
  }

  return <div className="campus-life-activity">
    <div className="campus-explore__actions">
      <Button onClick={() => begin('lead')}>{copy.lead}</Button>
      <Button onClick={() => begin('support')}>{copy.support}</Button>
    </div>
    {mode && <>
      <p>{copy[mode]}</p><p>{copy.cue}</p>
      <div className="campus-explore__actions">
        <Button onClick={() => setFeedback('calmDone')}>{copy.calm}</Button>
        <Button onClick={() => setFeedback('boldDone')}>{copy.bold}</Button>
      </div>
    </>}
    {feedback && <p className="campus-explore__result" role="status">{copy[feedback]}</p>}
  </div>;
}
