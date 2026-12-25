import { useEffect, useRef, useState, type FormEvent } from 'react';
import type { TutorSpiritData } from '../data/tutorSpirits';
import { GUARDIAN_CHAT_COPY, GUARDIAN_COPY, GUARDIAN_HINTS, type GuardianUnit } from '../data/guardianCopy';
import { GUARDIAN_DISCLOSURE } from '../data/guardianDisclosure';
import { useLocale } from '../i18n/LocaleContext';
import {
  askLocalTutor, canUseLocalTutor, checkLocalTutor, TUTOR_MESSAGE_LIMIT, TUTOR_MODEL,
  type TutorAvailability, type TutorMessage,
} from '../services/TutorService';
import Button from './Button';
import GuardianResponse from './GuardianResponse';

export default function GuardianChat({ spirit, unit }: { spirit: TutorSpiritData; unit: GuardianUnit }) {
  const { locale, t } = useLocale();
  const copy = GUARDIAN_COPY[locale];
  const chat = GUARDIAN_CHAT_COPY[locale];
  const disclosure = GUARDIAN_DISCLOSURE[locale];
  const [messages, setMessages] = useState<TutorMessage[]>([]);
  const [question, setQuestion] = useState('');
  const [busy, setBusy] = useState(false);
  const [useModel, setUseModel] = useState(false);
  const [availability, setAvailability] = useState<TutorAvailability>('unavailable');
  const [error, setError] = useState('');
  const localSupported = canUseLocalTutor(window.location.hostname);
  const active = useRef<AbortController | null>(null);
  const probe = useRef<AbortController | null>(null);
  useEffect(() => () => {
    const controller = active.current;
    active.current = null;
    controller?.abort();
    probe.current?.abort();
    probe.current = null;
  }, []);

  async function refreshAvailability() {
    if (!localSupported) return;
    probe.current?.abort();
    const controller = new AbortController();
    probe.current = controller;
    setAvailability('checking');
    const timeout = window.setTimeout(() => controller.abort(), 5000);
    const result = await checkLocalTutor(controller.signal);
    window.clearTimeout(timeout);
    if (probe.current === controller) {
      probe.current = null;
      setAvailability(result);
      setUseModel(result === 'ready');
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = question.trim();
    if (!content || active.current || !useModel || availability !== 'ready') return;

    const controller = new AbortController();
    active.current = controller;
    let timedOut = false;
    const timeout = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 90000);
    const next: TutorMessage[] = [...messages, { role: 'user', content }];
    setBusy(true);
    setError('');

    try {
      const answer = await askLocalTutor({ spirit, unit, locale, messages: next.slice(-8), signal: controller.signal });
      if (active.current === controller) {
        setMessages([...next.slice(-15), { role: 'assistant', content: answer }]);
        setQuestion('');
      }
    } catch (caught) {
      if (active.current === controller) {
        if ((caught as Error).name === 'AbortError') setError(timedOut ? disclosure.timeout : chat.cancelled);
        else {
          setError(copy.failed);
          setAvailability('unavailable');
          setUseModel(false);
        }
      }
    } finally {
      window.clearTimeout(timeout);
      if (active.current === controller) {
        active.current = null;
        setBusy(false);
      }
    }
  }

  function cancel() {
    active.current?.abort();
  }

  function clear() {
    active.current?.abort();
    active.current = null;
    setBusy(false);
    setMessages([]);
    setQuestion('');
    setError('');
  }

  return <details className="guardian-chat">
    <summary>{chat.open}</summary>
    <section className="guardian-chat__offline">
      <strong>{disclosure.prepared}</strong>
      <p>{disclosure.preparedNote}</p>
      <p>{GUARDIAN_HINTS[locale][unit]}</p>
    </section>
    {localSupported && <details className="guardian-chat__settings">
      <summary>{chat.settings}</summary>
      <p>{copy.aiIntro}</p>
      <p>{copy.setup} <code dir="ltr">ollama pull {TUTOR_MODEL}</code></p>
      <p role="status">{AVAILABILITY_COPY[availability](chat)}</p>
      <Button type="button" variant="secondary" disabled={busy || availability === 'checking'} onClick={refreshAvailability}>
        {availability === 'checking' ? chat.checking : availability === 'unavailable' ? chat.check : chat.retry}
      </Button>
      <label><input type="checkbox" checked={useModel} disabled={busy || availability !== 'ready'} onChange={event => setUseModel(event.currentTarget.checked)}/> {chat.enable}</label>
    </details>}
    {!localSupported && <p>{disclosure.localOnly}</p>}
    <div className="guardian-chat__thread" role="log" aria-label={copy.ai} tabIndex={0}>
      {messages.map((message, index) => <div className={`guardian-chat__message guardian-chat__message--${message.role}`} key={index} dir="auto">
        <strong>{message.role === 'assistant' ? `${t[`tutorName_${spirit.id}`]} · ${disclosure.generated}` : chat.you}</strong>
        <GuardianResponse content={message.content}/>
      </div>)}
    </div>
    <form className="guardian-chat__form" onSubmit={submit}>
      <label>{copy.question}
        <textarea value={question} onChange={event => setQuestion(event.currentTarget.value)}
          maxLength={TUTOR_MESSAGE_LIMIT} rows={3} readOnly={busy} dir="auto"/>
      </label>
      {busy && <p role="status">{copy.thinking}</p>}
      {error && <p className="guardian-chat__error" role="alert">{error}</p>}
      <div className="study-tool-actions">
        <Button type="submit" disabled={busy || !useModel || availability !== 'ready' || !question.trim()}>{copy.send}</Button>
        {busy && <Button type="button" variant="secondary" onClick={cancel}>{chat.cancel}</Button>}
        {(messages.length > 0 || busy) && <Button type="button" variant="secondary" onClick={clear}>{copy.reset}</Button>}
      </div>
    </form>
  </details>;
}

const AVAILABILITY_COPY: Record<TutorAvailability, (copy: typeof GUARDIAN_CHAT_COPY.en) => string> = {
  checking: copy => copy.checking,
  ready: copy => copy.ready,
  'model-missing': copy => copy.missing,
  unavailable: copy => copy.unavailable,
};
