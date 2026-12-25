import { useGameTranslation } from '../i18n/useGameTranslation';
import { STUDY_DESK_COPY } from '../data/studyDesk/copy';
import { LOCAL_DUEL_COPY } from '../data/localDuelCopy';
import { COMMON_COPY } from '../i18n/copy';
import { useNavigate } from 'react-router-dom';
import Layout from '../components/Layout';
import Button from '../components/Button';
import TutorLessons from '../components/TutorLessons';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { STUDY_COPY } from '../data/studyContent';
import { UI_V0061_ASSETS } from '../data/sprites';
import { AP_CALCULUS_AB_UNITS, COLLEGE_BOARD_RESOURCES } from '../data/apCurriculum';
import { RATE_DETECTIVE_QUESTIONS } from '../data/rateDetectiveQuestions';
import { LIMITS_LAB_COPY } from '../data/limitsLab';
import { AP_PRACTICE_RESOURCES } from '../data/apPractice/resources';
import { UNIT_VIDEO_LESSONS, VIDEO_UI } from '../data/videoLibrary';

export default function StudyHub() {
  const translate = useGameTranslation();

  const navigate = useNavigate();
  const { locale } = useLocale();
  const { save } = useSaveContext();
  const copy = STUDY_COPY[locale];
  const desk = STUDY_DESK_COPY[locale];
  const progress = save.studyProgress.rateDetective;
  const completedCount = progress.correctlyCompletedQuestionIds.filter((id) => RATE_DETECTIVE_QUESTIONS.some((q) => q.id === id)).length;
  const status = progress.moduleCompleted ? copy.completed : completedCount > 0 ? `${completedCount}/6 — ${copy.inProgress}` : '0/6';
  const action = progress.moduleCompleted ? copy.replay : completedCount > 0 ? copy.resume : copy.start;
  const limits = save.studyProgress.limitsLab;
  const limitsCopy = LIMITS_LAB_COPY[locale];
  const limitsCount = limits.correctlyCompletedQuestionIds.length;
  const limitsStatus = limits.moduleCompleted ? `8/8 — ${limitsCopy.complete}` : limitsCount > 0 ? `${limitsCount}/8 — ${limitsCopy.progress}` : '0/8';
  const limitsAction = limits.moduleCompleted ? limitsCopy.replay : limitsCount > 0 ? limitsCopy.resume : limitsCopy.start;
  const videoUi=VIDEO_UI[locale];

  return (
    <Layout showHomeNav showMenuNav title={copy.hubTitle}>
      <div className="screen screen--study" style={{ '--study-bg': `url(${ASSET_MANIFEST.backgroundScenes['ap-learning-center']})` } as React.CSSProperties}>
        <div className="study__surface">
          <header className="study__header"><h1>{copy.hubTitle}</h1><p>{copy.hubIntro}</p></header>
          <div className="study-tool-actions">
            <Button onClick={() => navigate('/study/desk')}>{desk.desk}</Button>
            <Button variant="secondary" onClick={() => navigate('/study/desk?view=exam')}>{desk.exam}</Button>
            <Button variant="secondary" onClick={() => navigate('/study/resources')}>{desk.room}</Button>
            <Button variant="secondary" onClick={() => navigate('/review')}>{desk.review}</Button>
          </div>
          <TutorLessons/>
          <section className="study__video-entry" aria-labelledby="video-lessons-title">
            <div><h2 id="video-lessons-title">{videoUi.library}</h2><p>{videoUi.libraryIntro}</p></div>
            <Button onClick={() => navigate('/study/videos')}>{videoUi.library}</Button>
          </section>
          <section className="study__progress" aria-label={copy.progress}>
            <strong>{copy.progress}</strong>
            <span className="study__stat"><img src={UI_V0061_ASSETS.statKnowledge} alt="" aria-hidden="true" />{copy.knowledge}: {save.knowledge}</span>
            <span>{copy.moduleTitle}: {status}</span>
          </section>

          <section className="study__section" aria-labelledby="foundations-title">
            <h2 id="foundations-title">{copy.foundations}</h2>
            <article className="study__module study__module--available">
              <div><h3>{copy.moduleTitle}</h3><p>{copy.moduleDescription}</p><span className="study__status">{status}</span></div>
              <div className="study__module-actions"><Button onClick={() => navigate('/study/rate-detective')}>{action}</Button></div>
            </article>
            <article className="study__module study__module--available">
              <div><h3>{limitsCopy.title}</h3><p>{limitsCopy.original}</p><span className="study__status">{limitsStatus}</span></div>
              <div className="study__module-actions"><Button onClick={() => navigate('/study/limits-lab')}>{limitsAction}</Button></div>
            </article>
          </section>

          <section className="study__section" aria-labelledby="roadmap-title">
            <div className="study__section-heading"><div><h2 id="roadmap-title">{copy.roadmap}</h2><p>{copy.roadmapIntro}</p></div></div>
            <ol className="study__roadmap">
              {AP_CALCULUS_AB_UNITS.map((unit) => {
                const unitCopy = unit.copy[locale];
                return <li className="study__unit" key={unit.id}>
                  <div className="study__unit-icon" aria-hidden="true"><img src={ASSET_MANIFEST.studyUnitIcons[unit.iconKey]} alt="" /></div>
                  <div className="study__unit-number">{copy.unitLabel} {unit.order}</div>
                  <div className="study__unit-copy"><h3>{unitCopy.title}</h3><p>{unitCopy.summary}</p></div>
                  <div className="study__unit-meta"><strong>{unit.examWeight}</strong><Button variant="secondary" onClick={() => navigate(`/study/ap-practice/${unit.order}`)}>{COMMON_COPY[locale].practice}</Button>{(()=>{const v=UNIT_VIDEO_LESSONS[unit.order-1];return <Button className="study__learn" variant="secondary" onClick={()=>navigate(`/study/videos#unit-${unit.order}`)} aria-label={`${videoUi.watch}: ${translate(v.title)}`}><span>{videoUi.watch}</span><small>{translate(v.topic)}</small></Button>})()}</div>
                </li>;
              })}
            </ol>
          </section>

          <section className="study__section" aria-labelledby="checkpoint-title">
            <h2 id="checkpoint-title">{translate("Mixed practice & friendly play")}</h2>
            <article className="study__module study__module--available"><div><h3>{translate("How Much Water Is in the Tank?")}</h3><p>{translate("Original five-point guided response: connect signed area, accumulated volume, and an absolute maximum, then try new data.")}</p><span className="study__status">{save.studyProgress.tankChallenge.phase==='first'?COMMON_COPY[locale].notStarted:save.studyProgress.tankChallenge.phase==='complete'?copy.completed:copy.resume}</span></div><Button onClick={() => navigate('/study/tank-challenge')}>{save.studyProgress.tankChallenge.phase==='first'?copy.start:copy.resume}</Button></article>
            <article className="study__module study__module--available"><div><h3>{translate("Second Attempt")}</h3><p>{translate("Diagnose a common misconception, read targeted feedback, then transfer the idea to a new question with different data.")}</p><span className="study__status">{save.studyProgress.secondAttempt.lessonId ? translate("{value1}/3 — Resume available", {value1: save.studyProgress.secondAttempt.answers.length}) : translate("Three lessons")}</span></div><Button onClick={() => navigate('/study/second-attempt')}>{save.studyProgress.secondAttempt.lessonId?copy.resume:copy.start}</Button></article>
            <article className="study__module study__module--available"><div><h3>{translate("10-question Mixed Checkpoint")}</h3><p>{translate("An original eight-unit checkpoint with ten questions, locked responses, and a review at the end.")}</p></div><Button onClick={() => navigate('/study/ap-practice?mode=checkpoint')}>{translate("Start checkpoint")}</Button></article>
            <article className="study__module study__module--available"><div><h3>{LOCAL_DUEL_COPY[locale].title}</h3><p>{LOCAL_DUEL_COPY[locale].intro}</p></div><Button onClick={() => navigate('/study/local-duel')}>{LOCAL_DUEL_COPY[locale].start}</Button></article>
            <article className="study__module study__module--available"><div><h3>{translate("Interschool Calculus League")}</h3><p>{translate("Create a private room for a five-round Duel or three-round cooperative Graph ↔ Equation Relay. Requires the optional room server.")}</p></div><Button onClick={() => navigate('/study/league')}>{translate("Open League rooms")}</Button></article>
          </section>

          <aside className="study__resources" aria-label={copy.officialResources}>
            <strong>{copy.officialResources}</strong>
            <a href={COLLEGE_BOARD_RESOURCES.course} target="_blank" rel="noreferrer">{copy.courseOverview}</a>
            <a href="https://myap.collegeboard.org/" target="_blank" rel="noreferrer">{videoUi.classroom} — {videoUi.signIn}</a>
            <a href="https://apcentral.collegeboard.org/courses/ap-calculus-ab/exam/past-exam-questions" target="_blank" rel="noreferrer">{translate("Released FRQs and scoring guidelines — AP Central")}</a>
            <a href={COLLEGE_BOARD_RESOURCES.releasedQuestions} target="_blank" rel="noreferrer">{copy.releasedQuestions}</a>
            {AP_PRACTICE_RESOURCES.map(resource => <a key={resource.href} href={resource.href} target="_blank" rel="noreferrer">{translate(resource.label)}</a>)}
          </aside>
        </div>
      </div>
    </Layout>
  );
}
