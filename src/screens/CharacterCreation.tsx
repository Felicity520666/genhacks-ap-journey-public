import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import type { Gender, AppearanceId, Character } from '../types/save';
import { CHARACTER_START_LOOK } from '../data/characterStartLook';
import { selectionSprites } from '../data/sprites';
import Button from '../components/Button';
import Layout from '../components/Layout';
import { useAudio } from '../audio/AudioContext';

// Label keys per appearance ID — no gender words, no names baked into images
type AppearanceLabelKey =
  | 'appearanceLabel_childF01'
  | 'appearanceLabel_childF02'
  | 'appearanceLabel_childM01'
  | 'appearanceLabel_childM02';

interface AppearancePresentation {
  id: AppearanceId;
  labelKey: AppearanceLabelKey;
}

// User-facing order and numbering are independent of stable save/sprite IDs.
const APPEARANCE_PRESENTATION: Record<Gender, readonly AppearancePresentation[]> = {
  girl: [
    { id: 'childF02', labelKey: 'appearanceLabel_childF01' },
    { id: 'childF01', labelKey: 'appearanceLabel_childF02' },
  ],
  boy: [
    { id: 'childM01', labelKey: 'appearanceLabel_childM01' },
    { id: 'childM02', labelKey: 'appearanceLabel_childM02' },
  ],
};

// When gender changes, reset appearanceId to the first option for that gender
const DEFAULT_APPEARANCE: Record<Gender, AppearanceId> = {
  girl: 'childF02',
  boy:  'childM01',
};

export default function CharacterCreation() {
  const navigate     = useNavigate();
  const { save, updateSave } = useSaveContext();
  const { locale, t } = useLocale();
  const { playSfx } = useAudio();

  const initialGender: Gender = save.character?.gender ?? 'girl';
  const savedAppearance = save.character?.appearanceId;
  const initialAppearance = savedAppearance && APPEARANCE_PRESENTATION[initialGender].some(({ id }) => id === savedAppearance)
    ? savedAppearance
    : DEFAULT_APPEARANCE[initialGender];

  const [displayName, setDisplayName] = useState(save.character?.displayName ?? '');
  const [gender, setGender]           = useState<Gender>(initialGender);
  const [appearanceId, setAppearanceId] = useState<AppearanceId>(initialAppearance);
  const [nameError, setNameError]     = useState<'' | 'createNameRequired' | 'createNameTooLong'>('');

  // When gender changes, snap appearanceId to the first valid option
  function handleGenderChange(g: Gender) {
    setGender(g);
    setAppearanceId(DEFAULT_APPEARANCE[g]);
  }

  function handleStart() {
    const trimmed = displayName.trim();
    if (!trimmed) { setNameError('createNameRequired'); return; }
    if (trimmed.length > 24) { setNameError('createNameTooLong'); return; }
    setNameError('');

    const character: Character = {
      displayName: trimmed,
      gender,
      appearanceId,
      ageStage: 'child',
    };

    updateSave({ character, currentStoryNode: 'childhood-home' });
    navigate('/story');
  }

  // Options filtered to the selected gender
  const options = APPEARANCE_PRESENTATION[gender];

  return (
    <Layout showMenuNav title={t.createPageTitle}>
      <div className="screen screen--create">
        <div className="create__inner">
        <header className="create__header">
          <div>
            <p className="create__eyebrow">{t.appTitle}</p>
            <h1 className="create__heading">{t.createTitle}</h1>
            <p className="create__sub">{t.createSubtitle}</p>
          </div>
        </header>

        <div className="create__workspace">
          <section className="create__identity" aria-label={t.createTitle}>
            <div className="create__section" aria-labelledby="name-label">
          <label id="name-label" className="create__label" htmlFor="display-name">
            {t.createNameLabel}
          </label>
          <input
            id="display-name"
            className={`create__input${nameError ? ' create__input--error' : ''}`}
            type="text"
            value={displayName}
            maxLength={24}
            placeholder={t.createNamePlaceholder}
            onChange={(e) => { setDisplayName(e.target.value); if (nameError) setNameError(''); }}
            aria-describedby={nameError ? 'name-error' : undefined}
            autoComplete="off"
          />
          {nameError && (
            <p id="name-error" className="create__error" role="alert">{t[nameError]}</p>
          )}
            </div>

            <div className="create__section" aria-labelledby="gender-label">
          <p id="gender-label" className="create__label">{t.createGenderLabel}</p>
          <div className="create__toggle" role="radiogroup" aria-labelledby="gender-label">
            {(['girl', 'boy'] as Gender[]).map((g) => (
              <button
                key={g}
                role="radio"
                aria-checked={gender === g}
                className={`create__toggle-btn${gender === g ? ' create__toggle-btn--active' : ''}`}
                onClick={() => handleGenderChange(g)}
              >
                {g === 'girl' ? t.createGenderGirl : t.createGenderBoy}
              </button>
            ))}
          </div>
            </div>
          </section>

          <section className="create__appearance-section" aria-labelledby="appearance-label">
          <p id="appearance-label" className="create__label">{t.createAppearanceLabel}</p>
          <p id="appearance-note" className="create__appearance-note">{CHARACTER_START_LOOK[locale]}</p>
          <div className="create__appearances" role="radiogroup" aria-labelledby="appearance-label" aria-describedby="appearance-note">
            {options.map(({ id: aid, labelKey }) => {
              const label      = t[labelKey];
              const previewSrc = selectionSprites[aid];
              const isSelected = appearanceId === aid;

              return (
                <button
                  key={aid}
                  role="radio"
                  aria-checked={isSelected}
                  className={`create__appearance-card${isSelected ? ' create__appearance-card--selected' : ''}`}
                  onClick={() => { playSfx('choice-select'); setAppearanceId(aid); }}
                  aria-label={label}
                >
                  {/* Preview image — object-fit:contain keeps full head + feet */}
                  <div className="create__appearance-preview">
                    <img
                      src={previewSrc}
                      alt={label}
                      className="create__appearance-img"
                      draggable={false}
                    />
                  </div>
                  {/* Selected checkmark rendered entirely in CSS/HTML */}
                  {isSelected && (
                    <span className="create__appearance-check" aria-hidden="true">✓</span>
                  )}
                  <span className="create__appearance-label">{label}</span>
                </button>
              );
            })}
          </div>
          </section>
        </div>

        <footer className="create__footer">
          <div className="create__notice" role="note">
          <span>{t.createAgeNotice}</span>
          <span>{t.createSchoolNotice}</span>
          </div>

          <Button fullWidth audioCue="choice-select" onClick={handleStart} className="create__start-btn">
            {t.createStartButton}
          </Button>
        </footer>
        </div>
      </div>
    </Layout>
  );
}
