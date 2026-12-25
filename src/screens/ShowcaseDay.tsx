import { useGameTranslation } from '../i18n/useGameTranslation';
import { SHOWCASE_EVIDENCE } from '../data/showcaseEvidenceCopy';
import { COMMON_COPY, fill } from '../i18n/copy';
import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import ShowcaseStage from '../components/ShowcaseStage';
import { useAudio } from '../audio/AudioContext';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { SHOWCASE_DAY_COPY } from '../data/showcaseDay';
import { FIRST_WEEK_CALLBACK_COPY } from '../data/firstWeekCallback';
import { PROM_NIGHT_COPY } from '../data/promNight';
import type { FirstWeekCallbackChoice, SchoolId } from '../types/save';

export default function ShowcaseDay(){
  const translate = useGameTranslation();

  const nav=useNavigate(),{save,updateSave}=useSaveContext(),{locale,t}=useLocale(),{playSfx}=useAudio(),progress=save.showcaseDay,copy=SHOWCASE_DAY_COPY[locale],callbackCopy=FIRST_WEEK_CALLBACK_COPY[locale];
  const schoolId=(save.entranceSeason.selectedSchool??save.schoolId) as SchoolId|null,appearance=save.character?.appearanceId,role=save.showcase.role,heading=useRef<HTMLHeadingElement>(null);
  useEffect(()=>heading.current?.focus(),[progress.phase]);
  useEffect(()=>{if(!save.showcase.completed||!schoolId||!appearance||!role)nav('/showcase',{replace:true})},[save.showcase.completed,schoolId,appearance,role,nav]);
  if(!schoolId||!appearance||!role)return null;
  const patch=(next:Partial<typeof progress>,extra:Parameters<typeof updateSave>[0]={})=>updateSave({...extra,showcaseDay:{...progress,started:true,...next}});
  const submit=()=>{if(progress.answer===null)return;const correct=progress.answer===0;playSfx(correct?'correct-answer':'incorrect-answer');patch({phase:correct?'presentation':'correction',firstAttemptCorrect:correct})};
  const finish=()=>{const reward=progress.rewardGranted?{}:{confidence:save.confidence+1};patch({phase:'invitation',completed:true,rewardGranted:true},{...reward,prom:{...save.prom,invitationSeen:true,wardrobeUnlocked:true}})};
  let content:React.ReactNode;
  const firstWeekChoice=save.firstTerm.firstWeekChoice;
  const callbackActivity=save.orientation.selectedActivities[0];
  const callbackChoices:FirstWeekCallbackChoice[]=firstWeekChoice==='study-circle'?['lead','visual','example']:firstWeekChoice==='chosen-activity'?['organize','visual','explain']:['calculate','explain','organize'];
  const callbackIntro=firstWeekChoice?callbackCopy.paths[firstWeekChoice].intro:callbackCopy.fallback;
  const callbackResult=progress.callbackChoice?(firstWeekChoice?callbackCopy.paths[firstWeekChoice].result[progress.callbackChoice]:callbackCopy.fallbackResult):'';
  if(progress.phase==='intro')content=<><p className="showcase-kicker">{copy.title}</p><h1 ref={heading} tabIndex={-1}>{copy.introTitle}</h1><p>{copy.visitor}</p><p>{copy.urgency}</p><Button onClick={()=>patch({phase:'callback'})}>{copy.begin}</Button></>;
  else if(progress.phase==='callback')content=<><p className="showcase-kicker">{callbackCopy.title}</p><h1 ref={heading} tabIndex={-1}>{firstWeekChoice==='chosen-activity'&&callbackActivity?callbackCopy.activity[callbackActivity].name:copy.title}</h1><p>{callbackIntro}</p>{firstWeekChoice==='chosen-activity'&&callbackActivity&&<p>{callbackCopy.activity[callbackActivity].intro}</p>}<div className="story__choices">{callbackChoices.map(choice=><Button key={choice} variant="secondary" onClick={()=>patch({phase:'callback-response',callbackChoice:choice})}>{callbackCopy.choices[choice]}</Button>)}</div></>;
  else if(progress.phase==='callback-response')content=<><p className="showcase-kicker">{callbackCopy.title}</p><h1 ref={heading} tabIndex={-1}>{callbackCopy.choices[progress.callbackChoice??callbackChoices[0]]}</h1><p>{callbackResult||callbackCopy.fallbackResult}</p><Button onClick={()=>patch({phase:'challenge'})}>{callbackCopy.continue}</Button></>;
  else if(progress.phase==='challenge')content=<><h1 ref={heading} tabIndex={-1}>{role==='graph'?copy.graphPrompt:copy.explainPrompt}</h1><ShowcaseDayGraph/><VelocityTable/>{role==='explain'&&<aside className="showcase-notes"><strong>{t.storySpeaker_friendMina}</strong><span>+9 m</span><span>−4 m</span></aside>}<fieldset className="challenge__answers"><legend>{role==='graph'?copy.graphPrompt:copy.explainPrompt}</legend>{copy.options.map((option,index)=><label key={option} className={`challenge__answer${progress.answer===index?' challenge__answer--selected':''}`}><input type="radio" name="showcase-day-answer" checked={progress.answer===index} onChange={()=>patch({answer:index})}/><span>{option}</span></label>)}</fieldset><Button audioCue={false} disabled={progress.answer===null} onClick={submit}>{copy.submit}</Button></>;
  else if(progress.phase==='correction')content=<><h1 ref={heading} tabIndex={-1}>{copy.wrongTitle}</h1><ShowcaseDayGraph/><div className="second-attempt__misconception" role="status"><p>{copy.misconception}</p><p>{copy.correct}</p></div><Button onClick={()=>patch({phase:'presentation',corrected:true,answer:0})}>{copy.revise}</Button></>;
  else if(progress.phase==='presentation'){const callback=role==='graph'?(progress.firstAttemptCorrect?copy.graphDirect:copy.graphRecovered):(progress.firstAttemptCorrect?copy.explainDirect:copy.explainRecovered);content=<><h1 ref={heading} tabIndex={-1}>{copy.presentationTitle}</h1><p>{callback}</p><p className="showcase-caption">{fill(SHOWCASE_EVIDENCE[locale].motionSummary, {distance:'13 m', displacement:'+5 m'})}</p><Button onClick={finish}>{copy.finish}</Button></>}
  else content=<><img className="showcase-invitation" src="/assets/ui/ui_prom_invitation_v001.png" alt=""/><h1 ref={heading} tabIndex={-1}>{copy.invitationTitle}</h1><p>{copy.invitation}</p><div className="challenge__actions"><Button onClick={()=>nav('/wardrobe?tab=prom')}>{copy.openWardrobe}</Button><Button onClick={()=>nav('/prom-night')}>{PROM_NIGHT_COPY[locale].goProm}</Button><Button variant="secondary" onClick={()=>nav('/study/tank-challenge')}>{translate("Optional AP practice")}</Button><Button variant="secondary" onClick={()=>{patch({phase:'complete'});nav('/home')}}>{copy.returnHome}</Button></div></>;
  return <main className="showcase-screen showcase-day" dir={locale==='ar'?'rtl':undefined}><nav className="story__topnav"><button className="story__nav-btn" onClick={()=>nav('/home')}>{t.navHome}</button><span>{copy.title}</span><button className="story__nav-btn" onClick={()=>nav('/')}>{t.navMenu}</button></nav><ShowcaseStage schoolId={schoolId}/><section className="showcase-panel">{content}</section></main>;
}

function ShowcaseDayGraph(){const {locale}=useLocale(),text=COMMON_COPY[locale];const points=[[55,150],[108,75],[213,75],[265,150],[370,200],[475,150]];return <figure className="showcase-graph"><svg viewBox="0 0 530 285" role="img" aria-labelledby="day-graph-title day-graph-desc"><title id="day-graph-title">{text.cartGraph}</title><desc id="day-graph-desc">{SHOWCASE_EVIDENCE[locale].showcasePoints}</desc><path className="showcase-area-positive" d="M55 150L108 75L213 75L265 150Z"/><path className="showcase-area-negative" d="M265 150L370 200L475 150Z"/><path className="showcase-axis" d="M42 150H505M55 25V245"/><polyline points={points.map(p=>p.join(',')).join(' ')}/>{points.map(([x,y],i)=><circle key={i} cx={x} cy={y} r="5"/>)}{[[55,'0'],[108,'1'],[213,'3'],[265,'4'],[370,'6'],[475,'8']].map(([x,label])=><text key={label} x={Number(x)-4} y="171">{label}</text>)}<text x="448" y="194">{text.time}</text><text x="8" y="20">{text.velocity}</text><text x="150" y="112">+9 m</text><text x="360" y="185">−4 m</text></svg><figcaption>{SHOWCASE_EVIDENCE[locale].piecewise} {SHOWCASE_EVIDENCE[locale].signedCaption}</figcaption></figure>}
function VelocityTable(){const {locale}=useLocale(),text=COMMON_COPY[locale];return <table className="ap-table showcase-table"><caption>{text.cartTable}</caption><thead><tr><th scope="col">{text.time}</th><th scope="col">{text.velocity}</th></tr></thead><tbody>{[[0,0],[1,3],[3,3],[4,0],[6,-2],[8,0]].map(([time,velocity])=><tr key={time}><td>{time}</td><td>{velocity}</td></tr>)}</tbody></table>}
