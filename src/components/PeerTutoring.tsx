import { useState } from 'react';
import { useAudio } from '../audio/AudioContext';
import { TUTOR_PAY, TUTOR_SHIFTS, payTutoring, tutorPaid, type TutorShiftId } from '../data/campusShop/catalog';
import { coinLabel, SHOP_COPY } from '../data/campusShop/copy';
import { TUTOR_COPY } from '../data/campusShop/tutorCopy';
import { useSaveContext } from '../hooks/SaveContext';
import { fill } from '../i18n/copy';
import { useLocale } from '../i18n/LocaleContext';
import Button from './Button';

const exercises = {
  limits: [
    { prompt: 'limitQ', options: ['pointValue', 'nearby', 'noValue'], answer: 'nearby', help: 'limitHint' },
    { prompt: 'limitFollow', options: ['undefined', 'zero', 'four'], answer: 'four', help: 'limitHint', math: 'f(x) = (x² − 4)/(x − 2),  x → 2', result: 'limitResult' },
  ],
  derivatives: [
    { prompt: 'slopeQ', options: ['height', 'sameSign', 'slope'], answer: 'slope', help: 'slopeHint' },
    { prompt: 'slopeFollow', options: ['belowRising', 'aboveFalling', 'belowFalling'], answer: 'belowRising', help: 'slopeHint', math: 'f(a) = −2,  f′(a) = 3', result: 'slopeResult' },
  ],
} as const;

const workedExamples = {
  limits: '(x² − 1)/(x − 1) = x + 1  (x ≠ 1)  →  x + 1 → 2  (x → 1)',
  derivatives: 'g(x) = 2x − 3  →  g(0) = −3 < 0,  g′(0) = 2 > 0',
};

export default function PeerTutoring({ back, peerName }: { back: () => void; peerName: string }) {
  const { locale } = useLocale();
  const { save } = useSaveContext();
  const copy = TUTOR_COPY[locale];
  const [shift, setShift] = useState<TutorShiftId>();
  const pay = coinLabel(locale, TUTOR_PAY);
  return <div className="peer-tutoring">
    <p>{copy.guide}</p>
    {TUTOR_SHIFTS.some(id => !tutorPaid(save, id)) && <p>{fill(copy.eligible, { pay })}</p>}
    <nav className="shop-departments" aria-label={SHOP_COPY[locale].tutoring}>
      {TUTOR_SHIFTS.map(id => <Button key={id} variant="secondary" data-tutor-shift={id} aria-pressed={shift === id}
        onClick={() => setShift(id)}>{copy[id]}{tutorPaid(save, id) && ' ✓'}</Button>)}
    </nav>
    {shift && <Shift key={shift} id={shift} peerName={peerName}/>}
    <div><Button variant="secondary" onClick={back}>{copy.back}</Button></div>
  </div>;
}

function Shift({ id, peerName }: { id: TutorShiftId; peerName: string }) {
  const { locale } = useLocale();
  const { save, updateSave } = useSaveContext();
  const { playSfx } = useAudio();
  const copy = TUTOR_COPY[locale];
  const [step, setStep] = useState(0);
  const [feedback, setFeedback] = useState<'hint' | 'right'>();
  const [finished, setFinished] = useState(false);
  const [earned, setEarned] = useState(false);
  const exercise = exercises[id][step];
  const pay = coinLabel(locale, TUTOR_PAY);
  const alreadyPaid = tutorPaid(save, id);
  const concept = id === 'limits' ? copy.nearby : copy.slope;

  return <article className="peer-tutoring__exercise">
    <h2>{copy[id]}</h2>
    {finished ? <>
      {earned && alreadyPaid ? <p className="tutoring-coin-award" role="status" aria-label={fill(copy.paid, { pay })}><bdi>+{pay}</bdi></p>
        : <p role="status">{copy.practice}</p>}
      <Button variant="secondary" onClick={() => { setStep(0); setFeedback(undefined); setFinished(false); setEarned(false); }}>{copy.again}</Button>
    </> : <>
      <div className="tutoring-math"><p>{concept}</p><p><bdi dir="ltr">{workedExamples[id]}</bdi></p></div>
      <p>{copy.progress} <bdi dir="ltr">{step + 1}/2</bdi></p>
      <blockquote className="peer-tutoring__question"><strong><bdi>{peerName}</bdi></strong><p>{copy[exercise.prompt]}</p></blockquote>
      {'math' in exercise && <p className="tutoring-math"><bdi dir="ltr">{exercise.math}</bdi></p>}
      <div className="peer-tutoring__choices">
        {exercise.options.map(option => <Button key={option} variant="secondary" data-tutor-answer={option}
          disabled={feedback === 'right'} onClick={() => {
            if (option !== exercise.answer) { setFeedback('hint'); return; }
            if (step === 0) { setStep(1); setFeedback(undefined); }
            else setFeedback('right');
          }}>{copy[option]}</Button>)}
      </div>
      {feedback === 'hint' && <p role="status">{copy[exercise.help]}</p>}
      {feedback === 'right' && 'result' in exercise && <>
        <p role="status">{copy[exercise.result]}</p>
        <Button data-tutor-complete audioCue={false} onClick={() => {
          if (!alreadyPaid) {
            updateSave(current => payTutoring(current, id));
            setEarned(true);
            playSfx('pixel-coin');
          }
          setFinished(true);
        }}>{copy.finish}</Button>
      </>}
    </>}
  </article>;
}
