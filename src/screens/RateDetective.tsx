import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { RATE_DETECTIVE_ID, STUDY_COPY } from '../data/studyContent';
import { RATE_DETECTIVE_QUESTIONS, type RateQuestion } from '../data/rateDetectiveQuestions';
import { useAudio } from '../audio/AudioContext';

type ActivityState = 'selecting' | 'incorrectFeedback' | 'correctFeedback' | 'moduleComplete';
const TOTAL = RATE_DETECTIVE_QUESTIONS.length;

function RateGraph({ question, locale }: { question: RateQuestion; locale: keyof RateQuestion['text'] }) {
  const text = question.text[locale];
  return <div className="rate-graph-wrap">
    <svg className="rate-graph" viewBox="0 0 640 370" role="img" aria-labelledby="rate-graph-title rate-graph-desc">
      <title id="rate-graph-title">{text.prompt}</title>
      <desc id="rate-graph-desc">{text.accessibleDescription}</desc>
      <g className="rate-graph__grid">
        {[50,100,150,200,250,300].map((y)=><path key={`h${y}`} d={`M70 ${y}H570`}/>)}
        {[70,150,230,310,390,470,550].map((x)=><path key={`v${x}`} d={`M${x} 40V300`}/>)}
      </g>
      <path className="rate-graph__axis" d="M70 35V300H580" />
      <g className="rate-graph__ticks" aria-hidden="true">
        {[0,1,2,3,4,5,6].map((n)=><g key={`x${n}`}><path d={`M${70+n*80} 296v9`}/><text x={70+n*80} y="327">{n}</text></g>)}
        {[0,2,4,6,8,10].map((n)=><g key={`y${n}`}><path d={`M65 ${300-n*25}h10`}/><text x="52" y={306-n*25}>{n}</text></g>)}
        <text x="590" y="307">x</text><text x="65" y="25">y</text>
      </g>
      <polyline className="rate-graph__line" points="70,275 230,225 390,100 550,75"/>
      <g className="rate-graph__points">{[[70,275],[230,225],[390,100],[550,75]].map(([x,y],i)=><g key={i}><circle cx={x} cy={y} r="7"/><text x={x+9} y={y-10}>({i*2},{[1,3,8,9][i]})</text></g>)}</g>
    </svg>
    <div className="rate-graph__legend" aria-hidden="true"><span><i>A</i>x: 0–2</span><span><i>B</i>x: 2–4</span><span><i>C</i>x: 4–6</span></div>
    <table className="sr-only"><caption>{text.accessibleDescription}</caption><thead><tr><th>x</th><th>y</th></tr></thead><tbody>{[[0,1],[2,3],[4,8],[6,9]].map(([x,y])=><tr key={x}><td>{x}</td><td>{y}</td></tr>)}</tbody></table>
  </div>;
}

function Representation({ question, locale }: { question: RateQuestion; locale: keyof RateQuestion['text'] }) {
  if (question.representation === 'graph') return <RateGraph question={question} locale={locale} />;
  if (question.table) return <table className="challenge__data-table"><caption>{question.text[locale].accessibleDescription}</caption><thead><tr>{question.table.headers.map((h)=><th key={h}>{h}</th>)}</tr></thead><tbody>{question.table.rows.map((row,i)=><tr key={i}>{row.map((cell,j)=><td key={j}>{cell}</td>)}</tr>)}</tbody></table>;
  return <div className="challenge__formula" aria-label={question.text[locale].accessibleDescription}>{question.text[locale].accessibleDescription}</div>;
}

export default function RateDetective() {
  const navigate = useNavigate();
  const { locale } = useLocale();
  const { save, updateSave } = useSaveContext();
  const { playSfx } = useAudio();
  const copy = STUDY_COPY[locale];
  const saved = save.studyProgress.rateDetective;
  const initialIndex = saved.moduleCompleted ? 0 : Math.min(Math.max(saved.currentQuestionIndex, 0), TOTAL - 1);
  const [questionIndex, setQuestionIndex] = useState(initialIndex);
  const [selected, setSelected] = useState<number | null>(null);
  const [state, setState] = useState<ActivityState>('selecting');
  const [rewardedNow, setRewardedNow] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const question = RATE_DETECTIVE_QUESTIONS[questionIndex];
  const text = question.text[locale];
  const firstAttemptScore = saved.correctlyCompletedQuestionIds.filter((id) => (saved.attemptCounts[id] ?? 0) === 0).length;

  useEffect(() => { if (state === 'selecting') headingRef.current?.focus(); }, [questionIndex]);

  function submit() {
    if (selected === null || state !== 'selecting') return;
    if (selected !== question.correctOption) {
      playSfx('incorrect-answer');
      updateSave({ studyProgress: { ...save.studyProgress, rateDetective: { ...saved, attemptCounts: { ...saved.attemptCounts, [question.id]: (saved.attemptCounts[question.id] ?? 0) + 1 } } } });
      setState('incorrectFeedback');
      return;
    }
    const completed = saved.correctlyCompletedQuestionIds.includes(question.id) ? saved.correctlyCompletedQuestionIds : [...saved.correctlyCompletedQuestionIds, question.id];
    const earnsReward = !saved.rewardedQuestionIds.includes(question.id);
    const rewarded = earnsReward ? [...saved.rewardedQuestionIds, question.id] : saved.rewardedQuestionIds;
    playSfx(earnsReward ? 'reward-knowledge' : 'correct-answer');
    updateSave({
      knowledge: save.knowledge + (earnsReward ? 1 : 0),
      studyProgress: { ...save.studyProgress, rateDetective: { ...saved, correctlyCompletedQuestionIds: completed, rewardedQuestionIds: rewarded, currentQuestionIndex: Math.min(questionIndex + 1, TOTAL - 1) } },
    });
    setRewardedNow(earnsReward);
    setState('correctFeedback');
  }

  function tryAgain() { setSelected(null); setRewardedNow(false); setState('selecting'); }
  function nextQuestion() { setQuestionIndex((i) => Math.min(i + 1, TOTAL - 1)); setSelected(null); setRewardedNow(false); setState('selecting'); }
  function finishActivity() {
    const completed = new Set(save.studyProgress.rateDetective.correctlyCompletedQuestionIds);
    if (RATE_DETECTIVE_QUESTIONS.every((q) => completed.has(q.id))) {
      updateSave({ completedChallenges: save.completedChallenges.includes(RATE_DETECTIVE_ID) ? save.completedChallenges : [...save.completedChallenges, RATE_DETECTIVE_ID], studyProgress: { ...save.studyProgress, rateDetective: { ...save.studyProgress.rateDetective, moduleCompleted: true, currentQuestionIndex: TOTAL - 1 } } });
      setState('moduleComplete');
    }
  }

  if (state === 'moduleComplete') return <Layout showHomeNav showMenuNav title={copy.challengeTitle}><div className="screen screen--challenge"><div className="challenge__panel challenge__complete"><h1>{copy.activityComplete}</h1><p>{TOTAL}/6 — {copy.completed}</p><Button onClick={() => navigate('/study')}>{copy.back}</Button></div></div></Layout>;

  const locked = state !== 'selecting';
  return (
    <Layout showHomeNav showMenuNav title={copy.challengeTitle}>
      <div className="screen screen--challenge"><div className="challenge__panel">
        <header className="challenge__header">
          <div><span>{copy.questionOf(questionIndex + 1, TOTAL)}</span><h1 ref={headingRef} tabIndex={-1}>{copy.challengeTitle}</h1></div>
          <div className="challenge__score">{copy.firstAttemptScore}: <strong>{firstAttemptScore}/{TOTAL}</strong></div>
        </header>
        <div className="challenge__progress" role="progressbar" aria-valuemin={1} aria-valuemax={TOTAL} aria-valuenow={questionIndex + 1}><span style={{width:`${((questionIndex+1)/TOTAL)*100}%`}} /></div>
        <section className="challenge__question" aria-labelledby="question-prompt"><h2 id="question-prompt">{text.prompt}</h2><Representation question={question} locale={locale} /></section>
        <fieldset className="challenge__answers" disabled={locked}><legend className="sr-only">{text.prompt}</legend>{text.options.map((label,index)=><label className={`challenge__answer${selected===index?' challenge__answer--selected':''}`} key={`${question.id}-${index}`}><input type="radio" name={question.id} checked={selected===index} onChange={()=>setSelected(index)} />{label}</label>)}</fieldset>
        {state !== 'selecting' && <div className={`challenge__feedback challenge__feedback--${state === 'correctFeedback' ? 'correct' : 'incorrect'}`} role="status" aria-live="polite"><strong>{state === 'correctFeedback' ? copy.correct : copy.incorrect}</strong><p>{state === 'correctFeedback' ? text.explanation : text.hint}</p>{state === 'correctFeedback' && <p>{rewardedNow ? copy.reward : copy.rewardAlready}</p>}</div>}
        <div className="challenge__actions">
          {state === 'selecting' && <Button audioCue={false} onClick={submit} disabled={selected === null}>{copy.submit}</Button>}
          {state === 'incorrectFeedback' && <Button onClick={tryAgain}>{copy.tryAgain}</Button>}
          {state === 'correctFeedback' && (questionIndex === TOTAL - 1 ? <Button onClick={finishActivity}>{copy.finishActivity}</Button> : <Button onClick={nextQuestion}>{copy.nextQuestion}</Button>)}
          <Button variant="ghost" onClick={() => navigate('/study')}>{copy.back}</Button>
        </div>
      </div></div>
    </Layout>
  );
}
