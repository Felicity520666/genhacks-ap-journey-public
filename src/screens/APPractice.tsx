import { useGameTranslation } from '../i18n/useGameTranslation';
import { useRef, useState } from 'react';
import { Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { useLocale } from '../i18n/LocaleContext';
import { AP_CALCULUS_AB_UNITS } from '../data/apCurriculum';
import { questionBank } from '../data/apPractice/bank.mjs';
import { checkpointQuestions, finishSession, getReview, newSession, questionForDisplay, recommendFollowup, recordSelfReview, skipQuestion, submitAnswer, summarizeSession } from '../data/apPractice/engine.mjs';
import { latestPracticeReview, loadPractice, savePractice } from '../data/apPractice/storage';
import { COMMON_COPY } from '../i18n/copy';
import { PRACTICE_STATUS_COPY } from '../data/apPractice/statusCopy';

function idsForUnit(unit:number){return questionBank.filter(q=>q.unit===unit).map(q=>q.id)}

export default function APPractice() {
  const { unit } = useParams();
  const [query] = useSearchParams();
  const checkpoint = query.get('mode') === 'checkpoint';
  const historyReview = query.get('review') === 'latest';
  const requested = checkpoint ? checkpointQuestions() : idsForUnit(Number(unit));
  if (!historyReview && !requested.length) return <Navigate replace to="/study"/>;
  return <PracticeSession key={historyReview ? 'review' : checkpoint ? 'checkpoint' : unit}
    requested={requested} checkpoint={checkpoint} historyReview={historyReview}/>;
}

function PracticeSession({ requested, checkpoint, historyReview }: {
  requested: string[]; checkpoint: boolean; historyReview: boolean;
}) {
  const translate = useGameTranslation();

  const nav = useNavigate();
  const { locale } = useLocale();
  const statusCopy = PRACTICE_STATUS_COPY[locale];
  const [store, setStore] = useState(loadPractice);
  const historyIndex = useRef(historyReview ? latestPracticeReview(store)?.index ?? -1 : -1);
  const [session, setSession] = useState<any>(() => {
    if (historyReview) return store.history[historyIndex.current];
    const mode = checkpoint ? 'checkpoint' : 'practice';
    const active = store.active;
    return active?.mode === mode && Array.isArray(active.questionIds) && active.questionIds.length &&
      active.questionIds.every((id: string) => requested.includes(id))
      ? active : newSession(requested, mode);
  });
  const [index, setIndex] = useState(() => session
    ? Math.max(0, session.questionIds.findIndex((id: string) => !Object.prototype.hasOwnProperty.call(session.responses, id))) : 0);
  const [answer, setAnswer] = useState<any>('');
  const [error, setError] = useState('');
  if (!session) return <Navigate replace to="/review"/>;
  const id = session.questionIds[index], q = questionForDisplay(id);
  const review = getReview(session, id), answered = Object.prototype.hasOwnProperty.call(session.responses, id);

  function commit(value: typeof store, next: typeof session) {
    setSession(next);
    setStore(value);
    savePractice(value);
  }

  function persist(next: typeof session) {
    commit({ ...store, active: next }, next);
  }

  function archive(completed: typeof session) {
    if (historyIndex.current >= 0) return;
    const saved = { ...completed, completedAt: new Date().toISOString() };
    const history = [...store.history, saved].slice(-20);
    historyIndex.current = history.length - 1;
    commit({ ...store, history, active: null }, saved);
  }

  function selfAssess(qid: string, partId: string, met: boolean) {
    const next = recordSelfReview(session, qid, partId, met);
    if (historyIndex.current < 0) { persist(next); return; }
    const history = store.history.map((entry, index) => index === historyIndex.current ? next : entry);
    commit({ ...store, history }, next);
  }

  const setPart = (partId: string, value: string) => setAnswer((old: any) =>
    ({ ...((old && typeof old === 'object') ? old : {}), [partId]: value }));

  function submit() {
    try { persist(submitAnswer(session, id, answer)); setError(''); }
    catch (e) { setError(e instanceof Error ? e.message : 'Check the response'); }
  }

  function skip() {
    try { persist(skipQuestion(session, id)); setError(''); }
    catch (e) { setError(e instanceof Error ? e.message : 'Unable to skip'); }
  }

  function finish() {
    try { archive(finishSession(session)); }
    catch (e) { setError(e instanceof Error ? e.message : 'Answer or skip every question'); }
  }

  function next() {
    if (index === session.questionIds.length - 1) { finish(); return; }
    setIndex(index + 1);
    setAnswer('');
    setError('');
  }

  function leaveReviewed() {
    if (historyIndex.current < 0) archive(session);
    nav(historyReview ? '/review' : '/study');
  }
  if (session.finished) {
    const total = summarizeSession(session), follow = recommendFollowup(session);
    return <Layout showHomeNav showMenuNav title={translate("AP Practice review")}><main className="ap-practice"><section className="ap-practice__panel">
      <h1>{translate("Review")}</h1><div className="ap-score"><strong>{translate('Objective: {value1}/{value2}', {value1:total.earned,value2:total.possible})}</strong><strong>{translate('Written self-assessed: {value1}/{value2}', {value1:total.writingSelfAwarded,value2:total.writingPossible})}</strong></div>
      {session.questionIds.map((qid:string,i:number)=><Review key={qid} session={session} id={qid} number={i+1} onReview={(partId,met)=>selfAssess(qid,partId,met)}/>) }
      {follow.length>0&&<section><h2>{translate("Targeted follow-ups")}</h2><ul>{follow.map(x=><li key={x.questionId}>{translate(x.skill)}: {x.match==='skill'?translate("same specific skill"):translate("larger unit match")} ({x.questionId})</li>)}</ul></section>}
      <Button lang={historyReview ? locale : undefined} dir={historyReview && locale === 'ar' ? 'rtl' : undefined} onClick={leaveReviewed}>{historyReview ? COMMON_COPY[locale].back : translate("Back to Study Hub")}</Button>
    </section></main></Layout>;
  }
  return <Layout showHomeNav showMenuNav title={checkpoint?translate("10-question Mixed Checkpoint"):translate("Unit {value1} Practice", {value1: q.unit})}><main className="ap-practice"><section className="ap-practice__panel">
    <header className="ap-practice__head"><div><span>{checkpoint?translate("Mixed Checkpoint"):translate("Unit {value1}: {value2}", {value1: q.unit, value2: AP_CALCULUS_AB_UNITS[q.unit - 1].copy[locale].title})}</span><h1>{translate('Practice question {value1} of {value2}', { value1: index + 1, value2: session.questionIds.length })}</h1></div><strong className="calculator">{q.calculator==='graphing-required'?translate("Graphing calculator required"):translate("No calculator")}</strong></header>
    <Question q={q} answer={answer} setAnswer={setAnswer} setPart={setPart} locked={answered}/>
    {error&&<p role="alert" className="ap-error">{translate(error)}</p>}
    {review&&<Feedback q={q} review={review} selfReview={session.selfReview?.[id]}/>}
    <div className="challenge__actions">{!answered&&<><Button audioCue={false} disabled={q.kind==='mc'?!answer:false} onClick={submit}>{translate("Submit and lock")}</Button><Button variant="secondary" onClick={skip}>{statusCopy.skipQuestion}</Button></>}{answered&&(!checkpoint||session.finished)&&<Button onClick={next}>{index===session.questionIds.length-1?(checkpoint?translate("Finish"):translate("Finish unit")): translate("Next")}</Button>}{checkpoint&&answered&&index<session.questionIds.length-1&&<Button onClick={next}>{translate("Next")}</Button>}{checkpoint&&answered&&index===session.questionIds.length-1&&<Button onClick={finish}>{translate("Finish checkpoint")}</Button>}</div>
    {checkpoint&&!session.finished&&answered&&<p className="delayed-note">{translate("Answers are locked. Feedback appears after Finish.")}</p>}
  </section></main></Layout>
}

function Question({q,answer,setAnswer,setPart,locked}:{q:any;answer:any;setAnswer:(x:any)=>void;setPart:(id:string,x:string)=>void;locked:boolean}){
  const translate = useGameTranslation();
return <><section className="challenge__question"><h2>{translate(q.prompt)}</h2></section>{q.graph&&<Graph data={q.graph}/>} {q.table&&<table className="ap-table"><caption>{translate(q.table.caption)}</caption><thead><tr>{q.table.headings.map((x:string)=><th key={x}>{translate(x)}</th>)}</tr></thead><tbody>{q.table.rows.map((row:any[],i:number)=><tr key={i}>{row.map((x,j)=><td key={j}>{typeof x === "string" ? translate(x) : x}</td>)}</tr>)}</tbody></table>}{q.kind==='mc'?<fieldset className="challenge__answers" disabled={locked}>{q.options.map((o:any)=><label key={o.id} className={`challenge__answer${answer===o.id?' challenge__answer--selected':''}`}><input type="radio" name={q.id} checked={answer===o.id} onChange={()=>setAnswer(o.id)}/><span>{translate(o.text)}</span></label>)}</fieldset>:<div className="ap-frq">{q.parts.map((p:any)=><label key={p.id}><strong>{translate(p.label)}</strong>{p.kind==='choice'?<select disabled={locked} value={answer?.[p.id]??''} onChange={e=>setPart(p.id,e.target.value)}><option value="">{translate("Choose…")}</option>{p.options.map((o:any)=><option key={o.id} value={o.id}>{translate(o.text)}</option>)}</select>:<textarea disabled={locked} value={answer?.[p.id]??''} onChange={e=>setPart(p.id,e.target.value)} placeholder={p.kind==='writing'?translate("Explain your reasoning."):translate("Exact value, e.g. -3/4")}/>}</label>)}</div>}</>}
function Graph({data}:{data:any}){const translate=useGameTranslation();const xs=data.points.map((p:number[])=>p[0]),ys=data.points.map((p:number[])=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(0,...ys),maxY=Math.max(0,...ys),pt=(p:number[])=>`${30+(p[0]-minX)/(maxX-minX||1)*240},${160-(p[1]-minY)/(maxY-minY||1)*120}`;return <figure className="ap-graph"><svg viewBox="0 0 300 190" role="img" aria-labelledby="graph-caption"><line x1="30" y1="160" x2="280" y2="160"/><line x1="30" y1="20" x2="30" y2="160"/><polyline points={data.points.map(pt).join(' ')} />{data.points.map((p:number[],i:number)=><circle key={i} cx={Number(pt(p).split(',')[0])} cy={Number(pt(p).split(',')[1])} r="4"/>)}<text x="275" y="178">x</text><text x="12" y="25">y</text></svg><figcaption id="graph-caption">{translate(data.caption)}</figcaption></figure>}
type PracticeStatus = 'correct' | 'incorrect' | 'partial' | 'skipped' | 'unanswered' | 'selfAssessment';

function partStatus(part:any, selfReview:any):PracticeStatus {
  if (part.status === 'skipped') return 'skipped';
  if (part.status === 'blank') return 'unanswered';
  if (part.status === 'review') return selfReview?.[part.id] == null ? 'selfAssessment' : selfReview[part.id] ? 'correct' : 'incorrect';
  return part.status === 'correct' ? 'correct' : 'incorrect';
}

function overallStatus(review:any, selfReview:any):PracticeStatus {
  if (review.skipped) return 'skipped';
  const statuses:PracticeStatus[] = review.parts?.map((part:any)=>partStatus(part,selfReview)) ?? [];
  if (statuses.length) {
    if (statuses.every(status=>status==='unanswered')) return 'unanswered';
    if (statuses.every(status=>status==='correct')) return 'correct';
    if (statuses.includes('correct')) return 'partial';
    if (statuses.includes('incorrect')) return 'incorrect';
    return 'selfAssessment';
  }
  return review.earned === review.possible ? 'correct' : 'incorrect';
}

function StatusLabel({status}:{status:PracticeStatus}) {
  const { locale } = useLocale();
  const copy = PRACTICE_STATUS_COPY[locale];
  const icons:Record<PracticeStatus,string> = {correct:'✓',incorrect:'✕',partial:'◐',skipped:'—',unanswered:'—',selfAssessment:'✎'};
  return <span className={`ap-status-label ap-status-label--${status}`}><span aria-hidden="true">{icons[status]}</span>{copy[status]}</span>;
}

function Feedback({q:_q,review,selfReview}:{q:any;review:any;selfReview?:any}){
  const translate = useGameTranslation();
  const status = overallStatus(review,selfReview);
  return <section className={`ap-feedback ap-feedback--${status}`} data-status={status} role="status">
    <h2><StatusLabel status={status}/></h2>
    {review.feedback&&<p>{translate(review.feedback)}</p>}{review.explanation&&<p><strong>{translate("Worked solution:")}</strong> {translate(review.explanation)}</p>}
    {review.parts?.map((part:any)=>{const current=partStatus(part,selfReview);return <div key={part.id} className={`ap-feedback__part ap-feedback__part--${current}`} data-status={current}><strong>{part.id}: <StatusLabel status={current}/></strong>{part.model&&<p>{translate("Model response:")} {translate(part.model)}</p>}{part.criterion&&<p>{translate("Self-assessment rubric:")} {translate(part.criterion)}</p>}</div>})}
  </section>;
}
function Review({session,id,number,onReview}:{session:any;id:string;number:number;onReview:(part:string,met:boolean)=>void}){
  const translate = useGameTranslation();
  const { locale } = useLocale();
  const copy = PRACTICE_STATUS_COPY[locale];
  const q=questionForDisplay(id),r=getReview(session,id),status=overallStatus(r,session.selfReview[id]);
  return <details className={`ap-review ap-review--${status}`} data-status={status}><summary>{translate('Question {value1}: {value2}', {value1: number, value2: session.responses[id]?.skipped ? copy.skipped : translate('{value1}/{value2} objective points', {value1: r.earned, value2: r.possible})})} <StatusLabel status={status}/></summary><p>{translate(q.prompt)}</p><Feedback q={q} review={r} selfReview={session.selfReview[id]}/>{r.parts?.filter((p:any)=>p.status==='review').map((p:any)=><div key={p.id}><p><strong>{translate("Written point (self-assessed):")}</strong> {translate(p.criterion)}</p><Button variant="secondary" onClick={()=>onReview(p.id,true)}>{copy.selfMet}</Button> <Button variant="secondary" onClick={()=>onReview(p.id,false)}>{copy.selfNotMet}</Button></div>)}</details>;
}
