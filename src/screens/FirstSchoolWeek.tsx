import { FIRST_WEEK_REST } from '../data/firstWeekRestCopy';
import { COMMON_COPY } from '../i18n/copy';
import { useDyedCasualSpriteResult } from '../hooks/useDyedCasualSprite';
import AppearanceNotice from '../components/AppearanceNotice';
import { resolveCampusLook } from '../data/campusLook';
import { CampusExploreEntry } from '../components/CampusExploration';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AR_WEEK, ltr } from '../data/arabicScenes';
import { ROOM_COPY } from '../data/room12';
import Button from '../components/Button';
import DialogueArrows from '../components/DialogueArrows';
import ClubRehearsal from '../components/ClubRehearsal';
import MinaWorksheet from '../components/MinaWorksheet';
import DialoguePanel from '../components/DialoguePanel';
import StoryBackground from '../components/StoryBackground';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import { FIRST_TERM_COPY, FIRST_TERM_STAT_COPY } from '../data/firstTerm';
import { UNIFORM_FIT_DETAIL } from '../data/uniformFitCopy';
import { ORIENTATION_COPY } from '../data/orientation';
import { ENTRANCE_COPY } from '../data/entranceSeason';
import { LIMITS_LAB_COPY } from '../data/limitsLab';
import { AR_FOLLOW_UP, FIRST_WEEK_ROUTE_COPY } from '../data/firstWeekRoutes';
import { leagueCopy } from '../data/derivativeLeague';
import { ASSET_MANIFEST, resolveSchoolClassroomBackground } from '../data/assetManifest';
import { FRIEND_MINA_TEEN_UNIFORM_LISTENING_SPRITES_FACE_RIGHT, SCHOOL_CRESTS, TEACHER_RIVERA_SPRITES_FACE_RIGHT } from '../data/sprites';
import { getSchoolById } from '../data/schools';
import type { FirstWeekChoice, SchoolId } from '../types/save';
import type { LocaleCode } from '../i18n/types';

const SKIP_LAB:Record<LocaleCode,string>={en:'Skip for now',es:'Omitir por ahora',fr:'Passer pour le moment',de:'Vorerst überspringen','pt-BR':'Pular por enquanto',hi:'अभी छोड़ें',ko:'지금은 건너뛰기',ja:'今はスキップ','zh-CN':'暂时跳过','zh-TW':'暫時跳過',ar:'التخطي الآن'};

const rewards: Record<FirstWeekChoice, { knowledge?: number; social?: number; energy?: number; confidence?: number }> = {
  'study-circle': { knowledge: 1, social: 1 },
  'chosen-activity': { social: 1, confidence: 1 },
  restore: { energy: 2 },
};

export default function FirstSchoolWeek() {
  const { save, updateSave } = useSaveContext();
  const { locale, t } = useLocale();
  const nav = useNavigate();
  const copy = FIRST_TERM_COPY[locale];
  const statCopy = FIRST_TERM_STAT_COPY[locale];
  const arabic = locale === 'ar';
  const routes = arabic ? AR_FOLLOW_UP : FIRST_WEEK_ROUTE_COPY;
  const rest = FIRST_WEEK_REST[locale];
  const friday = rest.friday;
  const room = ROOM_COPY[locale];
  const progress = save.firstTerm;
  const [reviewRoomPrompt, setReviewRoomPrompt] = useState(false);
  const schoolId = (save.entranceSeason.selectedSchool ?? save.schoolId) as SchoolId | null;
  const school = schoolId ? getSchoolById(schoolId) : undefined;
  const appearance = save.character?.appearanceId;

  useEffect(() => {
    if (!school || !appearance) nav('/home', { replace: true });
  }, [school, appearance, nav]);

  useEffect(() => {
    if (progress.phase === 'limits-lab' && save.studyProgress.limitsLab.moduleCompleted) {
      updateSave({ firstTerm: { ...progress, phase: 'choice' } });
    }
  }, [progress, save.studyProgress.limitsLab.moduleCompleted, updateSave]);

  const atHome = progress.phase === 'route' && progress.firstWeekChoice === 'restore' && progress.routeStep !== 'morning';
  const look = resolveCampusLook(save);
  const playerArt = useDyedCasualSpriteResult(look.src, save);
  const sprite = playerArt.src;
  if (!school || !appearance || !schoolId) return null;

  const currentSchool = school;
  const schoolName = t[`schoolName_${currentSchool.id}` as keyof typeof t] as string;
  const fit = save.orientation.uniformFit ?? 'relaxed';
  const orientationCopy = ORIENTATION_COPY[locale];
  const activityLabels = save.orientation.selectedActivities.map(activity => orientationCopy.activities[activity].label);
  const choices: [string, string, string] = [
    `${copy.choices[0]} (${ltr('+1')} ${t.homeStatKnowledge} · ${ltr('+1')} ${t.homeStatSocial})`,
    `${copy.choices[1]}${activityLabels.length ? `: ${activityLabels.join(' · ')}` : ''} (${ltr('+1')} ${t.homeStatSocial} · ${ltr('+1')} ${statCopy.confidence})`,
    `${copy.choices[2]} (${ltr('+2')} ${statCopy.energy})`,
  ];
  const choiceIds: FirstWeekChoice[] = ['study-circle', 'chosen-activity', 'restore'];

  function patch(next: Partial<typeof progress>) {
    updateSave({ firstTerm: { ...progress, ...next } });
  }

  async function issueUniform() {
    if (playerArt.status !== 'ready') return;
    const token = `uniform:${schoolId}`;
    updateSave({
      wardrobe: save.wardrobe.includes(token) ? save.wardrobe : [...save.wardrobe, token],
      firstTerm: { ...progress, started: true, uniformIssued: true, phase: 'morning' },
    });
  }

  function choose(choice: FirstWeekChoice) {
    const rewardId = `first-week:${choice}`;
    const alreadyRewarded = progress.rewardedChoiceIds.includes(rewardId);
    const reward = rewards[choice];
    updateSave({
      knowledge: save.knowledge + (alreadyRewarded ? 0 : reward.knowledge ?? 0),
      social: save.social + (alreadyRewarded ? 0 : reward.social ?? 0),
      energy: save.energy + (alreadyRewarded ? 0 : reward.energy ?? 0),
      confidence: save.confidence + (alreadyRewarded ? 0 : reward.confidence ?? 0),
      firstTerm: {
        ...progress,
        firstWeekChoice: choice,
        routeStep: choice === 'chosen-activity' ? 'choose-activity' : 'intro',
        routeDecision: null,
        returnedActivity: null,
        rewardedChoiceIds: alreadyRewarded ? progress.rewardedChoiceIds : [...progress.rewardedChoiceIds, rewardId],
        phase: 'route',
      },
    });
  }
  function skipLab(){patch({phase:'choice'});}

  function routeContent() {
    const route = progress.firstWeekChoice;
    const step = progress.routeStep ?? 'intro';
    if (route === 'study-circle') {
      const scene = routes.study;
      if (step === 'intro') return <><h1>{scene.title}</h1>{scene.intro.map(line=><p key={line}>{line}</p>)}<div className="first-week-choices"><Button onClick={()=>patch({routeStep:'result',routeDecision:'average-3'})}>{scene.choices[0]}</Button><Button variant="secondary" onClick={()=>patch({routeStep:'retry',routeDecision:'twenty'})}>{scene.choices[1]}</Button></div></>;
      if (step === 'retry') return <><h1>{scene.title}</h1>{scene.retry.map(line=><p key={line}>{line}</p>)}<Button onClick={()=>patch({routeStep:'result',routeDecision:'average-3'})}>{COMMON_COPY[locale].retry}: {scene.choices[0]}</Button></>;
      return <><h1>{scene.title}</h1>{scene.result.map(line=><p key={line}>{line}</p>)}<Button onClick={()=>patch({phase:'reflection'})}>{friday}</Button></>;
    }
    if (route === 'chosen-activity') {
      const available = save.orientation.selectedActivities.length ? save.orientation.selectedActivities : ['club-fair' as const];
      if (step === 'choose-activity') return <><h1>{routes.activity.title}</h1><p>{routes.activity.choose}</p><div className="first-week-choices">{available.map(activity=><Button key={activity} variant="secondary" onClick={()=>patch({routeStep:'intro',returnedActivity:activity})}>{orientationCopy.activities[activity].label}</Button>)}</div></>;
      const activity = progress.returnedActivity ?? available[0];
      const scene = routes.activity.scenes[activity];
      if (step === 'intro') return <><h1>{orientationCopy.activities[activity].label}</h1>{scene.intro.map(line=><p key={line}>{line}</p>)}<div className="first-week-choices">{scene.choices.map((label,index)=><Button key={label} variant={index ? 'secondary' : undefined} onClick={()=>patch({routeStep:'result',routeDecision:activity==='club-fair'?(index?'walk':'move'):activity==='ap-preview'?(index?'explain':'draw'):(index?'shortcut':'map')})}>{label}</Button>)}</div></>;
      const results = scene.results as unknown as Record<string, readonly string[]>;
      const result = results[progress.routeDecision ?? ''] ?? Object.values(results)[0];
      return <><h1>{orientationCopy.activities[activity].label}</h1>{result.map(line=><p key={line}>{line}</p>)}<Button onClick={()=>patch({phase:'reflection'})}>{friday}</Button></>;
    }
    const cover = progress.routeDecision === 'cover';
    if (step === 'intro') return <><h1>{rest.title}</h1><p>{rest.introBag}</p><p>{rest.introTired}</p><div className="first-week-choices"><Button onClick={()=>patch({routeStep:'reply',routeDecision:'cover'})}>{rest.askCover}</Button><Button variant="secondary" onClick={()=>patch({routeStep:'reply',routeDecision:'tomorrow'})}>{rest.offerTomorrow}</Button></div></>;
    if (step === 'reply') return <><h1>{rest.title}</h1><p>{cover ? rest.replyCover : rest.replyTomorrow}</p><Button onClick={()=>patch({routeStep:'morning'})}>{rest.nextMorning}</Button></>;
    return <><h1>{rest.morningTitle}</h1><p>{cover ? rest.morningCover : rest.morningTomorrow}</p><Button onClick={()=>patch({phase:'reflection'})}>{friday}</Button></>;
  }

  function content() {
    switch (progress.phase) {
      case 'uniform':
        return <><h1>{orientationCopy.uniformTitle}</h1><p>{copy.uniform}</p><div className="uniform-fit-summary"><strong>{orientationCopy.fits[fit]}</strong><p>{UNIFORM_FIT_DETAIL[locale][fit]}</p></div><div className="first-week-uniform-actions"><Button disabled={playerArt.status !== 'ready'} onClick={issueUniform}>{copy.continue}</Button></div></>;
      case 'morning':
        return <><div className="orientation-school" style={{ '--school-accent': currentSchool.themeColor } as React.CSSProperties}><img src={SCHOOL_CRESTS[currentSchool.id as SchoolId]} alt=""/><div><h1>{schoolName}</h1><p>{copy.mornings[currentSchool.id as SchoolId]}</p></div></div><Button onClick={() => patch({ phase: 'limits-lab' })}>{copy.classroom}</Button></>;
      case 'limits-lab':
        return <><h1>{LIMITS_LAB_COPY[locale].title}</h1><p>{copy.lab}</p><p>{schoolName} · {room.classroom}</p><DialoguePanel speakerName={t.storySpeaker_teacherRivera}><p>{room.teacher}</p></DialoguePanel><div className="challenge__actions"><Button onClick={() => nav('/study/limits-lab?from=story', { state: { from: '/first-week' } })}>{copy.classroom}</Button><Button variant="secondary" onClick={skipLab}>{SKIP_LAB[locale]}</Button></div></>;
      case 'choice':
        if (!progress.firstWeekChoice && !progress.studyRoomFound) {
          const route = progress.studyRoomRoute;
          const clue = route === 'map' ? room.mapClue : room.deskClue;
          return <>
            <h1>{room.title}</h1>
            <p>{room.courtyard}</p>
            <DialoguePanel speakerName={t.storySpeaker_friendMina} actions={<DialogueArrows back={route && !reviewRoomPrompt ? () => setReviewRoomPrompt(true) : undefined} next={reviewRoomPrompt ? () => setReviewRoomPrompt(false) : undefined}/>}>
              <p>{route && !reviewRoomPrompt ? clue : room.prompt}</p>
            </DialoguePanel>
            {reviewRoomPrompt ? null : route ? <Button onClick={() => patch({studyRoomFound:true})}>{room.enter}</Button> : <div className="first-week-choices">
              <Button onClick={() => {patch({studyRoomRoute:'map'});}}>{room.map}</Button>
              <Button onClick={() => {patch({studyRoomRoute:'desk'});}}>{room.desk}</Button>
            </div>}
          </>;
        }
        if (!progress.firstWeekChoice && progress.minaWorksheet?.step !== 'finished') {
          return <MinaWorksheet progress={progress} saveWorksheet={minaWorksheet => patch({ minaWorksheet })}/>;
        }
        return <><h1>{copy.choice}</h1>{progress.studyRoomFound && <p>{room.pack}</p>}<div className="first-week-choices">{choices.map((label, index) => <Button className="first-week-choice" variant="secondary" key={label} onClick={() => choose(choiceIds[index])}>{label}</Button>)}</div></>;
      case 'route': return routeContent();
      case 'reflection': {
        const chosen = progress.firstWeekChoice ? choices[choiceIds.indexOf(progress.firstWeekChoice)] : null;
        const activityCallback: Record<string,string> = {
          move: 'Moving the arrow immediately sent the next visitors straight to the club table.',
          walk: 'Walking the route first revealed why the arrow was confusing from the doorway.',
          draw: 'Your labeled sketch made the practice graph usable without guesswork.',
          explain: 'Your explanation gave the mentor the labels the next group needed.',
          map: 'Your marked route helped the next student reach the library without doubling back.',
          shortcut: 'The verified shortcut gave the next visitor one clear turn to the library.',
        };
        const callback = progress.firstWeekChoice === 'study-circle' ? 'The corrected fundraiser sign now reads “Average: 3 tickets per minute.”' : progress.firstWeekChoice === 'chosen-activity' ? activityCallback[progress.routeDecision ?? ''] ?? 'Your orientation follow-up made the route clearer for the next visitor.' : progress.routeDecision === 'cover' ? rest.reflectionCover : rest.reflectionTomorrow;
        const restored = progress.firstWeekChoice !== 'study-circle' && progress.firstWeekChoice !== 'chosen-activity';
        const arabicReflection = progress.firstWeekChoice === 'study-circle' ? AR_WEEK.reflection.study
          : AR_WEEK.reflection[progress.routeDecision as keyof typeof AR_WEEK.reflection] ?? AR_WEEK.reflection.activity;
        return <><h1>{copy.reflection}</h1><p className="first-week-callback">{arabic && !restored ? arabicReflection : callback}</p>{progress.studyRoomFound && <p><strong>{t.storySpeaker_friendMina}</strong> {progress.studyRoomRoute === 'map' ? rest.room14Map : rest.room14Desk}</p>}<ul className="orientation-summary"><li>{schoolName}: {copy.mornings[currentSchool.id as SchoolId]}</li><li>{save.entranceSeason.childhoodCallback === 'play' ? orientationCopy.childPlay : orientationCopy.childStudy}</li><li>{orientationCopy.prep}{save.entranceSeason.preparationPath ? ` — ${ENTRANCE_COPY[locale].prepLabels[save.entranceSeason.preparationPath]}` : ''}</li><li>{orientationCopy.planner}: {activityLabels.join(' · ')}</li><li>{LIMITS_LAB_COPY[locale].title}: {ltr(`${save.studyProgress.limitsLab.correctlyCompletedQuestionIds.length}/8`)}</li>{chosen && <li>{chosen}</li>}</ul><Button onClick={() => patch({ phase: 'rehearsal' })}>{copy.continue}</Button></>;
      }
      case 'rehearsal':
        return <ClubRehearsal progress={progress.rehearsal} save={rehearsal => patch({ rehearsal })} finish={() => {
          patch({ phase: 'complete', completed: true });
          nav('/derivative-league');
        }}/>;
      case 'complete':
        return <><h1>{copy.title}</h1><p>{leagueCopy(locale).title}</p><Button onClick={() => nav('/derivative-league')}>{leagueCopy(locale).title}</Button></>;
    }
  }

  const routeBackground = progress.phase === 'rehearsal' ? ASSET_MANIFEST.backgroundScenes['ap-learning-center'] : progress.phase === 'choice' && progress.studyRoomFound ? resolveSchoolClassroomBackground(schoolId) : progress.phase === 'route' && progress.firstWeekChoice === 'study-circle' ? ASSET_MANIFEST.backgroundScenes['school-library-study'] : progress.phase === 'route' && progress.returnedActivity === 'club-fair' ? ASSET_MANIFEST.backgroundScenes['school-club-fair'] : progress.phase === 'route' && progress.returnedActivity === 'ap-preview' ? ASSET_MANIFEST.backgroundScenes['ap-learning-center'] : ASSET_MANIFEST.backgroundScenes['school-campus-courtyard'];
  const showTeacher = progress.phase === 'limits-lab';
  const showMina = progress.phase === 'rehearsal' || progress.phase === 'choice' || (progress.phase === 'reflection' && progress.studyRoomFound) || progress.phase === 'route' && (progress.firstWeekChoice === 'study-circle' || progress.firstWeekChoice === 'restore' && !atHome);
  const background = atHome ? ASSET_MANIFEST.backgroundScenes['childhood-home']! : showTeacher ? resolveSchoolClassroomBackground(schoolId) : routeBackground!;
  return <main className={`orientation-screen orientation-framed first-week${atHome ? ' first-week--at-home' : ''}`} dir={locale === 'ar' ? 'rtl' : undefined}><StoryBackground key={background} src={background}/><nav className="story__topnav"><button className="story__nav-btn" onClick={() => nav('/home')}>{t.navHome}</button><span>{copy.title}</span><CampusExploreEntry storyBreak/><button className="story__nav-btn" onClick={() => nav('/')}>{t.navMenu}</button></nav><div className={`orientation-stage${(showMina || showTeacher) ? " orientation-stage--pair" : ""}${showTeacher || showMina && progress.phase === 'choice' && progress.studyRoomFound ? ' first-week-classroom-cast' : ''}`}><img className={`first-week-player first-week-player--faces-right${look.facesRight ? "" : " campus-cast-mirror"}`} src={sprite} alt=""/>{showTeacher && <img className="first-week-teacher campus-cast-mirror" src={TEACHER_RIVERA_SPRITES_FACE_RIGHT.explaining.replace("/npc/", "/framed-cast/")} alt=""/>}{showMina&&<img className="first-week-mina campus-cast-mirror" src={FRIEND_MINA_TEEN_UNIFORM_LISTENING_SPRITES_FACE_RIGHT[schoolId].replace("/npc/", "/framed-cast/")} alt=""/>}</div><section className="orientation-panel" aria-label={progress.studyRoomFound && progress.phase === 'choice' ? room.worksheet : copy.title} tabIndex={0}><AppearanceNotice art={playerArt}/>{content()}</section></main>;
}
