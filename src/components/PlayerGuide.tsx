import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from './Button';
import { useLocale } from '../i18n/LocaleContext';
import { useGameTranslation } from '../i18n/useGameTranslation';
import { COMMON_COPY } from '../i18n/copy';
import { PLAYER_GUIDE } from '../data/playerGuide';
import { STUDY_COPY } from '../data/studyContent';
import { STUDY_DESK_COPY } from '../data/studyDesk/copy';
import { GUARDIAN_COPY } from '../data/guardianCopy';
import { CAMPUS_EXPLORE_COPY } from '../data/campusExploreCopy';
import { LIMITS_LAB_COPY } from '../data/limitsLab';
import { FINAL_EXAM_COPY } from '../data/finalExamCopy';
import { VIDEO_UI } from '../data/videoLibrary';
import { LOCAL_DUEL_COPY } from '../data/localDuelCopy';
import { leagueCopy } from '../data/derivativeLeague';
import { useSaveContext } from '../hooks/SaveContext';
import { isPromUnlocked } from '../data/promProgress';
import { PROM_NIGHT_COPY } from '../data/promNight';
import { FINAL_EPILOGUE_COPY } from '../data/finalEpilogueCopy';
import './PlayerGuide.css';

const welcomeKey = 'apjourney_welcome_seen';
export const hasSeenWelcome = () => localStorage.getItem(welcomeKey) === '1';
export const dismissWelcome = () => localStorage.setItem(welcomeKey, '1');

export default function PlayerGuide({ welcome = false, close }: { welcome?: boolean; close: () => void }) {
  const { locale, t } = useLocale();
  const { save } = useSaveContext();
  const copy = PLAYER_GUIDE[locale];
  const common = COMMON_COPY[locale];
  const study = STUDY_COPY[locale];
  const desk = STUDY_DESK_COPY[locale];
  const campus = CAMPUS_EXPLORE_COPY[locale];
  const translate = useGameTranslation();
  const navigate = useNavigate();
  const [topic, setTopic] = useState('story');
  const cards = [
    { id: 'story', title: t.homeNavStory, rows: [
      [[t.menuNewGame, t.createNameLabel, t.createGenderLabel, t.createAppearanceLabel, t.createStartButton], copy.setup],
      [['‹', '›', t.storyAdvanceAriaLabel], copy.dialogue],
      [[t.menuContinue, t.navHome, t.homeNavStory], copy.saving],
    ] },
    { id: 'practice', title: study.hubTitle, rows: [
      [[study.hubTitle, study.roadmap, common.practice, translate('Submit and lock'), common.next], copy.answer],
      [[t.homeNavReview, study.challengeTitle, LIMITS_LAB_COPY[locale].title, translate('Second Attempt'), translate('How Much Water Is in the Tank?')], copy.review],
      [[translate('10-question Mixed Checkpoint'), translate('Start checkpoint')], translate('Answers are locked. Feedback appears after Finish.')],
      [[LOCAL_DUEL_COPY[locale].title, LOCAL_DUEL_COPY[locale].start], LOCAL_DUEL_COPY[locale].intro],
      [[translate('Open League rooms')], translate('Create a private room for a five-round Duel or three-round cooperative Graph ↔ Equation Relay. Requires the optional room server.')],
    ] },
    { id: 'school', title: t.homeNavSchools, rows: [
      [[t.homeNavStory, t.homeNavSchools, FINAL_EXAM_COPY[locale].title], copy.progress],
      [[leagueCopy(locale).title, ...(isPromUnlocked(save) ? [PROM_NIGHT_COPY[locale].title] : []), FINAL_EPILOGUE_COPY[locale].reopenResults], ''],
      [[campus.explore, t.homeNavWardrobe, t.homeNavBackpack], copy.campus],
      [[campus.courtyard, campus.cafeteria, campus.library, campus['sports-field'], campus['club-workshop'], campus['arts-room'], campus.garden, campus['residence-common-room'], campus.break, campus.back], ''],
      [[study.hubTitle, desk.desk, desk.exam, desk.room, GUARDIAN_COPY[locale].title], GUARDIAN_COPY[locale].intro],
      [[VIDEO_UI[locale].library, VIDEO_UI[locale].watch, VIDEO_UI[locale].openSource], VIDEO_UI[locale].libraryIntro],
    ] },
    { id: 'settings', title: t.menuSettings, rows: [
      [[t.settingsLanguage, t.settingsAudioSection, t.settingsMasterVolume, t.settingsExportLabel, t.settingsImportLabel, t.menuResetSave], copy.settings],
    ] },
  ];
  const card = cards.find(item => item.id === topic) ?? cards[0];
  function play(path: string) {
    dismissWelcome();
    navigate(path, { replace: !welcome });
  }
  return <div className="screen screen--menu">
    <main className="menu__panel player-guide" dir={locale === 'ar' ? 'rtl' : undefined}>
      <header className="player-guide__header">
        <h1>{welcome ? copy.welcome : copy.title}</h1>
      </header>
      {welcome ? <p>{copy.intro}</p> : <>
        <nav className="player-guide__buttons" aria-label={copy.title}>
          {cards.map(item => <Button key={item.id} variant={topic === item.id ? 'primary' : 'secondary'}
            aria-pressed={topic === item.id} onClick={() => setTopic(item.id)}>{item.title}</Button>)}
        </nav>
        <section aria-live="polite" className="player-guide__card">
          <h2>{card.title}</h2>
          {card.rows.map(([labels, description], index) => <div key={index}>
            <p className="player-guide__labels">{(labels as string[]).map(label => <kbd key={label}>{label}</kbd>)}</p>
            {description && <p>{description}</p>}
          </div>)}
          {cards.indexOf(card) < cards.length - 1 && <Button variant="secondary"
            onClick={() => setTopic(cards[cards.indexOf(card) + 1].id)}>{common.next}</Button>}
        </section>
      </>}
      <div className="player-guide__buttons">
        <Button onClick={() => play('/create')}>{copy.story}</Button>
        <Button variant="secondary" onClick={() => play('/study')}>{study.hubTitle}</Button>
        {welcome && <Button variant="secondary" onClick={() => navigate('/how-to-play')}>{copy.title}</Button>}
        <Button variant="ghost" onClick={close}>{welcome ? copy.dismiss : common.back}</Button>
      </div>
    </main>
  </div>;
}
