import './OrientationContinuity.css';
import { campusTourBackground } from '../data/campusTour';
import { COUNT_COPY, fill } from '../i18n/copy';
import { useDyedCasualSpriteResult } from '../hooks/useDyedCasualSprite';
import { resolveCampusLook } from '../data/campusLook';
import { CampusExploreEntry } from '../components/CampusExploration';
import AppearanceNotice from '../components/AppearanceNotice';
import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import CampusTour from '../components/CampusTour';
import { CAMPUS_TOUR_COPY } from '../data/campusTour';
import Button from '../components/Button';
import ChoiceButton from '../components/ChoiceButton';
import StoryBackground from '../components/StoryBackground';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import { UNIFORM_FIT_DETAIL } from '../data/uniformFitCopy';
import { ORIENTATION_COPY } from '../data/orientation';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { SCHOOL_CRESTS } from '../data/sprites';
import { getSchoolById } from '../data/schools';
import { getTutorSpiritById } from '../data/tutorSpirits';
import type { OrientationActivity, SaveGame, SchoolId, UniformFit } from '../types/save';

const ACTIVITIES:OrientationActivity[]=['ap-preview','club-fair','campus-help'];
const BACKGROUND:Record<string,string>={transition:ASSET_MANIFEST.backgroundScenes['school-campus-courtyard']!,arrival:ASSET_MANIFEST.backgroundScenes['school-campus-courtyard']!,briefing:ASSET_MANIFEST.backgroundScenes['school-campus-courtyard']!,planner:ASSET_MANIFEST.backgroundScenes['school-campus-courtyard']!,'ap-preview':ASSET_MANIFEST.backgroundScenes['ap-learning-center']!,'club-fair':ASSET_MANIFEST.backgroundScenes['school-club-fair']!,'campus-help':ASSET_MANIFEST.backgroundScenes['school-campus-courtyard']!,uniform:ASSET_MANIFEST.backgroundScenes['school-campus-courtyard']!,reflection:ASSET_MANIFEST.backgroundScenes['school-campus-courtyard']!,complete:ASSET_MANIFEST.backgroundScenes['school-campus-courtyard']!};

export default function OrientationWeek(){
 const {save,updateSave}=useSaveContext();const {locale,t}=useLocale();const copy=ORIENTATION_COPY[locale];const navigate=useNavigate();const o=save.orientation;
 const location = useLocation();
 const homeReplay = o.phase === 'complete' && location.state?.replayTour === true;
 const [tourOpen, setTourOpen] = useState(homeReplay);
 const resume = useRef<HTMLHeadingElement>(null);
 const restoreFocus = useRef(false);
 useEffect(() => {
  if (!tourOpen && restoreFocus.current) {
    resume.current?.focus();
    restoreFocus.current = false;
  }
 }, [tourOpen, o.phase]);
 const tourCopy = CAMPUS_TOUR_COPY[locale];
 const school=getSchoolById(save.entranceSeason.selectedSchool??save.schoolId??'');
 const tutor=school?getTutorSpiritById(school.tutorSpiritId):undefined;
 useEffect(()=>{if(!school)navigate('/schools',{replace:true})},[school,navigate]);

 const schoolName=school ? t[`schoolName_${school.id}` as keyof typeof t] as string : '';const tutorName=t[`tutorName_${tutor?.id}` as keyof typeof t] as string;
 const activity=o.selectedActivities[o.currentActivityIndex];const background=BACKGROUND[o.phase==='activity' && activity ? activity : o.phase];
 const look = resolveCampusLook(save);
 const schoolId = (school?.id ?? 'asterwave') as SchoolId;
 const courtyard = background === ASSET_MANIFEST.backgroundScenes['school-campus-courtyard'];
 const playerArt = useDyedCasualSpriteResult(look.src, save);
 const courtSprite = playerArt.src;
 if (!school) return null;
 const sceneArt = courtyard ? campusTourBackground(schoolId, 0) : background;
 const facesRight = look.facesRight;
 const patch=(orientation:Partial<typeof o>,extra:Partial<SaveGame>={})=>updateSave({...extra,orientation:{...o,...orientation}});
 function toggle(a:OrientationActivity){if(o.selectedActivities.includes(a))patch({selectedActivities:o.selectedActivities.filter(x=>x!==a)});else if(o.selectedActivities.length<2)patch({selectedActivities:[...o.selectedActivities,a]});}
 function arrive() {
  restoreFocus.current = true;
  updateSave(current => ({
    orientation: {...current.orientation, started: true, phase: 'arrival'},
    character: current.character?.ageStage === 'child' ? {...current.character, ageStage: 'teen'} : current.character,
  }));
 }
 function decide(value:string){if(!activity)return;const rewarded=o.rewardedActivities.includes(activity);const extra:Partial<SaveGame>={};if(!rewarded&&activity==='ap-preview'){extra.knowledge=save.knowledge+2;extra.energy=Math.max(0,save.energy-1)}if(!rewarded&&activity==='club-fair'){extra.confidence=save.confidence+1;extra.social=save.social+1}if(!rewarded&&activity==='campus-help'){extra.energy=save.energy+1;extra.confidence=save.confidence+1}const next=o.currentActivityIndex+1;patch({activityDecisions:{...o.activityDecisions,[activity]:value},rewardedActivities:rewarded?o.rewardedActivities:[...o.rewardedActivities,activity],currentActivityIndex:next,phase:next>=2?'uniform':'activity'},extra)}
 function chooseFit(fit:UniformFit){patch({uniformFit:fit,phase:'reflection'})}
 if (tourOpen) return <CampusTour school={schoolId} schoolName={schoolName} player={courtSprite} playerArt={playerArt} facesRight={facesRight} child={false} onExit={() => {
  if (homeReplay) {
    navigate('/home', { replace: true });
    return;
  }
  restoreFocus.current = true;
  if (o.phase === 'arrival') patch({phase:'briefing'});
  setTourOpen(false);
 }}/>;
 const tier=school.tier==='elite'?copy.tierElite:copy.tierStandard;
 const main=()=>{switch(o.phase){case'transition':return <><h1>{copy.title}</h1><div className="orientation-story-action"><ChoiceButton variant="end" label={copy.next} onClick={arrive}/></div></>;case'arrival':return <><div className="orientation-school" style={{'--school-accent':school.themeColor} as React.CSSProperties}><img src={SCHOOL_CRESTS[school.id]} alt=""/><div><h1 ref={resume} tabIndex={-1}>{schoolName}</h1><p>{copy.arrival(schoolName,tier,tutorName)}</p><p>{copy.schoolLine(schoolName)}</p></div></div><div className="orientation-story-action orientation-tour-actions"><Button onClick={() => setTourOpen(true)}>{tourCopy.title}</Button><Button variant="secondary" onClick={() => { restoreFocus.current = true; patch({phase:'briefing'}); }}>{tourCopy.skip}</Button></div></>;case'briefing':return <><h1 ref={resume} tabIndex={-1}>{copy.title}</h1><p>{copy.briefing}</p><div className="orientation-story-action"><ChoiceButton variant="end" label={copy.next} onClick={()=>patch({phase:'planner'})}/></div></>;case'planner':return <><h1>{copy.pickTwo}</h1><p role="status">{fill(COUNT_COPY[locale].selectedOf, {count: o.selectedActivities.length, total: 2})}</p><div className="orientation-planner">{ACTIVITIES.map(a=><button key={a} aria-pressed={o.selectedActivities.includes(a)} onClick={()=>toggle(a)}><strong>{copy.activities[a].label}</strong><span>{copy.activities[a].tradeoff}</span><em aria-hidden="true" className="orientation-choice-mark">{copy.selected}</em></button>)}</div><Button disabled={o.selectedActivities.length!==2} onClick={()=>patch({phase:'activity',currentActivityIndex:0})}>{copy.confirm}</Button></>;case'activity':return activity?<><h1>{copy.activities[activity].label}</h1><p>{copy.activities[activity].scene}</p><div className="story__choices">{copy.activities[activity].decisions.map((x,i)=><ChoiceButton key={x} label={x} onClick={()=>decide(String(i))}/>)}</div></>:null;case'uniform':return <><h1>{copy.uniformTitle}</h1><p>{copy.uniformText}</p><div className="story__choices">{(['tailored','relaxed'] as const).map(f => <div className="uniform-fit-option" key={f}><ChoiceButton label={copy.fits[f]} onClick={() => chooseFit(f)}/><p>{UNIFORM_FIT_DETAIL[locale][f]}</p></div>)}</div></>;case'reflection':return <><h1>{copy.reflection}</h1><ul className="orientation-summary"><li>{o.selectedActivities.map(a=>copy.activities[a].label).join(' · ')}</li><li>{save.entranceSeason.childhoodCallback==='play'?copy.childPlay:copy.childStudy}</li><li>{copy.prep}</li><li>{schoolName} · {copy.fits[o.uniformFit??'relaxed']}</li></ul><p>{copy.uniformLater}</p><Button onClick={()=>patch({phase:'complete',completed:true})}>{copy.next}</Button></>;case'complete':return <><h1 ref={resume} tabIndex={-1}>{copy.complete}</h1><p>{schoolName}</p><div className="orientation-complete-actions"><Button className="orientation-next-class" onClick={()=>navigate('/first-week')}>{copy.enterClass}</Button><Button variant="secondary" onClick={() => setTourOpen(true)}>{tourCopy.replay}</Button><CampusExploreEntry/></div></>}}
 return <main className={`orientation-screen orientation-framed${courtyard ? ' orientation-courtyard' : ''}${o.phase==='transition'?' orientation-screen--transition':''}${o.phase==='complete'?' orientation-screen--complete':''}`} data-bridge-stage={courtyard && schoolId === 'dawnbridge' && (o.phase === 'arrival' || o.phase === 'complete') ? 'dawnbridge' : undefined} dir={locale==='ar'?'rtl':undefined}>
  <StoryBackground src={sceneArt} fallback={courtyard ? background : undefined}/>
  <nav className="story__topnav">
   <button className="story__nav-btn" onClick={()=>navigate('/home')}>{t.navHome}</button>
   <span className="story__topnav-title">{copy.title}</span>
   <CampusExploreEntry pixelBreak/>
   <button className="story__nav-btn" onClick={()=>navigate('/')}>{t.navMenu}</button>
  </nav>
  <div className="orientation-framed__actor">
   <img className={!facesRight ? 'campus-cast-mirror' : undefined} src={courtSprite || undefined} alt="" draggable={false}/>
  </div>
  <section className="orientation-panel">
   <AppearanceNotice art={playerArt}/>
   {main()}
   {o.phase !== 'complete' && <div className="orientation-story-action"><CampusExploreEntry/></div>}
  </section>
 </main>
}
