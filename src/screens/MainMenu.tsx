import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import { hasSave } from '../utils/saveGame';
import Button from '../components/Button';
import PlayerGuide, { dismissWelcome, hasSeenWelcome } from '../components/PlayerGuide';
import { PLAYER_GUIDE } from '../data/playerGuide';
import { GAME_RULES } from '../data/gameRules';
import { STUDY_COPY } from '../data/studyContent';
import { UI_V0061_ASSETS } from '../data/sprites';

function MenuButtonContent({ label, icon }: { label: string; icon?: string }) {
  return <><span className="menu__icon-slot">{icon && <img className="menu__action-icon" src={icon} alt="" aria-hidden="true" />}</span><span className="menu__action-label">{label}</span><span className="menu__icon-slot" aria-hidden="true" /></>;
}

export default function MainMenu() {
  const navigate = useNavigate();
  const { resetGame } = useSaveContext();
  const { t, locale } = useLocale();
  const [confirmReset, setConfirmReset] = useState(false);
  const [welcome, setWelcome] = useState(() => !hasSave() && !hasSeenWelcome());

  const saveExists = hasSave();
  if (welcome && !saveExists) return <PlayerGuide welcome close={() => {
    dismissWelcome();
    setWelcome(false);
  }}/>;

  function handleResetConfirmed() {
    resetGame();
    setConfirmReset(false);
  }

  return (
    <div className="screen screen--menu">
      {/* Translucent content panel overlaid on artwork */}
      <div className="menu__panel">
        <div className="menu__title-lockup">
          <h1 className="menu__title">{t.appTitle}</h1>
          <img className="menu__title-ornament" src={UI_V0061_ASSETS.titleOrnament} alt="" aria-hidden="true" />
        </div>
        <p className="menu__tagline">{t.appTagline}</p>

        <nav className="menu__actions" aria-label={t.appTitle}>
          <Button className="menu__action" fullWidth onClick={() => navigate('/create')}>
            <MenuButtonContent label={t.menuNewGame} icon={UI_V0061_ASSETS.menuNewGame} />
          </Button>

          <Button
            className="menu__action" fullWidth
            variant="secondary"
            onClick={() => navigate('/home')}
            disabled={!saveExists}
            aria-disabled={!saveExists}
            title={saveExists ? undefined : t.menuContinueDisabled}
          >
            <MenuButtonContent label={t.menuContinue} icon={UI_V0061_ASSETS.menuContinue} />
          </Button>

          <Button className="menu__action" fullWidth variant="secondary" onClick={() => navigate('/settings')}>
            <MenuButtonContent label={t.menuSettings} icon={UI_V0061_ASSETS.menuSettings} />
          </Button>
          <Button className="menu__action" fullWidth variant="secondary" onClick={() => navigate('/study')}>
            <MenuButtonContent label={STUDY_COPY[locale].hubTitle} icon={UI_V0061_ASSETS.menuStudy} />
          </Button>
          <Button className="menu__action" fullWidth variant="secondary" onClick={() => navigate('/how-to-play')}>
            <MenuButtonContent label={PLAYER_GUIDE[locale].title} icon={UI_V0061_ASSETS.menuRules} />
          </Button>
          <Button className="menu__action" fullWidth variant="ghost" onClick={() => navigate('/rules')}>
            <MenuButtonContent label={GAME_RULES[locale].title} icon={UI_V0061_ASSETS.menuRules} />
          </Button>

          {!confirmReset ? (
            <Button
              className="menu__action" fullWidth
              variant="danger"
              onClick={() => setConfirmReset(true)}
              disabled={!saveExists}
              aria-disabled={!saveExists}
              title={saveExists ? undefined : t.menuResetDisabled}
            >
              <MenuButtonContent label={t.menuResetSave} />
            </Button>
          ) : (
            <div className="menu__confirm" role="alertdialog" aria-label={t.menuResetConfirmText}>
              <p className="menu__confirm-text">{t.menuResetConfirmText}</p>
              <div className="menu__confirm-btns">
                <Button variant="danger" onClick={handleResetConfirmed}>
                  {t.menuResetConfirmYes}
                </Button>
                <Button audioCue="cancel-back" variant="ghost" onClick={() => setConfirmReset(false)}>
                  {t.menuResetConfirmCancel}
                </Button>
              </div>
            </div>
          )}
        </nav>
      </div>

      <footer className="menu__footer">
        <span>{t.prototypeNote}</span>
      </footer>
    </div>
  );
}
