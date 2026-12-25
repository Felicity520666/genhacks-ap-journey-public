import { useGameTranslation } from '../i18n/useGameTranslation';
import { COMMON_COPY } from '../i18n/copy';
import { useStageSprite } from '../hooks/useStageSprite';
import { resolveCampusLook } from '../data/campusLook';
import { useDyedCasualSpriteResult } from '../hooks/useDyedCasualSprite';
import { AR_LEAGUE, ltr } from '../data/arabicScenes';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import LeagueWaterReview from '../components/LeagueWaterReview';
import AppearanceNotice from '../components/AppearanceNotice';
import StoryBackground from '../components/StoryBackground';
import { useAudio } from '../audio/AudioContext';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { ASSET_MANIFEST, resolveSchoolClassroomBackground } from '../data/assetManifest';
import { ITEM_CATALOG } from '../data/items';
import { FRIEND_MINA_TEEN_UNIFORM_LISTENING_SPRITES_FACE_RIGHT, SCHOOL_CRESTS } from '../data/sprites';
import { getSchoolById } from '../data/schools';
import { leagueCopy, OPPONENT_BY_SCHOOL, qualifierQuestions, trainingQuestions } from '../data/derivativeLeague';
import { firstWeekLeagueCallback, leagueScenes } from '../data/derivativeLeagueScenes';
import type { DerivativePreparation, LeagueTier, SchoolId } from '../types/save';

type Feedback='selecting'|'incorrect'|'correct';
const PREPARATIONS:DerivativePreparation[]=['independent','mina','team'];
const PREP_ITEM:Record<DerivativePreparation,string>={independent:'study-notebook',mina:'friendship-bracelet',team:'lucky-pencil'};

export default function DerivativeLeague(){
  const translate = useGameTranslation();

  const nav=useNavigate(),{locale,t}=useLocale(),{save,updateSave}=useSaveContext(),{playSfx}=useAudio();
  const look = resolveCampusLook(save);
  const playerArt = useDyedCasualSpriteResult(look.src, save);
  const player = useStageSprite(playerArt.src);
  const arabic = locale === 'ar';
  const copy=leagueCopy(locale), progress=save.derivativeLeague;
  const schoolId=(save.entranceSeason.selectedSchool??save.schoolId) as SchoolId|null;
  const mina = useStageSprite(schoolId ? FRIEND_MINA_TEEN_UNIFORM_LISTENING_SPRITES_FACE_RIGHT[schoolId] : undefined);
  const appearance=save.character?.appearanceId;
  const opponentId=progress.opponentSchoolId??(schoolId?OPPONENT_BY_SCHOOL[schoolId]:null);
  const school=schoolId?getSchoolById(schoolId):undefined, opponent=opponentId?getSchoolById(opponentId):undefined;
  const schoolName=schoolId?t[`schoolName_${schoolId}` as keyof typeof t] as string:'', opponentName=opponentId?t[`schoolName_${opponentId}` as keyof typeof t] as string:'';
  const [selected,setSelected]=useState<number|null>(null),[feedback,setFeedback]=useState<Feedback>('selecting'),[confirming,setConfirming]=useState(false);
  const heading=useRef<HTMLHeadingElement>(null);
  const tq=trainingQuestions(locale),qq=qualifierQuestions(locale);

  useEffect(()=>{if(!schoolId||!appearance)nav('/home',{replace:true});else if(!progress.opponentSchoolId)updateSave({derivativeLeague:{...progress,started:true,opponentSchoolId:OPPONENT_BY_SCHOOL[schoolId]}})},[schoolId,appearance,progress,updateSave,nav]);
  useEffect(()=>{heading.current?.focus()},[progress.phase,progress.training.currentQuestionIndex,progress.qualifier.currentQuestionIndex]);
  useEffect(()=>{
    if(progress.phase!=='training'||feedback!=='selecting')return;
    const first=tq.findIndex(q=>!progress.training.correctlyCompletedQuestionIds.includes(q.id));
    if(first>=0&&first!==progress.training.currentQuestionIndex)updateSave({derivativeLeague:{...progress,training:{...progress.training,currentQuestionIndex:first}}});
  },[progress,feedback,tq,updateSave]);
  if(!schoolId||!appearance||!school||!opponent||!opponentId)return null;

  const patch=(p:Partial<typeof progress>)=>updateSave({derivativeLeague:{...progress,...p}});
  const phase=(next:typeof progress.phase)=>{setSelected(null);setFeedback('selecting');patch({phase:next})};
  function choosePreparation(choice:DerivativePreparation){
    const rewardId=`v010:preparation:${choice}`,already=progress.awardedRewardIds.includes(rewardId),item=PREP_ITEM[choice];
    updateSave({
      knowledge:save.knowledge+(already?0:choice==='independent'?2:choice==='mina'?1:0),
      energy:save.energy+(already?0:choice==='independent'?-1:0), social:save.social+(already?0:choice==='team'?1:0), confidence:save.confidence+(already?0:choice==='team'?1:0),
      relationships:{...save.relationships,friendMina:save.relationships.friendMina+(already?0:choice==='mina'?1:0)},
      inventory:already||save.inventory.includes(item)?save.inventory:[...save.inventory,item],
      derivativeLeague:{...progress,preparationChoice:choice,preparationStep:'intro',preparationDecision:null,cartStep:null,cartAnswer:null,phase:'preparation-scene',awardedRewardIds:already?progress.awardedRewardIds:[...progress.awardedRewardIds,rewardId]},
    });
  }
  function submitTraining(){
    const index=progress.training.currentQuestionIndex,q=tq[index];if(selected===null||feedback!=='selecting')return;
    if(selected!==q.correct){playSfx('incorrect-answer');updateSave({derivativeLeague:{...progress,training:{...progress.training,attemptCounts:{...progress.training.attemptCounts,[q.id]:(progress.training.attemptCounts[q.id]??0)+1}}}});setFeedback('incorrect');return}
    playSfx('correct-answer');const earns=!progress.training.rewardedQuestionIds.includes(q.id);
    updateSave({knowledge:save.knowledge+(earns?1:0),derivativeLeague:{...progress,training:{...progress.training,correctlyCompletedQuestionIds:progress.training.correctlyCompletedQuestionIds.includes(q.id)?progress.training.correctlyCompletedQuestionIds:[...progress.training.correctlyCompletedQuestionIds,q.id],rewardedQuestionIds:earns?[...progress.training.rewardedQuestionIds,q.id]:progress.training.rewardedQuestionIds}}});setFeedback('correct');
  }
  function nextTraining(){const i=progress.training.currentQuestionIndex;if(i===3){patch({phase:'qualifier',training:{...progress.training,currentQuestionIndex:3,completed:true}})}else{patch({training:{...progress.training,currentQuestionIndex:i+1}});setSelected(null);setFeedback('selecting')}}
  function submitQualifier(){
    const i=progress.qualifier.currentQuestionIndex,q=qq[i];if(selected===null)return;if(i===5&&!confirming){setConfirming(true);return}
    const answers={...progress.qualifier.answers,[q.id]:selected},submitted=progress.qualifier.submittedQuestionIds.includes(q.id)?progress.qualifier.submittedQuestionIds:[...progress.qualifier.submittedQuestionIds,q.id];
    if(i<5){updateSave({derivativeLeague:{...progress,qualifier:{...progress.qualifier,answers,submittedQuestionIds:submitted,currentQuestionIndex:i+1}}});setSelected(null);return}
    const score=qq.reduce((n,x)=>n+(answers[x.id]===x.correct?1:0),0),first=!progress.awardedRewardIds.includes('v010:qualifier-complete'),tier:LeagueTier=score>=5?'standout':score>=3?'strong':'developing',points=score>=5?3:score>=3?2:1;
    const ids=[...progress.awardedRewardIds];if(first)ids.push('v010:qualifier-complete','v010:style-token-complete','v010:league-points');if(first&&score>=5)ids.push('v010:style-token-standout');
    updateSave({styleTokens:save.styleTokens+(first?1+(score>=5?1:0):0),derivativeLeague:{...progress,phase:'results',performanceTier:tier,leaguePoints:first?points:progress.leaguePoints,awardedRewardIds:ids,qualifier:{...progress.qualifier,answers,submittedQuestionIds:submitted,currentQuestionIndex:5,score,bestScore:Math.max(progress.qualifier.bestScore,score),completed:true}}});setConfirming(false);setSelected(null);
  }
  function retake(){updateSave({derivativeLeague:{...progress,phase:'qualifier',qualifier:{...progress.qualifier,currentQuestionIndex:0,answers:{},submittedQuestionIds:[],score:0,completed:false,attempt:progress.qualifier.attempt+1}}});setSelected(null)}
  const top=<nav className="story__topnav"><button className="story__nav-btn" onClick={()=>nav('/home')}>{copy.home}</button><span className="story__topnav-title">{copy.title}</span><button className="story__nav-btn" onClick={()=>nav('/')}>{t.navMenu}</button></nav>;
  const backgroundSrc=progress.phase==='aftermath'||progress.phase==='teaser'
    ? ASSET_MANIFEST.backgroundScenes['after-school-cafe']!
    : progress.phase==='preparation-scene'||progress.phase==='cart-practice'||progress.phase==='training'||progress.phase==='qualifier'
      ? resolveSchoolClassroomBackground(schoolId)
      : ASSET_MANIFEST.backgroundScenes['school-campus-courtyard']!;
  let content:React.ReactNode;
  if(progress.phase==='announcement')content=<><h1 ref={heading} tabIndex={-1}>{copy.announcement}</h1><div className="league-school"><img src={SCHOOL_CRESTS[schoolId]} alt=""/><h2>{schoolName}</h2></div><p>{firstWeekLeagueCallback(save.firstTerm.firstWeekChoice,save.firstTerm.returnedActivity,locale)}</p><p>{copy.announcements[schoolId]}</p><Button onClick={()=>phase('opponent')}>{copy.continue}</Button></>;
  else if(progress.phase==='opponent')content=<><h1 ref={heading} tabIndex={-1}>{copy.opponent}</h1><div className="league-versus"><School schoolId={schoolId} name={schoolName}/><b aria-label={COMMON_COPY[locale].versus}>{COMMON_COPY[locale].versus}</b><School schoolId={opponentId} name={opponentName}/></div><p>{copy.opponentReveal.replace('{school}',schoolName).replace('{opponent}',opponentName)}</p><p>{arabic ? `يواجه فريقك ${opponentName} في ستة أسئلة تحدد النتيجة الأولى ونقاط الدوري.` : translate("Your school team will compete against {value1}. The six-question qualifier sets the opening League result and determines your first League points.", {value1: opponentName})}</p><Button onClick={()=>phase('preparation')}>{copy.continue}</Button></>;
  else if(progress.phase==='preparation')content=<><h1 ref={heading} tabIndex={-1}>{copy.prepare}</h1><div className="league-preparations">{PREPARATIONS.map(x=><button key={x} onClick={()=>choosePreparation(x)}><img src={ITEM_CATALOG[PREP_ITEM[x] as keyof typeof ITEM_CATALOG].art} alt=""/><strong>{copy.approaches[x].label}</strong><span>{copy.approaches[x].detail}</span></button>)}</div></>;
  else if(progress.phase==='preparation-scene'){
    const prep=progress.preparationChoice??'independent',step=progress.preparationStep??'intro';
    if(prep==='independent'){
      const scene=leagueScenes(locale).preparations.independent;
      content=<><h1 ref={heading} tabIndex={-1}>{scene.title}</h1>{step==='intro'?<>{scene.intro.map(x=><p key={x}>{x}</p>)}<div className="league-scene-actions">{scene.choices.map((x,i)=><Button key={x} variant={i?'secondary':undefined} onClick={()=>patch({preparationStep:'result',preparationDecision:i===0?'change-over-time':`independent-wrong-${i}`})}>{x}</Button>)}</div></>:<><p>{progress.preparationDecision==='change-over-time'?scene.result:arabic ? AR_LEAGUE.independentRetry : translate("That calculation does not compare both changes. You check the log again and use (20 − 8) ÷ (6 − 2) = 3 metres per second.")}</p><Button onClick={()=>patch({phase:'cart-practice',cartStep:'question'})}>{arabic ? AR_LEAGUE.toCart : locale === 'zh-CN' ? '继续小车练习' : translate("Continue to cart practice")}</Button></>}</>;
    }else if(prep==='mina'){
      const scene=leagueScenes(locale).preparations.mina;
      if(step==='intro')content=<><h1 ref={heading} tabIndex={-1}>{scene.title}</h1>{scene.intro.map(x=><p key={x}>{x}</p>)}<div className="league-scene-actions">{scene.choices.map((x,i)=><Button key={x} variant={i?'secondary':undefined} onClick={()=>patch({preparationStep:'reasoning',preparationDecision:i===0?'rate':'change'})}>{x}</Button>)}</div></>;
      else if(step==='reasoning')content=<><h1 ref={heading} tabIndex={-1}>{scene.title}</h1><p>{arabic ? AR_LEAGUE.why : locale === 'zh-CN' ? '你怎么解释自己的选择？' : translate("How do you explain your choice?")}</p><div className="league-scene-actions">{scene.reasoning.map(x=><Button key={x} variant="secondary" onClick={()=>patch({preparationStep:'response'})}>{x}</Button>)}</div></>;
      else content=<><h1 ref={heading} tabIndex={-1}>{scene.title}</h1><p>{scene.responses[progress.preparationDecision==='rate'?'rate':'change']}</p><Button onClick={()=>patch({phase:'cart-practice',cartStep:'question'})}>{arabic ? AR_LEAGUE.toCart : locale === 'zh-CN' ? '继续小车练习' : translate("Continue to cart practice")}</Button></>;
    }else{
      const scene=leagueScenes(locale).preparations.team;
      if(step==='intro')content=<><h1 ref={heading} tabIndex={-1}>{scene.title}</h1>{scene.intro.map(x=><p key={x}>{x}</p>)}<Button onClick={()=>patch({preparationStep:'measures'})}>{arabic ? AR_LEAGUE.askTeam : locale === 'zh-CN' ? '问问每位队友测了什么' : translate("Ask what each teammate measured")}</Button></>;
      else if(step==='measures')content=<><h1 ref={heading} tabIndex={-1}>{scene.title}</h1><p>{arabic ? AR_LEAGUE.teamQuestion : locale === 'zh-CN' ? '请在练习表上填写：小车在 4 秒内从 8 米移到 20 米，平均速度是多少？' : translate("What average velocity should go on the practice sheet for the move from 8 m to 20 m in 4 seconds?")}</p>{scene.measures.map(x=><p key={x}>{x}</p>)}<div className="league-scene-actions">{scene.choices.map((x,i)=><Button key={x} variant="secondary" onClick={()=>patch({preparationStep:'result',preparationDecision:i===0?'rate':'change'})}>{x}</Button>)}</div></>;
      else content=<><h1 ref={heading} tabIndex={-1}>{scene.title}</h1><p>{progress.preparationDecision==='rate'?scene.result:arabic ? AR_LEAGUE.teamRetry : translate("The team checks the question again. Twelve metres is the total change; the sheet asks for average change per second, so everyone records 3 metres per second.")}</p><Button onClick={()=>patch({phase:'cart-practice',cartStep:'question'})}>{arabic ? AR_LEAGUE.toCart : locale === 'zh-CN' ? '继续小车练习' : translate("Continue to cart practice")}</Button></>;
    }
  }
  else if(progress.phase==='cart-practice'){
    const prep=progress.preparationChoice??'independent',step=progress.cartStep??'question',scene=leagueScenes(locale).cart;
    if(step==='question')content=<><h1 ref={heading} tabIndex={-1}>{scene.title}</h1><p>{scene.routeDialogue[prep]}</p><p>{scene.setup}</p><h2>{scene.prompt}</h2><div className="league-scene-actions">{scene.choices.map((x,i)=><Button key={x} variant={i?'secondary':undefined} onClick={()=>patch({cartStep:i===0?'wrong':'result',cartAnswer:i===0?6:8})}>{x}</Button>)}</div></>;
    else if(step==='wrong')content=<><h1 ref={heading} tabIndex={-1}>{scene.title}</h1><p>{scene.wrong}</p><div className="league-scene-actions"><Button onClick={()=>patch({cartStep:'question'})}>{scene.wrongChoices[0]}</Button><Button variant="secondary" onClick={()=>patch({cartStep:'explanation'})}>{scene.wrongChoices[1]}</Button></div></>;
    else if(step==='explanation')content=<><h1 ref={heading} tabIndex={-1}>{scene.title}</h1><p>{scene.explanation}</p><Button onClick={()=>patch({cartStep:'result',cartAnswer:8})}>{arabic ? AR_LEAGUE.record : locale === 'zh-CN' ? '记录每秒 8 米' : translate("Record 8 m/s")}</Button></>;
    else content=<><h1 ref={heading} tabIndex={-1}>{scene.title}</h1><p>{scene.result}</p><Button onClick={()=>phase('training')}>{scene.continue}</Button></>;
  }
  else if(progress.phase==='training'){
    const i=progress.training.currentQuestionIndex,q=tq[i],prep=progress.preparationChoice??'independent';content=<><header className="league-question-head"><span>{copy.question} {ltr(`${i+1}/4`)}</span><h1 ref={heading} tabIndex={-1}>{copy.training}</h1></header><p className="limits-disclaimer">{copy.original}</p><p>{copy.approaches[prep].dialogue}</p><Question q={q} selected={selected} setSelected={setSelected} disabled={feedback!=='selecting'}/>{feedback!=='selecting'&&<div className={`challenge__feedback challenge__feedback--${feedback}`} role="status"><strong>{feedback==='correct'?copy.correct:locale === 'en' ? translate("Incorrect") : copy.incorrect}</strong><p><MathText value={q.explanation}/></p><small><b>{copy.hint}:</b> {q.id === 'dl-train-product' ? (arabic ? AR_LEAGUE.productHint : locale === 'zh-CN' ? '每次只对一个因子求导，保留另一个因子。' : translate("Differentiate one factor at a time and keep the other factor in each term.")) : copy.approaches[prep].hint}</small></div>}<div className="challenge__actions">{feedback==='selecting'&&<Button audioCue={false} disabled={selected===null} onClick={submitTraining}>{copy.submit}</Button>}{feedback==='incorrect'&&<Button onClick={()=>{setSelected(null);setFeedback('selecting')}}>{copy.tryAgain}</Button>}{feedback==='correct'&&<Button onClick={nextTraining}>{locale === 'en' ? (i === tq.length - 1 ? translate("Enter qualifier") : translate("Next question")) : copy.next}</Button>}</div></>;
  }else if(progress.phase==='qualifier'){
    const i=progress.qualifier.currentQuestionIndex,q=qq[i],prep=progress.preparationChoice??'independent';content=<><header className="league-question-head"><span>{copy.question} {ltr(`${i+1}/6`)}</span><h1 ref={heading} tabIndex={-1}>{copy.qualifier}</h1></header><p className="limits-disclaimer">{copy.original}</p><p>{locale === 'en' ? translate("Each submitted answer is recorded. Results appear after you submit question six.") : locale === 'zh-CN' ? '每次提交都会记录答案。提交第六题后公布结果。' : copy.qualifierIntro} {i===0 && copy.approaches[prep].intro}</p><Question q={q} selected={selected} setSelected={setSelected} disabled={false}/><div className="challenge__actions"><Button audioCue="ui-activate" disabled={selected===null} onClick={submitQualifier}>{locale === 'en' ? (i===5 ? translate("Review final submission") : translate("Record answer and continue")) : locale === 'zh-CN' ? (i===5 ? '检查最后一次提交' : '记录答案并继续') : i===5?copy.finish:copy.submit}</Button></div>{confirming&&<div className="league-modal" role="dialog" aria-modal="true"><div><h2>{copy.confirmTitle}</h2><p>{copy.confirmText}</p><Button variant="secondary" onClick={()=>setConfirming(false)}>{copy.cancel}</Button><Button audioCue="ui-activate" onClick={submitQualifier}>{copy.confirm}</Button></div></div>}</>;
  }else if(progress.phase==='results'){
    const tier=(progress.performanceTier??'developing') as Exclude<LeagueTier,null>;content=<><h1 ref={heading} tabIndex={-1}>{copy.results}</h1><div className="league-versus league-versus--result"><School schoolId={schoolId} name={schoolName}/><div className="league-score"><strong>{locale === 'en' ? translate("{value1} of {value2} correct", {value1: progress.qualifier.score, value2: qq.length}) : `${progress.qualifier.score}/${qq.length} · ${copy.correct}`}</strong><span>{copy.tiers[tier]}</span></div><School schoolId={opponentId} name={opponentName}/></div><p>{copy.tierMessages[tier]}</p><dl className="league-result-list"><div><dt>{copy.best}</dt><dd>{progress.qualifier.bestScore}/6</dd></div><div><dt>{copy.points}</dt><dd>{progress.leaguePoints}</dd></div><div><dt>{copy.attempt}</dt><dd>{progress.qualifier.attempt===1?copy.firstAttempt:`${copy.retake} ${progress.qualifier.attempt}`}</dd></div><div><dt><img src={ASSET_MANIFEST.uiIcons['style-token']} alt=""/>{copy.token}</dt><dd>{save.styleTokens}</dd></div></dl><div className="league-explanations">{qq.map((q,i)=>{
      const answer = progress.qualifier.answers[q.id];
      const status = answer === undefined ? translate('— Unanswered') : answer === q.correct ? `✓ ${copy.correct}` : (`× ${COMMON_COPY[locale].incorrect}`);
      return <details key={q.id}><summary>{copy.question} {i+1} · {status}</summary><p>{q.prompt}</p>{answer !== undefined && <p>{COMMON_COPY[locale].yourAnswer} — {q.options[answer]}</p>}<p>{COMMON_COPY[locale].correctAnswer} — {q.options[q.correct]}</p><p><MathText value={q.explanation}/></p></details>;
    })}</div><div className="challenge__actions"><Button variant="secondary" onClick={retake}>{copy.replay}</Button><Button onClick={()=>phase('aftermath')}>{copy.continue}</Button></div></>;
  }else if(progress.phase==='aftermath'){content=<LeagueWaterReview progress={progress.rematch} preferGraph={save.showcase.role === 'graph' || (!save.showcase.role && save.firstTerm.minaWorksheet?.method === 'graph')} patch={rematch=>patch({rematch:{...progress.rematch,...rematch}})} finish={()=>{patch({completed:true});nav('/study')}}/>}
  else content=<><img className="league-token-large" src={ASSET_MANIFEST.uiIcons['style-token']} alt=""/><h1 ref={heading} tabIndex={-1}>{copy.invitation}</h1><p>{copy.teaser}</p><Button onClick={()=>{patch({completed:true});nav('/showcase')}}>{t.homeNavStory}</Button></>;
  return <main className="league-screen" style={{ "--league-stage-image": `url(${backgroundSrc})` } as React.CSSProperties} dir={locale==='ar'?'rtl':undefined}><StoryBackground src={backgroundSrc}/>{top}<div className={`league-cast${progress.phase === "aftermath" ? " league-cast--pair" : ""} league-cast--player-left`}><img className={look.facesRight ? "league-player" : "league-player campus-cast-mirror"} src={player || undefined} alt=""/>{progress.phase==='aftermath'&&<img className="league-mina" src={mina} alt=""/>}</div><section className="league-panel"><AppearanceNotice art={playerArt}/>{content}</section></main>;
}

function School({schoolId,name}:{schoolId:SchoolId;name:string}){const school=getSchoolById(schoolId)!;return <div className="league-school" style={{'--school-accent':school.themeColor} as React.CSSProperties}><img src={SCHOOL_CRESTS[schoolId]} alt=""/><strong>{name}</strong></div>}
function Question({q,selected,setSelected,disabled}:{q:{id:string;prompt:string;options:string[]};selected:number|null;setSelected:(i:number)=>void;disabled:boolean}){return <><section className="challenge__question"><h2><MathText value={q.prompt}/></h2></section><fieldset className="challenge__answers" disabled={disabled}>{q.options.map((x,i)=><label key={x} className={`challenge__answer${selected===i?' challenge__answer--selected':''}`}><input type="radio" name={q.id} checked={selected===i} onChange={()=>setSelected(i)}/><span><MathText value={x}/></span></label>)}</fieldset></>}

function MathText({value}: {value: string}) {
  const {locale} = useLocale();
  return locale === 'ar' && !/\p{Script=Arabic}/u.test(value)
    ? <bdi dir="ltr">{value}</bdi> : value;
}
