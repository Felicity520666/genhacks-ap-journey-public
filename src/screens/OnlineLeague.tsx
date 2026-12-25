import { useGameTranslation } from '../i18n/useGameTranslation';
import { useEffect,useRef,useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { leagueOnlineCopy, PAGES_LEAGUE_NOTICE } from '../data/leagueOnlineCopy';
import { actRoom,createRoom,joinRoom,readRoom,type LeagueIdentity,type LeagueMode,type LeagueQuestion,type LeagueState } from '../services/leagueClient';

const SEAT_KEY='apjourney-league-seat-v001';
function initialSeat(){try{return JSON.parse(sessionStorage.getItem(SEAT_KEY)??'null') as LeagueIdentity|null}catch{return null}}
export default function OnlineLeague() {
  const navigate = useNavigate();
  const { locale } = useLocale();
  const copy = leagueOnlineCopy(locale);
  if (import.meta.env.MODE !== 'pages') return <ConnectedLeague/>;
  return <Layout showHomeNav showMenuNav title={copy.title}>
    <main className="ap-practice league-online"><section className="ap-practice__panel">
      <h1>{copy.title}</h1>
      <p>{PAGES_LEAGUE_NOTICE[locale]}</p>
      <Button onClick={() => navigate('/study/local-duel')}>{copy.offline}</Button>
      <Button variant="secondary" onClick={() => navigate('/study')}>{copy.back}</Button>
    </section></main>
  </Layout>;
}

function ConnectedLeague(){
  const translate = useGameTranslation();
const nav=useNavigate(),{locale,t}=useLocale(),{save}=useSaveContext(),copy=leagueOnlineCopy(locale),[identity,setIdentity]=useState(initialSeat),[state,setState]=useState<LeagueState|null>(null),[name,setName]=useState(save.character?.displayName??''),[code,setCode]=useState(''),[mode,setMode]=useState<LeagueMode>('duel'),[choice,setChoice]=useState(''),[busy,setBusy]=useState(false),[message,setMessage]=useState(''),[offline,setOffline]=useState(false),questionKey=state?`${state.phase}:${state.roundIndex}:${state.seat}`:'';const priorKey=useRef(questionKey);
 useEffect(()=>{if(priorKey.current!==questionKey){setChoice('');priorKey.current=questionKey}},[questionKey]);
 useEffect(()=>{if(!identity)return;let stopped=false;const poll=async()=>{try{const x=await readRoom(identity);if(!stopped){setState(x.state);setOffline(false);setMessage('')}}catch(e){if(!stopped){setOffline(true);setMessage(e instanceof Error?e.message:copy.reconnecting)}}};poll();const timer=setInterval(poll,1000);return()=>{stopped=true;clearInterval(timer)}},[identity,copy.reconnecting]);
 const seat=(id:LeagueIdentity,s:LeagueState)=>{setIdentity(id);setState(s);sessionStorage.setItem(SEAT_KEY,JSON.stringify(id));setMessage('');setOffline(false)};
 async function open(kind:'create'|'join'){setBusy(true);try{const result=kind==='create'?await createRoom(name,mode):await joinRoom(code,name);seat(result.identity,result.state)}catch(e){setMessage(e instanceof Error?e.message:'Unable to open the room.');setOffline(true)}finally{setBusy(false)}}
 async function action(actionName:string,answer?:string){if(!identity||!state)return;setBusy(true);try{const x=await actRoom(identity,actionName,state.roundIndex,answer);setState(x.state);setMessage('');setOffline(false)}catch(e){setMessage(e instanceof Error?e.message:'Unable to complete this action.')}finally{setBusy(false)}}
 function leave(){sessionStorage.removeItem(SEAT_KEY);setIdentity(null);setState(null);setMessage('')}
 const school=save.entranceSeason.selectedSchool?{name:t[`schoolName_${save.entranceSeason.selectedSchool}` as keyof typeof t] as string}:null;
 return <Layout showHomeNav showMenuNav title={copy.title}><main className="ap-practice league-online"><section className="ap-practice__panel">{!identity||!state?<><h1>{copy.title}</h1><p>{school?`${school.name} · `:''}{translate("Private rooms use a six-character invite code. Practice points stay separate from story and Study Hub progress.")}</p><label>{copy.name}<input value={name} maxLength={24} onChange={e=>setName(e.target.value)}/></label><fieldset><legend>{translate("Match format")}</legend><label><input type="radio" name="mode" checked={mode==='duel'} onChange={()=>setMode('duel')}/>{copy.duel}</label><label><input type="radio" name="mode" checked={mode==='relay'} onChange={()=>setMode('relay')}/>{copy.relay}</label></fieldset><Button disabled={busy||!name.trim()} onClick={()=>open('create')}>{copy.create}</Button><div className="league-join"><label>{copy.code}<input value={code} maxLength={6} onChange={e=>setCode(e.target.value.toUpperCase())}/></label><Button disabled={busy||!name.trim()||code.trim().length!==6} onClick={()=>open('join')}>{copy.join}</Button></div>{message&&<p role="alert" className="ap-error">{translate(message)}</p>}<div className="challenge__actions"><Button variant="secondary" onClick={()=>nav('/study/local-duel')}>{copy.offline}</Button><Button variant="secondary" onClick={()=>nav('/study')}>{copy.back}</Button></div></>:<><header className="ap-practice__head"><div><span>{translate("Room")} {state.code} · {state.mode==='duel'?copy.duel:copy.relay}</span><h1>{state.phase==='results'?copy.results:state.phase==='lobby'?translate("Waiting room"):`${copy.round} ${(state.roundIndex??0)+1}/${state.totalRounds}`}</h1></div><Score state={state}/></header>{message&&<p role="status" className={offline?'ap-error':'delayed-note'}>{translate(message)}</p>}<Phase state={state} choice={choice} setChoice={setChoice} busy={busy} action={action} copy={copy}/><Button variant="secondary" onClick={leave}>{copy.leave}</Button></>}</section></main></Layout>}
function Score({state}:{state:LeagueState}){
  const translate = useGameTranslation();
return <div className="league-online__score">{state.mode==='duel'?<strong>{state.names[0]} {state.scores.players[0]} · {state.names[1]} {state.scores.players[1]}</strong>:<strong>{translate("Team")} {state.scores.team}/{state.totalRounds*3}</strong>}</div>}
function Phase({state,choice,setChoice,busy,action,copy}:{state:LeagueState;choice:string;setChoice:(x:string)=>void;busy:boolean;action:(x:string,a?:string)=>void;copy:ReturnType<typeof leagueOnlineCopy>}){
  const translate = useGameTranslation();
const {locale} = useLocale();
const seat=state.seat;if(state.phase==='lobby')return <section><p>{translate("Players:")} {new Intl.ListFormat(locale).format(state.names)}</p>{state.names.length<2?<p>{translate("Share code")} <strong>{state.code}</strong> {translate("with your opponent.")}</p>:seat===0?<Button disabled={busy} onClick={()=>action('start')}>{copy.start}</Button>:<p>{copy.waiting}</p>}</section>;if(state.phase==='solve')return <section>{state.scenario&&<h2>{translate(state.scenario)}</h2>}<p><strong>{state.mode==='relay'?translate(seat===state.tableSeat?'Read the table':'Model the situation')+' · ':''}{state.question?.calculator && translate(state.question.calculator)}</strong></p>{state.locked?.[seat]?<><Question item={state.question!}/><p>{translate("Answer locked.")} {copy.waiting}</p></>:<Answer item={state.question!} value={choice} setValue={setChoice} label={copy.lock} disabled={busy} submit={()=>action('answer',choice)}/>}<p>{state.locked?.[1-seat]?translate("The other player has locked an answer."):translate("The other player is working.")}</p></section>;if(state.phase==='synthesis')return <section><details open><summary>{translate("Compare both approaches")}</summary>{state.evidence?.map((x,i)=><ReviewItem key={i} item={x} title={state.names[i]}/>)}</details>{seat===state.synthesisSeat?<Answer item={state.question!} value={choice} setValue={setChoice} label={copy.synthesis} disabled={busy} submit={()=>action('synthesis',choice)}/>:<><Question item={state.question!}/><p>{state.names[state.synthesisSeat!]} {translate("submits the team explanation.")}</p></>}</section>;if(state.phase==='review')return <section><Review data={state.review!} names={state.names}/>{!state.ready?.[seat]?<Button disabled={busy} onClick={()=>action('ready')}>{copy.ready}</Button>:<p>{copy.waiting}</p>}</section>;return <section>{state.mode==='duel'&&<h2>{state.winnerSeat===null?copy.draw:translate("{value1} wins", {value1: state.names[state.winnerSeat!]})}</h2>}{state.reviews?.map((x,i)=><details key={i}><summary>{copy.review} {i+1}</summary><Review data={x} names={state.names}/></details>)}</section>}
function Question({item}:{item:LeagueQuestion}){
  const translate = useGameTranslation();
return <><p>{translate(item.prompt)}</p>{item.table&&<table className="ap-table"><caption>{translate("Values for this question")}</caption><thead><tr>{item.table.headings.map(x=><th scope="col" key={x}>{translate(x)}</th>)}</tr></thead><tbody>{item.table.rows.map((r,i)=><tr key={i}>{r.map((x,j)=><td key={j}>{typeof x === "string" ? translate(x) : x}</td>)}</tr>)}</tbody></table>}</>}
function Answer({item,value,setValue,label,disabled,submit}:{item:LeagueQuestion;value:string;setValue:(x:string)=>void;label:string;disabled:boolean;submit:()=>void}){
  const translate = useGameTranslation();
return <><Question item={item}/><fieldset className="challenge__answers"><legend>{translate("Choose one answer")}</legend>{item.choices.map(o=><label className={`challenge__answer${value===o.id?' challenge__answer--selected':''}`} key={o.id}><input type="radio" name="league-answer" checked={value===o.id} onChange={()=>setValue(o.id)}/><span>{translate(o.text)}</span></label>)}</fieldset><Button disabled={disabled||!value} onClick={submit}>{label}</Button></>}
function Review({data,names}:{data:{subtasks:LeagueQuestion[];synthesis?:LeagueQuestion};names:string[]}){
  const translate = useGameTranslation();
return <>{data.subtasks.map((x,i)=><ReviewItem key={i} item={x} title={names[i]}/>) }{data.synthesis&&<ReviewItem item={data.synthesis} title={translate("Team explanation")}/>}</>}
function ReviewItem({item,title}:{item:LeagueQuestion;title:string}){
  const translate = useGameTranslation();
const text=(id:string|null|undefined)=>item.choices.find(x=>x.id===id)?.text??'Skipped';return <article className="ap-feedback"><h3>{title}</h3><Question item={item}/><p>{translate("Submitted:")} {translate(text(item.answer))}</p>{item.key&&<p>{translate("Correct answer:")} {translate(text(item.key))}</p>}{item.explanation&&<p>{translate(item.explanation)}</p>}</article>}
