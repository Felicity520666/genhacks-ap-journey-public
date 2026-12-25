import { useState } from 'react';
import type { FirstTermProgress } from '../types/save';
import { useLocale } from '../i18n/LocaleContext';
import { ROOM_COPY } from '../data/room12';
import { FIRST_TERM_COPY } from '../data/firstTerm';
import { LIMITS_LAB_COPY } from '../data/limitsLab';
import Button from './Button';
import DialogueArrows from './DialogueArrows';
import DialoguePanel from './DialoguePanel';

type Worksheet = NonNullable<FirstTermProgress['minaWorksheet']>;
const nearby = [[1.9, 3.9], [1.99, 3.99], [2.01, 4.01], [2.1, 4.1]];

type RoomCopy = (typeof ROOM_COPY)[keyof typeof ROOM_COPY];

function NearbyValues({ room }: { room: RoomCopy }) {
  return <table className="challenge__data-table" dir="ltr">
    <caption>{room.values}</caption>
    <thead><tr><th scope="col">x</th><th scope="col">f(x)</th></tr></thead>
    <tbody>
      {[...nearby.slice(0, 2), [2], ...nearby.slice(2)].map(([x, y]) =>
        <tr key={x}><th scope="row">{x}</th><td>{y ?? room.undefined}</td></tr>)}
    </tbody>
  </table>;
}

function NearbyGraph({ room }: { room: RoomCopy }) {
  return <figure className="limits-graph-wrap">
    <svg className="limits-graph" viewBox="0 0 320 160" role="img" aria-label={room.graphCaption}>
      <path d="M26 134H302M36 144V12" stroke="#776c80" fill="none"/>
      <path d="M57 115L153 80M167 74L274 35" stroke="#71527e" strokeWidth="2"/>
      <path d="M36 77H160V134" stroke="#9e879f" strokeDasharray="4 4" fill="none"/>
      <circle cx="160" cy="77" r="7" fill="#fffaf4" stroke="#71527e" strokeWidth="2"/>
      {[[80, 106], [152, 80], [168, 74], [240, 48]].map(([x,y]) => <circle key={x} cx={x} cy={y} r="2" fill="#71527e"/>)}
      <g fill="#493950" fontSize="12"><text x="21" y="81">4</text><text x="156" y="150">2</text><text x="294" y="126">x</text><text x="43" y="16">f(x)</text><text x="166" y="103">(2, 4)</text></g>
    </svg>
    <figcaption>{room.graphCaption}</figcaption>
  </figure>;
}

export default function MinaWorksheet({ progress, saveWorksheet }: {
  progress: FirstTermProgress;
  saveWorksheet: (worksheet: Worksheet) => void;
}) {
  const { t, locale } = useLocale();
  const room = ROOM_COPY[locale];
  const worksheet = progress.minaWorksheet;
  const [history, setHistory] = useState<(Worksheet | undefined)[]>([]);
  const [answer, setAnswer] = useState<'limit' | 'undefined' | null>(null);
  const [rewind, setRewind] = useState(0);
  const displayed = rewind ? history[history.length - rewind] : worksheet;
  const step = displayed?.step;
  function advance(next: Worksheet) {
    setAnswer(null);
    setHistory(beats => [...beats, worksheet]);
    saveWorksheet(next);
  }
  const line = step === 'question' ? room.question
    : step === 'hint' ? (displayed?.method === 'graph' ? room.graphHint : room.hint)
    : step === 'solved' ? room.solved
    : step === 'complete' ? (displayed?.nextPractice === 'holes' ? room.holes : room.sides)
    : [room.intro, progress.studyRoomRoute === 'map' ? room.mapArrival
      : progress.studyRoomRoute === 'desk' ? room.deskArrival : ''].filter(Boolean).join(' ');

  return <section className="mina-worksheet">
    <h1>{room.worksheet}</h1>
    <DialoguePanel speakerName={t.storySpeaker_friendMina} actions={<DialogueArrows
      back={history.length > rewind ? () => setRewind(rewind + 1) : undefined}
      next={rewind ? () => setRewind(rewind - 1) : undefined}
    />}><p>{line}</p></DialoguePanel>
    <p><bdi dir="ltr">f(x) = (x² − 4)/(x − 2).</bdi> {room.for} <bdi dir="ltr">x ≠ 2, f(x) = x + 2.</bdi></p>
    {(step === 'question' || step === 'hint') && (displayed?.method === 'table' ? <NearbyValues room={room}/> : <NearbyGraph room={room}/>)}
    {!rewind && <div className="first-week-choices">
      {!worksheet && <>
        <Button onClick={() => advance({ method: 'table', step: 'question' })}>{room.table}</Button>
        <Button onClick={() => advance({ method: 'graph', step: 'question' })}>{room.graph}</Button>
      </>}
      {worksheet?.step === 'question' && <>
        <Button aria-pressed={answer === 'limit'} onClick={() => setAnswer('limit')}>4</Button>
        <Button aria-pressed={answer === 'undefined'} onClick={() => setAnswer('undefined')}>{room.undefined}</Button>
        <Button disabled={answer === null} onClick={() => advance({ ...worksheet, step: answer === 'limit' ? 'solved' : 'hint' })}>{LIMITS_LAB_COPY[locale].submit}</Button>
      </>}
      {worksheet?.step === 'hint' && <>
        <Button onClick={() => advance({ ...worksheet, step: 'question' })}>{LIMITS_LAB_COPY[locale].tryAgain}</Button>
        <Button variant="secondary" onClick={() => advance({ ...worksheet, method: worksheet.method === 'graph' ? 'table' : 'graph', step: 'question' })}>{worksheet.method === 'graph' ? room.table : room.graph}</Button>
      </>}
      {worksheet?.step === 'solved' && <>
        <Button onClick={() => advance({ ...worksheet, step: 'complete', nextPractice: 'holes' })}>{room.holes}</Button>
        <Button onClick={() => advance({ ...worksheet, step: 'complete', nextPractice: 'sides' })}>{room.sides}</Button>
      </>}
      {worksheet?.step === 'complete' && <Button onClick={() => saveWorksheet({ ...worksheet, step: 'finished' })}>{FIRST_TERM_COPY[locale].continue}</Button>}
    </div>}
  </section>;
}
