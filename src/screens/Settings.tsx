import { useRef, useState } from 'react';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import { exportSave, importSaveFromFile } from '../utils/saveGame';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { useAudio } from '../audio/AudioContext';
import { CLOUD_SAVE_COPY } from '../data/cloudSaveCopy';
import CloudPracticeSave from '../components/CloudPracticeSave';

export default function Settings() {
  const { save, updateSave } = useSaveContext();
  const { t, locale } = useLocale();
  const { settings: audio, updateSettings: updateAudio } = useAudio();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [importMsg, setImportMsg] = useState<{ ok: boolean } | null>(null);

  function handleExport() {
    try {
      exportSave(save);
    } catch {
      alert(t.settingsExportLabel);
    }
  }

  function handleImportClick() {
    setImportMsg(null);
    fileInputRef.current?.click();
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const loaded = await importSaveFromFile(file);
      updateSave(loaded);
      setImportMsg({ ok: true });
    } catch {
      setImportMsg({
        ok: false,
      });
    }
    e.target.value = '';
  }

  return (
    <Layout showHomeNav showMenuNav title={t.settingsHeading}>
      <div className="screen screen--settings">
        <h1 className="settings__heading">{t.settingsHeading}</h1>

        {/* Audio preferences are persisted separately from story saves. */}
        <section className="settings__section" aria-labelledby="audio-section-label">
          <h2 id="audio-section-label" className="settings__section-title">{t.settingsAudioSection}</h2>
          <label className="settings__audio-range">
            <span>{t.settingsMasterVolume}</span>
            <input type="range" min="0" max="1" step="0.01" value={audio.masterVolume} onChange={(e) => updateAudio({ masterVolume: Number(e.target.value) })} aria-label={t.settingsMasterVolume} />
            <output>{Math.round(audio.masterVolume * 100)}%</output>
          </label>
          <label className="settings__audio-toggle">
            <input type="checkbox" checked={audio.musicEnabled} onChange={(e) => updateAudio({ musicEnabled: e.target.checked })} />
            <span>{t.settingsMusicEnabled}</span>
          </label>
          <label className="settings__audio-range">
            <span>{t.settingsMusicVolume}</span>
            <input type="range" min="0" max="1" step="0.01" value={audio.musicVolume} onChange={(e) => updateAudio({ musicVolume: Number(e.target.value) })} aria-label={t.settingsMusicVolume} />
            <output>{Math.round(audio.musicVolume * 100)}%</output>
          </label>
          <label className="settings__audio-toggle">
            <input type="checkbox" checked={audio.sfxEnabled} onChange={(e) => updateAudio({ sfxEnabled: e.target.checked })} />
            <span>{t.settingsSfxEnabled}</span>
          </label>
          <label className="settings__audio-range">
            <span>{t.settingsSfxVolume}</span>
            <input type="range" min="0" max="1" step="0.01" value={audio.sfxVolume} onChange={(e) => updateAudio({ sfxVolume: Number(e.target.value) })} aria-label={t.settingsSfxVolume} />
            <output>{Math.round(audio.sfxVolume * 100)}%</output>
          </label>
        </section>

        {/* Save management */}
        <section className="settings__section" aria-labelledby="save-section-label">
          <h2 id="save-section-label" className="settings__section-title">
            {t.settingsSaveSection}
          </h2>

          <div className="settings__row">
            <div className="settings__row-info">
              <strong>{t.settingsExportLabel}</strong>
              <p>{t.settingsExportDesc}</p>
            </div>
            <Button variant="secondary" onClick={handleExport}>{t.settingsExportBtn}</Button>
          </div>

          <div className="settings__row">
            <div className="settings__row-info">
              <strong>{t.settingsImportLabel}</strong>
              <p>{t.settingsImportDesc}</p>
            </div>
            <Button variant="secondary" onClick={handleImportClick}>{t.settingsImportBtn}</Button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".json,application/json"
              className="settings__file-input"
              onChange={handleFileChange}
              aria-label={t.settingsImportChoose}
            />
          </div>

          {importMsg && (
            <p
              className={`settings__msg${importMsg.ok ? ' settings__msg--ok' : ' settings__msg--err'}`}
              role="alert"
            >
              {importMsg.ok ? t.settingsImportSuccess : t.settingsImportLabel}
            </p>
          )}
        </section>

        <section className="settings__section" aria-labelledby="cloud-save-section-label">
          <h2 id="cloud-save-section-label" className="settings__section-title">{CLOUD_SAVE_COPY[locale].title}</h2>
          <CloudPracticeSave />
        </section>

        {/* About */}
        <section className="settings__section" aria-labelledby="about-section-label">
          <h2 id="about-section-label" className="settings__section-title">
            {t.settingsAboutSection}
          </h2>
          <dl className="settings__info-list">
            <dt>{t.settingsAboutBuild}</dt>
            <dd>{t.settingsAboutBuildVal}</dd>
            <dt>{t.settingsAboutAI}</dt>
            <dd>{t.settingsAboutAIVal}</dd>
            <dt>{t.settingsAboutAP}</dt>
            <dd>{t.settingsAboutAPVal}</dd>
            <dt>{t.settingsAboutSave}</dt>
            <dd>{t.settingsAboutSaveVal}</dd>
            <dt>{t.settingsAboutSchema}</dt>
            <dd>{save.schemaVersion}</dd>
          </dl>
        </section>
      </div>
    </Layout>
  );
}
