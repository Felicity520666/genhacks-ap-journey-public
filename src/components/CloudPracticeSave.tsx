import { useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { COUNT_COPY, fill } from '../i18n/copy';
import { CLOUD_SAVE_COPY } from '../data/cloudSaveCopy';
import Button from './Button';
import { loadPractice, savePractice, type PracticeStore } from '../data/apPractice/storage';
import { authenticateCloud, cloudSaveConfigured, loadCloudPractice, saveCloudPractice, type CloudSession } from '../services/momenPracticeCloud';

function validPractice(value: unknown): value is PracticeStore {
  const x = value as Partial<PracticeStore> | null;
  return Boolean(x && x.version === 1 && typeof x.bankVersion === 'string' && Array.isArray(x.history) && ('active' in x));
}

type Message = {
  ok: boolean;
  key: keyof typeof CLOUD_SAVE_COPY.en;
  progress?: PracticeStore;
};

export default function CloudPracticeSave() {
  const { locale } = useLocale();
  const copy = CLOUD_SAVE_COPY[locale];
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [register, setRegister] = useState(false);
  const [session, setSession] = useState<CloudSession | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<Message | null>(null);
  const summary = (value: PracticeStore) => fill(COUNT_COPY[locale].completedAndActive, {
    count: value.history.length, active: Number(Boolean(value.active)),
  });

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setMessage(null);
    try {
      await action();
    } catch {
      setMessage({ ok: false, key: 'failed' });
    } finally {
      setBusy(false);
    }
  }

  function signIn() {
    void run(async () => {
      setSession(await authenticateCloud(username.trim(), password, register));
      setPassword('');
      setMessage({ ok: true, key: register ? 'accountCreated' : 'signedIn' });
    });
  }

  function save() {
    if (!session) return;
    void run(async () => {
      const progress = loadPractice();
      await saveCloudPractice(session, progress);
      setMessage({ ok: true, key: 'saved', progress });
    });
  }

  function load() {
    if (!session) return;
    void run(async () => {
      const remote = await loadCloudPractice(session);
      if (!remote) { setMessage({ ok: false, key: 'missing' }); return; }
      if (!validPractice(remote.progress)) { setMessage({ ok: false, key: 'incompatible' }); return; }
      const local = loadPractice();
      const different = JSON.stringify(local) !== JSON.stringify(remote.progress);
      if (different && !window.confirm(fill(copy.confirmLoad, { local: summary(local), remote: summary(remote.progress) }))) {
        setMessage({ ok: true, key: 'cancelled' });
        return;
      }
      savePractice(remote.progress);
      setMessage({ ok: true, key: 'loaded', progress: remote.progress });
    });
  }

  if (!cloudSaveConfigured) return <p className="settings__msg settings__msg--err">{copy.unavailable}</p>;
  return <div className="cloud-save">
    <p className="cloud-save__note">{copy.intro}</p>
    {!session ? <>
      <label><span>{copy.username}</span><input value={username} onChange={e => setUsername(e.target.value)} autoComplete="username" disabled={busy}/></label>
      <label><span>{copy.password}</span><input type="password" value={password} onChange={e => setPassword(e.target.value)} autoComplete={register ? 'new-password' : 'current-password'} disabled={busy}/></label>
      <label className="settings__audio-toggle"><input type="checkbox" checked={register} onChange={e => setRegister(e.target.checked)} disabled={busy}/><span>{copy.newAccount}</span></label>
      <Button variant="secondary" disabled={busy || !username.trim() || !password} onClick={signIn}>{busy ? copy.connecting : register ? copy.register : copy.signIn}</Button>
    </> : <>
      <p role="status">{copy.session}</p>
      <div className="cloud-save__actions">
        <Button disabled={busy} onClick={save}>{copy.save}</Button>
        <Button variant="secondary" disabled={busy} onClick={load}>{copy.load}</Button>
        <Button variant="secondary" disabled={busy} onClick={() => { setSession(null); setMessage(null); }}>{copy.signOut}</Button>
      </div>
    </>}
    {message && <p className={`settings__msg settings__msg--${message.ok ? 'ok' : 'err'}`} role="status">
      {fill(copy[message.key], { summary: message.progress ? summary(message.progress) : '' })}
    </p>}
  </div>;
}
