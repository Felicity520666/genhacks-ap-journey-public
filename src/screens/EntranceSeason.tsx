import { ROOM_COPY } from '../data/room12';
import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import StoryBackground, { preloadImage } from '../components/StoryBackground';
import { resolveChildhoodBeat } from './Story';
import { StoryIllustration } from '../components/StoryIllustrations';
import { CONTINUITY_ART } from '../data/storyContinuityArt';
import EntranceTimeJump from '../components/EntranceTimeJump';
import { AGE_INTERTITLE } from '../components/SceneFade';
import { OPEN_HOUSE_BEATS, OPEN_HOUSE_LETTER } from '../data/openHouseLetter';
import DialoguePanel from '../components/DialoguePanel';
import ChoiceButton from '../components/ChoiceButton';
import Button from '../components/Button';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { ADMISSION_THRESHOLDS, ENTRANCE_COPY, ENTRANCE_QUESTIONS, localizeEntranceQuestion, offersForScore } from '../data/entranceSeason';
import type { LocaleCode } from '../i18n/types';
import { getSchoolById } from '../data/schools';
import { getTutorSpiritById } from '../data/tutorSpirits';
import type { AppearanceId, EntranceAssessmentProgress, PreparationPath, SaveGame, SchoolId } from '../types/save';
import { StoryStage } from '../components/CharacterStage';
import { useAudio } from '../audio/AudioContext';
import { ORIENTATION_COPY } from '../data/orientation';
import DialogueArrows, { type DialogueBeat } from '../components/DialogueArrows';

const BACKGROUNDS = {
  letter: '/assets/backgrounds/bg_childhood_living_room_v001.webp',
  mina: ASSET_MANIFEST.backgroundScenes['after-school-cafe'],
  'club-fair': ASSET_MANIFEST.backgroundScenes['school-club-fair'],
  'open-day': ASSET_MANIFEST.backgroundScenes['school-campus-courtyard'],
  assessment: ASSET_MANIFEST.backgroundScenes['entrance-exam-hall'],
  results: ASSET_MANIFEST.backgroundScenes['school-campus-courtyard'],
  teaser: ASSET_MANIFEST.backgroundScenes['school-campus-courtyard'],
} as const;
const LIBRARY_STUDY_ART: Record<AppearanceId, string> = {
  childF01: CONTINUITY_ART + 'seated-f01.webp',
  childF02: CONTINUITY_ART + 'seated-f02.webp',
  childM01: CONTINUITY_ART + 'seated-m01.webp',
  childM02: CONTINUITY_ART + 'seated-m02.webp',
};
const OPEN_DAY_ACTION:Record<LocaleCode,string>={en:'Continue to the school open day',es:'Continuar a la jornada de escuelas',fr:'Continuer vers la journée portes ouvertes',de:'Weiter zum Tag der offenen Tür','pt-BR':'Continuar para o dia de visita',hi:'स्कूल ओपन डे पर जाएँ',ko:'학교 공개 행사로 이동',ja:'学校説明会へ進む','zh-CN':'前往学校开放日','zh-TW':'前往學校開放日',ar:'المتابعة إلى اليوم المفتوح للمدارس'};
const BEGIN_ASSESSMENT:Record<LocaleCode,string>={en:'Begin assessment',es:'Comenzar evaluación',fr:'Commencer l’évaluation',de:'Test beginnen','pt-BR':'Iniciar avaliação',hi:'आकलन शुरू करें',ko:'평가 시작',ja:'評価を始める','zh-CN':'开始评估','zh-TW':'開始評估',ar:'بدء التقييم'};

export default function EntranceSeason() {
  const { save, updateSave } = useSaveContext();
  const { locale, t } = useLocale();
  const navigate = useNavigate();
  const location = useLocation();
  const [history, setHistory] = useState<DialogueBeat[]>(() => location.state?.dialogueHistory ?? []);
  const [rewind, setRewind] = useState(0);
  const { playSfx } = useAudio();
  const copy = ENTRANCE_COPY[locale];
  const entrance = save.entranceSeason;
  const [line, setLine] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState('');
  const phase = entrance.phase;
  const [showAgeCard, setShowAgeCard] = useState(() => phase === 'letter');
  const finishAgeCard = useCallback(() => setShowAgeCard(false), []);
  const timeJump = phase === 'letter' && showAgeCard;
  const appearanceId = save.character?.appearanceId ?? 'childF01';
  const libraryArtwork = LIBRARY_STUDY_ART[appearanceId];

  useEffect(() => { setLine(0); setSelected(null); setFeedback(''); }, [phase, entrance.preparationPath, entrance.assessment.attempt]);
  const background = phase === 'preparation'
    ? entrance.preparationPath === 'library' ? libraryArtwork
      : entrance.preparationPath === 'mina' ? BACKGROUNDS.mina : BACKGROUNDS.letter
    : phase === 'selection' ? BACKGROUNDS.results : BACKGROUNDS[phase];
  useEffect(() => { if (background) void preloadImage(background); }, [background]);
  useEffect(() => {
    if (!entrance.preparationPath && (phase === 'letter' || phase === 'preparation')) {
      void preloadImage(libraryArtwork);
    }
  }, [entrance.preparationPath, libraryArtwork, phase]);

  function entranceDialogue(phase: typeof entrance.phase, preparationPath: PreparationPath | null) {
    if (phase === 'letter') return OPEN_HOUSE_BEATS.map(beat => OPEN_HOUSE_LETTER[locale][beat]);
    if (phase === 'preparation' && !preparationPath) return [copy.letter[copy.letter.length - 1] ?? ''];
    if (phase === 'preparation' && preparationPath) return copy.prepOutcome[preparationPath];
    if (phase === 'open-day') return [...copy.openDay, copy.ready];
    if (phase === 'teaser' && entrance.selectedSchool) {
      const school = getSchoolById(entrance.selectedSchool); const spirit = school ? getTutorSpiritById(school.tutorSpiritId) : undefined;
      return copy.teaser(school ? (t[`schoolName_${school.id}` as keyof typeof t] as string) : entrance.selectedSchool, spirit ? (t[`tutorName_${spirit.id}` as keyof typeof t] as string) : '');
    }
    return [];
  }
  const dialogue = entranceDialogue(phase, entrance.preparationPath);

  function patchEntrance(patch: Partial<typeof entrance>, extra: Partial<SaveGame> = {}) { updateSave({ ...extra, entranceSeason: { ...entrance, ...patch } }); }
  const letterBeat = phase === 'letter' ? OPEN_HOUSE_BEATS[line] : undefined;
  const nodeId = letterBeat ?? (phase === 'preparation' && entrance.preparationPath === 'mina' ? 'v007-preparation-mina' : 'v007-entrance');
  const letterSpeaker = (beat: string | undefined) => beat === 'reply' ? t.storySpeaker_you
    : beat === 'invitation' || beat === 'preparation' ? t.storySpeaker_mom : '';
  const speaker = letterSpeaker(letterBeat);
  const previous = rewind ? history[history.length - rewind] : undefined;
  const childhood = previous && !previous.entrance ? resolveChildhoodBeat(previous.nodeId, previous.lineIndex, {locale,t}, save) : undefined;
  const reviewedLetter = previous?.entrance?.phase === 'letter'
    ? OPEN_HOUSE_BEATS.find(beat => beat === previous.nodeId) : undefined;
  const reviewedLine = reviewedLetter ? OPEN_HOUSE_LETTER[locale][reviewedLetter]
    : previous?.entrance ? entranceDialogue(previous.entrance.phase, previous.entrance.preparationPath)[previous.lineIndex] : previous && childhood?.lines[previous.lineIndex];
  const reviewedSpeaker = previous?.entrance ? letterSpeaker(reviewedLetter) : childhood?.speakerName;
  function remember() { setHistory(beats => [...beats, { line: dialogue[line], speaker, nodeId, lineIndex: line, background, entrance: {phase, preparationPath: entrance.preparationPath} }]); }
  function advanceDialogue() {
    playSfx('dialogue-advance');
    if (rewind) { setRewind(rewind - 1); return; }
    remember();
    setLine(line + 1);
  }
  function choosePreparation(path: PreparationPath) {
    remember();
    const rewarded = entrance.rewardedPreparationPaths.includes(path);
    const extra: Partial<SaveGame> = {};
    if (!rewarded && path === 'library') { extra.knowledge = save.knowledge + 2; extra.energy = Math.max(0, save.energy - 1); }
    if (!rewarded && path === 'mina') { extra.knowledge = save.knowledge + 1; extra.relationships = { ...save.relationships, friendMina: save.relationships.friendMina + 1 }; }
    if (!rewarded && path === 'club-fair') { extra.energy = save.energy + 1; extra.confidence = save.confidence + 1; }
    patchEntrance({ phase:'preparation', preparationPath:path, libraryPreparation:path==='library', minaPreparation:path==='mina', clubFairVisited:path==='club-fair', rewardedPreparationPaths: rewarded ? entrance.rewardedPreparationPaths : [...entrance.rewardedPreparationPaths,path] }, extra);
  }
  function beginAssessment() { patchEntrance({ phase:'assessment' }); }
  function restartAssessment() {
    const a=entrance.assessment;
    patchEntrance({ phase:'assessment', assessment:{ currentQuestionIndex:0, answers:{}, submittedQuestionIds:[], correctCount:0, bestScore:a.bestScore, usedHint:false, completed:false, attempt:a.attempt+1 } });
  }

  if (phase === 'assessment') return <Assessment locale={locale} copy={copy} save={save} updateSave={updateSave} selected={selected} setSelected={setSelected} feedback={feedback} setFeedback={setFeedback}/>;
  if (phase === 'results') return <Results copy={copy} save={save} retake={restartAssessment} compare={()=>{patchEntrance({phase:'selection'}); navigate('/schools');}}/>;

  const showPrepChoices = !rewind && !entrance.preparationPath && (phase==='preparation' || phase==='letter') && line===dialogue.length-1;
  const prepDone = !rewind && phase==='preparation' && !!entrance.preparationPath && line===dialogue.length-1;
  const openDayDone = !rewind && phase==='open-day' && line===dialogue.length-1;
  const hasParkIntro = save.completedChoices.includes('choice-park-ask') || save.completedChoices.includes('choice-park-track');
  const displayedEntrance = previous ? previous.entrance : { phase, preparationPath: entrance.preparationPath };
  const showingLibraryStudy = displayedEntrance?.phase === 'preparation' && displayedEntrance.preparationPath === 'library';
  const displayedBackground = showingLibraryStudy ? libraryArtwork : previous?.background ?? background;
  return <>
  <div className="screen screen--story story-scene--entrance" role="main" inert={timeJump}>
    {displayedBackground && (
      <StoryBackground key={showingLibraryStudy ? 'library-study' : 'entrance'} src={displayedBackground}/>
    )}
    <nav className="story__topnav"><button className="story__nav-btn" onClick={()=>navigate('/home')}>{t.navHome}</button><span className="story__topnav-title">{copy.title}</span><button className="story__nav-btn" onClick={()=>navigate('/')}>{t.navMenu}</button></nav>
    <div className="story__scene-label">{copy.title}</div>
    <div className="story__stage story__stage--entrance" data-entrance-staging={showingLibraryStudy ? 'seated-study' : undefined}>
      {previous && !previous.entrance && <StoryIllustration nodeId={previous.nodeId} lineIndex={previous.lineIndex} parkIntro={hasParkIntro}/>}
      {!showingLibraryStudy && <StoryStage nodeId={previous && !previous.entrance ? previous.nodeId : displayedEntrance?.phase === 'letter' ? 'v007-entrance-letter' : previous?.nodeId ?? nodeId} lineIndex={previous?.lineIndex ?? line} appearanceId={appearanceId} stageLabel={copy.title} parkIntro={hasParkIntro}/>}
    </div>
    <div className="story__bottom"><DialoguePanel speakerName={reviewedSpeaker ?? speaker} actions={<DialogueArrows back={history.length > rewind ? () => setRewind(rewind + 1) : undefined} next={rewind || line < dialogue.length - 1 ? advanceDialogue : undefined}/>}><p className="story__line">{reviewedLine ?? dialogue[line]}</p></DialoguePanel>
    {showPrepChoices && <div className="story__choices">{(['library','mina','club-fair'] as PreparationPath[]).map(p=><ChoiceButton key={p} label={copy.prepLabels[p]} onClick={()=>choosePreparation(p)}/>)}</div>}
    {prepDone && <div className="entrance__reward" role="status">{copy.prepConsequences[entrance.preparationPath!]}</div>}
    {prepDone && <div className="entrance__action entrance__story-action"><ChoiceButton variant="end" label={OPEN_DAY_ACTION[locale]} onClick={()=>{remember();patchEntrance({phase:'open-day'});}}/></div>}
    {openDayDone && <div className="entrance__action entrance__story-action"><ChoiceButton variant="end" label={BEGIN_ASSESSMENT[locale]} onClick={beginAssessment}/></div>}
    {!rewind&&phase==='teaser'&&line===dialogue.length-1&&<div className="entrance__action entrance__story-action"><ChoiceButton variant="end" label={ORIENTATION_COPY[locale].startChapter} onClick={()=>navigate('/orientation')}/></div>}
    </div>
  </div>
  {timeJump && <EntranceTimeJump title={AGE_INTERTITLE[locale]} destination={BACKGROUNDS.letter} onComplete={finishAgeCard}/>}
  </>;
}

function Assessment({locale,copy,save,updateSave,selected,setSelected,feedback,setFeedback}:{locale:LocaleCode;copy:(typeof ENTRANCE_COPY)[keyof typeof ENTRANCE_COPY];save:SaveGame;updateSave:(p:Partial<SaveGame>)=>void;selected:string|null;setSelected:(s:string|null)=>void;feedback:string;setFeedback:(s:string)=>void}) {
  const { playSfx } = useAudio();
  const a=save.entranceSeason.assessment; const q=ENTRANCE_QUESTIONS[a.currentQuestionIndex]; const text=localizeEntranceQuestion(q,locale); const submitted=a.submittedQuestionIds.includes(q.id); const path=save.entranceSeason.preparationPath;
  function setAssessment(next:EntranceAssessmentProgress){updateSave({entranceSeason:{...save.entranceSeason,assessment:next}})}
  function submit(){if(selected===null||submitted)return;if(a.currentQuestionIndex===ENTRANCE_QUESTIONS.length-1&&!window.confirm(FINAL_CONFIRM[locale]))return;const correct=Number(selected)===q.correct;playSfx(correct?'correct-answer':'incorrect-answer');setFeedback(ANSWER_RECORDED[locale]);setAssessment({...a,answers:{...a.answers,[q.id]:selected},submittedQuestionIds:[...a.submittedQuestionIds,q.id],correctCount:a.correctCount+(correct?1:0)});}
  function next(){if(a.currentQuestionIndex<ENTRANCE_QUESTIONS.length-1){setAssessment({...a,currentQuestionIndex:a.currentQuestionIndex+1});setSelected(null);setFeedback('');return;}const best=Math.max(a.bestScore,a.correctCount);updateSave({entranceSeason:{...save.entranceSeason,phase:'results',assessment:{...a,bestScore:best,completed:true},admissionOffers:offersForScore(best)}})}
  function hint(){setAssessment({...a,usedHint:true});setFeedback(path==='mina'?`Mina: ${text.hint}`:text.hint)}
  return <main className="entrance-assessment" style={{'--entrance-bg':`url(${ASSET_MANIFEST.backgroundScenes['entrance-exam-hall']})`} as React.CSSProperties}><section className="assessment-card"><header><p>{copy.originalLabel}</p><h1>{copy.progress(a.currentQuestionIndex+1)}</h1></header><h2>{text.prompt}</h2><div className="assessment-options" role="radiogroup">{text.options.map((o,i)=><button key={o} role="radio" aria-checked={(submitted ? String(a.answers[q.id]) : selected)===String(i)} disabled={submitted} className={selected===String(i)?'is-selected':''} onClick={()=>setSelected(String(i))}>{o}</button>)}</div><div className="assessment-actions">{path&&<Button variant="secondary" onClick={hint} disabled={submitted}>{copy.hint}</Button>}<Button audioCue={false} onClick={submit} disabled={selected===null||submitted}>{copy.submit}</Button></div>{feedback&&<p className="assessment-feedback" role="status">{feedback}</p>}{submitted&&<Button audioCue={a.currentQuestionIndex===ENTRANCE_QUESTIONS.length-1?false:undefined} onClick={next}>{a.currentQuestionIndex===ENTRANCE_QUESTIONS.length-1?copy.finish:copy.next}</Button>}</section></main>;
}

function Results({copy,save,retake,compare}:{copy:(typeof ENTRANCE_COPY)[keyof typeof ENTRANCE_COPY];save:SaveGame;retake:()=>void;compare:()=>void}){const e=save.entranceSeason;const {t,locale}=useLocale();return <main className="entrance-results" style={{'--entrance-bg':`url(${ASSET_MANIFEST.backgroundScenes['school-campus-courtyard']})`} as React.CSSProperties}><section className="results-card"><img src={ASSET_MANIFEST.uiIcons['entrance-exam-pass']} alt=""/><h1>{copy.results}</h1><p>{ROOM_COPY[locale].score.replace("{score}", String(e.assessment.correctCount)).replace("{total}", String(ENTRANCE_QUESTIONS.length))}</p><p>{copy.best}: <strong>{e.assessment.bestScore}/{ENTRANCE_QUESTIONS.length}</strong></p><p>{copy.chosenPath}: {e.preparationPath&&copy.prepLabels[e.preparationPath]}</p><h2>{copy.offers}</h2><ul>{(Object.entries(ADMISSION_THRESHOLDS) as [SchoolId,number][]).map(([id,n])=><li key={id}>{t[`schoolName_${id}` as keyof typeof t] as string}: {e.assessment.bestScore>=n?'✓':copy.needs(n)}</li>)}</ul><h2>{REVIEW_LABEL[locale]}</h2><ol className="assessment-review">{ENTRANCE_QUESTIONS.map(q=>{const text=localizeEntranceQuestion(q,locale);return <li key={q.id}><strong>{text.prompt}</strong><p>{text.explanation}</p></li>})}</ol><div className="results-actions"><Button variant="secondary" onClick={retake}>{copy.retake}</Button><Button onClick={compare}>{copy.compare}</Button></div></section></main>}

const FINAL_CONFIRM:Record<LocaleCode,string>={en:'Submit your final answer and finish the scored attempt?',es:'¿Enviar la respuesta final y terminar el intento puntuado?',fr:'Envoyer la dernière réponse et terminer la tentative notée ?',de:'Letzte Antwort abgeben und den gewerteten Versuch beenden?','pt-BR':'Enviar a resposta final e concluir a tentativa avaliada?',hi:'अंतिम उत्तर जमा करके स्कोर वाला प्रयास पूरा करें?',ko:'마지막 답을 제출하고 채점 시도를 마칠까요?',ja:'最後の回答を提出して採点を終了しますか？','zh-CN':'提交最后答案并结束本次计分作答吗？','zh-TW':'提交最後答案並結束本次計分作答嗎？',ar:'هل تريد إرسال الإجابة الأخيرة وإنهاء المحاولة المحتسبة؟'};
const ANSWER_RECORDED:Record<LocaleCode,string>={en:'Answer recorded. Correct answers will appear in the review after the assessment.',es:'Respuesta registrada. Las respuestas correctas aparecerán en la revisión final.',fr:'Réponse enregistrée. Les bonnes réponses apparaîtront dans le bilan final.',de:'Antwort gespeichert. Die richtigen Antworten erscheinen in der Auswertung.','pt-BR':'Resposta registrada. As respostas corretas aparecerão na revisão final.',hi:'उत्तर दर्ज हुआ। सही उत्तर अंत की समीक्षा में दिखेंगे।',ko:'답이 저장되었습니다. 정답은 평가 후 복습에서 확인할 수 있습니다.',ja:'回答を記録しました。正解は終了後の復習に表示されます。','zh-CN':'答案已记录。正确答案将在评估后的复习中显示。','zh-TW':'答案已記錄。正確答案將在評估後的複習中顯示。',ar:'سُجلت الإجابة. ستظهر الإجابات الصحيحة في المراجعة بعد التقييم.'};
const REVIEW_LABEL:Record<LocaleCode,string>={en:'Educational review',es:'Revisión educativa',fr:'Bilan pédagogique',de:'Lernauswertung','pt-BR':'Revisão educativa',hi:'शैक्षिक समीक्षा',ko:'학습 복습',ja:'学習レビュー','zh-CN':'学习复习','zh-TW':'學習複習',ar:'مراجعة تعليمية'};
