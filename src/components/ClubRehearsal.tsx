import { AR_REHEARSAL, ltr } from '../data/arabicScenes';
import { useState } from 'react';
import type { ClubRehearsalProgress } from '../types/save';
import { useLocale } from '../i18n/LocaleContext';
import Button from './Button';
import DialogueArrows from './DialogueArrows';
import DialoguePanel from './DialoguePanel';

const readings = [
  { run: 'A', t: 0.9, s: 3.9 },
  { run: 'A', t: 0.99, s: 3.99 },
  { run: 'B', t: 1.01, s: 5.01 },
  { run: 'B', t: 1.1, s: 5.1 },
];

function Readings({ graph, say }: { graph: boolean; say: (key: keyof typeof AR_REHEARSAL) => string }) {
  if (!graph) return <table className="challenge__data-table">
    <caption>{say("Changeover at 1 second · sample missing")}</caption>
    <thead><tr><th scope="col">{say("Run")}</th><th scope="col">{say("Time (s)")}</th><th scope="col">{say("Position (m)")}</th></tr></thead>
    <tbody>{readings.map(({ run, t, s }) => <tr key={t}><td>{run}</td><td>{t}</td><td>{s}</td></tr>)}</tbody>
  </table>;
  return <figure className="limits-graph-wrap">
    <svg className="limits-graph" viewBox="0 0 340 160" role="img" aria-label={say("Run A approaches 4 metres from the left. Run B approaches 5 metres from the right. No sample is recorded at one second.")}>
      <path d="M40 16V130H320M40 100H180M40 42H180M180 15V130" fill="none" stroke="#776c80" strokeDasharray="4 4"/>
      <path d="M64 106L170 101M190 41L296 36" fill="none" stroke="#71527e" strokeWidth="2" strokeDasharray="4 4"/>
      {readings.map(({t, s, run}) => <circle key={t} cx={180+(t-1)*1160} cy={100-(s-4)*58} r="3.5" fill={run === 'A' ? '#71527e' : '#25645d'}/>)}
      <circle cx="180" cy="100" r="4" fill="white" stroke="#71527e"/>
      <circle cx="180" cy="42" r="4" fill="white" stroke="#25645d"/>
      <g fill="#493950" fontSize="13"><text x="52" y="85">{say("Run A")}</text><text x="251" y="24">{say("Run B")}</text><text x="19" y="104">4</text><text x="19" y="46">5</text><text x="176" y="148">1</text><text x="293" y="148">t (s)</text><text x="4" y="14">m</text></g>
    </svg>
    <figcaption>{say("The runs stay separate at the dashed changeover line.")}</figcaption>
  </figure>;
}

export default function ClubRehearsal({ progress, save, finish }: {
  progress?: ClubRehearsalProgress;
  save: (progress: ClubRehearsalProgress) => void;
  finish: () => void;
}) {
  const { t, locale } = useLocale();
  const say = (key: keyof typeof AR_REHEARSAL) => locale === 'ar' ? AR_REHEARSAL[key] : key;
  const [history, setHistory] = useState<(ClubRehearsalProgress | undefined)[]>([]);
  const [rewind, setRewind] = useState(0);
  const scene = rewind ? history[history.length - rewind] : progress;
  const step = scene?.step;
  const clean = scene?.decision === 'clean-run';

  function advance(next: ClubRehearsalProgress) {
    setHistory(beats => [...beats, progress]);
    save(next);
  }

  const line = step === 'evidence'
    ? scene?.view === 'table'
      ? say("Let’s read the last two samples from Run A, then the first two from Run B. Do both runs approach a single position at the changeover?")
      : say("Let’s mark the samples on either side of the dashed line. Do both runs approach a single position at the changeover?")
    : step === 'retry'
      ? scene?.pickedLimit === 4 ? say("That fits Run A. Check the readings from Run B, just after the changeover.") : say("That fits Run B. Check the readings from Run A, just before the changeover.")
      : step === 'decision'
        ? say("The left-hand limit is 4 m and the right-hand limit is 5 m. They disagree, so the two-sided limit does not exist. The missing sample alone wouldn’t tell us that. How should we show the runs?")
        : step === 'speed'
          ? clean
            ? say("One clean run it is. I’ve taken the joined trace off the display. Can we use this run to estimate how fast the cart is moving at one second?")
            : say("I’ve added a visible break and labeled the two runs separately. Could we put a speed estimate next to one clean run without crossing that break?")
          : step === 'payoff'
            ? locale === 'ar' ? `التقدير هو ${ltr('2 m/s')}. على فترتين طولهما ${ltr('h')} ثانية، المتوسطان هما ${ltr('2 − h')} و${ltr('2 + h')} متر في الثانية. يقترب كلاهما من 2 كلما صغرت الفترة.` : `${scene?.speedEstimate === 2 ? 'Yes, 2 m/s.' : 'The estimate is 2 m/s.'} The averages on the left and right are 2 − h and 2 + h m/s for intervals of length h seconds. Both tend to 2 m/s as h shrinks. ${scene?.firstView === 'table' ? 'Comparing the rows helped us catch the mismatch.' : 'Marking those points kept us from joining the runs.'} Bring that same care to League practice.`
            : say("Could we fill in that blank and get the demo running? The display switches recording runs right there, so a made-up sample might give visitors the wrong idea.");

  return <section>
    <h1>{say("Cart-motion club rehearsal")}</h1>
    <DialoguePanel speakerName={step === 'evidence' || step === 'retry' || step === 'decision' ? t.storySpeaker_friendMina : say("Teammate")} actions={<DialogueArrows
      back={history.length > rewind ? () => setRewind(rewind + 1) : undefined}
      next={rewind ? () => setRewind(rewind - 1) : undefined}
    />}><p>{line}</p></DialoguePanel>
    {(step === 'evidence' || step === 'retry') && <Readings graph={scene?.view === 'graph'} say={say}/>}
    {step === 'speed' && <p className="limits-disclaimer">
      <strong>{say("Rehearsal display:")}</strong> {clean ? say("Clean run only") : say("Run A │ BREAK │ Run B · no line joins the traces")}
    </p>}
    {(step === 'speed' || step === 'payoff') && <table className="challenge__data-table">
      <caption>{say("Clean run · s(t) = t² metres, t in seconds")}</caption>
      <thead><tr><th scope="col">{say("Interval (s)")}</th><th scope="col">{say("Average velocity (m/s)")}</th></tr></thead>
      <tbody><tr><td>{ltr('0.9–1.0')}</td><td>{ltr('(1 − 0.81) ÷ 0.1 = 1.9')}</td></tr><tr><td>{ltr('1.0–1.1')}</td><td>{ltr('(1.21 − 1) ÷ 0.1 = 2.1')}</td></tr></tbody>
    </table>}
    {!rewind && <div className="first-week-choices">
      {!progress && <>
        <Button onClick={() => advance({step:'evidence', firstView:'table', view:'table'})}>{say("Inspect both sides with Mina")}</Button>
        <Button onClick={() => advance({step:'evidence', firstView:'graph', view:'graph'})}>{say("Mark the readings on the graph")}</Button>
      </>}
      {progress?.step === 'evidence' && <>
        <Button variant="secondary" onClick={() => advance({...progress, view:progress.view === 'table' ? 'graph' : 'table'})}>{progress.view === 'table' ? say("Inspect the graph") : say("Inspect the table")}</Button>
        <Button onClick={() => advance({...progress, step:'retry', pickedLimit:4})}>{ltr('4 m')}</Button>
        <Button onClick={() => advance({...progress, step:'retry', pickedLimit:5})}>{ltr('5 m')}</Button>
        <Button onClick={() => advance({...progress, step:'decision'})}>{say("No single value")}</Button>
      </>}
      {progress?.step === 'retry' && <Button onClick={() => advance({...progress, step:'evidence'})}>{say("Try again")}</Button>}
      {progress?.step === 'decision' && <>
        <Button onClick={() => advance({...progress, step:'speed', decision:'clean-run'})}>{say("Use one clean run")}</Button>
        <Button onClick={() => advance({...progress, step:'speed', decision:'separate-runs'})}>{say("Add a break and explain it")}</Button>
      </>}
      {progress?.step === 'speed' && [1.9, 2, 2.1].map(speed => <Button key={speed} onClick={() => advance({...progress, step:'payoff', speedEstimate:speed})}>{ltr(`${speed} m/s`)}</Button>)}
      {progress?.step === 'payoff' && <Button onClick={finish}>{say("Continue to Derivative League")}</Button>}
    </div>}
  </section>;
}
