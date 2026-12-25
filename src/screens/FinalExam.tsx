import OptionalAfterword from '../components/OptionalAfterword';
import { AFTERWORD_COPY } from '../data/afterword';
/// <reference lib="es2021.intl" />
import { Fragment, useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../components/Button';
import GuardianPortrait from '../components/GuardianPortrait';
import StoryBackground from '../components/StoryBackground';
import { FINAL_QUESTIONS, finalExamScore, finalSchoolStandings, type FinalExamProgress } from '../data/finalExam';
import { FINAL_EXAM_COPY, FINAL_PAPER_COPY, FINAL_QUESTION_COPY } from '../data/finalExamCopy';
import { FINAL_EPILOGUE_COPY } from '../data/finalEpilogueCopy';
import { GUARDIAN_COPY, GUARDIANS_PATH } from '../data/guardianCopy';
import { getTutorSpiritById } from '../data/tutorSpirits';
import { getSchoolById } from '../data/schools';
import { useSaveContext } from '../hooks/SaveContext';
import { COMMON_COPY, fill } from '../i18n/copy';
import { useLocale } from '../i18n/LocaleContext';
import type { SchoolId } from '../types/save';
import './FinalExam.css';

const backgrounds = {
  departure: '/assets/backgrounds/bg_school_campus_courtyard_v001.webp',
  bus: '/assets/backgrounds/bg_rainy_school_commute_v001.webp',
  arrival: '/assets/backgrounds/bg_math_competition_auditorium_v001.webp',
  exam: '/assets/backgrounds/bg_entrance_exam_hall_v001.webp',
  submitted: '/assets/backgrounds/bg_math_competition_auditorium_v001.webp',
  results: '/assets/backgrounds/bg_math_competition_auditorium_v001.webp',
  epilogue: '/assets/backgrounds/bg_school_library_study_v001.webp',
  complete: '/assets/backgrounds/bg_school_campus_courtyard_v001.webp',
};

function withMath(template: string, math: Record<string, string>) {
  return template.split(/\{(\w+)\}/).map((part, index) => index % 2
    ? <bdi key={index} dir="ltr">{math[part]}</bdi> : <Fragment key={index}>{part}</Fragment>);
}

export default function FinalExam() {
  const { save, updateSave } = useSaveContext();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { locale, t } = useLocale();
  const copy = FINAL_EXAM_COPY[locale];
  const paper = FINAL_PAPER_COPY[locale];
  const ending = FINAL_EPILOGUE_COPY[locale];
  const guardianCopy = GUARDIAN_COPY[locale];
  const questions = FINAL_QUESTION_COPY[locale];
  const common = COMMON_COPY[locale];
  const exam = save.finalExam;
  const reviewingResults = exam.phase === 'complete' && searchParams.get('view') === 'results';
  const scene = reviewingResults ? 'results' : exam.phase;
  const [checkingPaper, setCheckingPaper] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), [scene, exam.questionIndex, checkingPaper, searchParams]);

  const showingAfterword = exam.phase === 'complete' && searchParams.get('view') === 'afterword';
  const playerSchool = (save.entranceSeason.selectedSchool ?? save.schoolId) as SchoolId | null;
  const school = playerSchool ? getSchoolById(playerSchool) : undefined;
  if (!save.character || !save.prom.completed || !playerSchool || !school) {
    return <Navigate to={save.character ? '/home' : '/'} replace />;
  }
  const guardian = getTutorSpiritById(school.tutorSpiritId);
  const schoolName = (id: SchoolId) => t[`schoolName_${id}` as keyof typeof t];
  const number = new Intl.NumberFormat(locale);
  const decimal = new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const total = number.format(FINAL_QUESTIONS.length);
  if (showingAfterword) return <OptionalAfterword save={save} setStep={(afterwordStep, afterwordBeat) => updateSave(current => ({
    finalExam: { ...current.finalExam, afterwordStep, afterwordBeat },
  }))} close={() => setSearchParams({})}/>;

  const practiceQuestion = exam.reflection === 'practice'
    ? FINAL_QUESTIONS.find(question => exam.answers[question.id] !== question.correct)
      ?? FINAL_QUESTIONS[FINAL_QUESTIONS.length - 1]
    : null;
  const update = (changes: Partial<FinalExamProgress>) => updateSave(current => current.finalExam.phase === exam.phase
    ? { finalExam: { ...current.finalExam, ...changes } } : {});
  const action = (label: string, changes: Partial<FinalExamProgress>) => <Button onClick={() => update(changes)}>{label}</Button>;
  const title = (text: string) => <h1 ref={heading} tabIndex={-1}>{text}</h1>;
  const mina = (line: string) => <p><strong><bdi>{t.characterName_friendMina}</bdi></strong> {line}</p>;
  const option = (id: string) => {
    if (id === 'noLimit') return copy.noLimit;
    if (id === 'both') return withMath(copy.both, { first: 'x = −2', second: 'x = 1' });
    return <bdi dir="ltr">{id}</bdi>;
  };
  let content: ReactNode;

  if (exam.phase === 'departure') {
    content = <>
      {title(copy.departure)}
      <p>{copy.departureLine}</p>
      {mina(copy.invitation)}
      <div className="final-exam__actions">
        {action(copy.withMina, { phase: 'bus', busChoice: 'mina' })}
        {action(copy.quiet, { phase: 'bus', busChoice: 'quiet' })}
      </div>
    </>;
  } else if (exam.phase === 'bus') {
    content = <>
      {title(copy.bus)}
      <p>{copy.rain}</p>
      {exam.busChoice === 'mina' ? <>
        {mina(copy.showcase)}
        <p>{save.prom.branch === 'note' ? copy.note : copy.photo}</p>
      </> : <p>{copy.alone}</p>}
      {action(copy.getOff, { phase: 'arrival' })}
    </>;
  } else if (exam.phase === 'arrival') {
    content = <>
      {title(copy.arrival)}
      <p>{copy.schoolLine}</p>
      <p>{fill(copy.represents, { school: schoolName(playerSchool) })}</p>
      <p>{copy.rules}</p>
      {action(copy.sit, { phase: 'exam' })}
    </>;
  } else if (exam.phase === 'exam' && checkingPaper) {
    const answered = Object.keys(exam.answers).length;
    content = <>
      {title(paper.check)}
      <p>{fill(copy.answered, { count: number.format(answered), total })}</p>
      <ol className="final-exam__check-list">
        {FINAL_QUESTIONS.map((question, index) => {
          const selected = exam.answers[question.id];
          const questionLabel = fill(copy.question, { number: number.format(index + 1) });
          return <li key={question.id}>
            <span><strong>{questionLabel}</strong> {selected === undefined ? paper.unanswered : option(question.options[selected])}</span>
            <Button variant="secondary" onClick={() => {
              update({ questionIndex: index });
              setCheckingPaper(false);
            }}>{fill(paper.open, { number: number.format(index + 1) })}</Button>
          </li>;
        })}
      </ol>
      {answered === FINAL_QUESTIONS.length && <p>{copy.confirm}</p>}
      <div className="final-exam__actions">
        <Button variant="secondary" onClick={() => setCheckingPaper(false)}>{common.back}</Button>
        <Button disabled={answered !== FINAL_QUESTIONS.length} onClick={() => {
          updateSave(current => {
            if (current.finalExam.phase !== 'exam' || !FINAL_QUESTIONS.every(({ id }) => current.finalExam.answers[id] !== undefined)) return {};
            return { finalExam: { ...current.finalExam, phase: 'submitted' } };
          });
          setCheckingPaper(false);
        }}>{copy.handIn}</Button>
      </div>
    </>;
  } else if (exam.phase === 'exam') {
    const question = FINAL_QUESTIONS[exam.questionIndex];
    const answered = Object.keys(exam.answers).length;
    content = <>
      {title(copy.exam)}
      <p role="status">{fill(copy.answered, { count: number.format(answered), total })}</p>
      <div className="final-exam__questions" role="group" aria-label={copy.navigation}>
        {FINAL_QUESTIONS.map(({ id }, index) => {
          const recorded = exam.answers[id] !== undefined;
          return <Button key={id} variant="secondary"
            aria-current={index === exam.questionIndex ? 'step' : undefined}
            aria-label={fill(recorded ? copy.recorded : copy.question, { number: number.format(index + 1) })}
            onClick={() => update({ questionIndex: index })}>{number.format(index + 1)}{recorded ? ' ✓' : ''}</Button>;
        })}
      </div>
      <fieldset className="final-exam__answers">
        <legend>{withMath(questions[`${question.id}Prompt`], question.prompt)}</legend>
        {question.options.map((key, index) => <label key={key}>
          <input type="radio" name={question.id} checked={exam.answers[question.id] === index}
            onChange={() => updateSave(current => current.finalExam.phase === 'exam' ? {
              finalExam: {
                ...current.finalExam,
                answers: { ...current.finalExam.answers, [question.id]: index },
              },
            } : {})}/>
          <span>{option(key)}</span>
        </label>)}
      </fieldset>
      <div className="final-exam__actions">
        <Button variant="secondary" disabled={exam.questionIndex === 0} onClick={() => update({ questionIndex: exam.questionIndex - 1 })}>{copy.previous}</Button>
        {exam.questionIndex < FINAL_QUESTIONS.length - 1 && action(common.next, { questionIndex: exam.questionIndex + 1 })}
        <Button onClick={() => setCheckingPaper(true)}>{paper.check}</Button>
      </div>
    </>;
  } else if (scene === 'submitted') {
    content = <>
      {title(ending.submitted)}
      <p>{ending.hallway}</p>
      {mina(ending.afterMina)}
      <div className="final-exam__actions">
        {action(ending.waitForResults, { phase: 'results' })}
      </div>
    </>;
  } else if (scene === 'epilogue') {
    content = <>
      {title(ending.epilogue)}
      <p>{ending.notebook}</p>
      {guardian && <aside className="guardian-cameo">
        <GuardianPortrait spirit={guardian.id}/>
        <p><strong>{t[`tutorName_${guardian.id}`]}</strong>{guardianCopy.cameo}</p>
      </aside>}
      <div className="final-exam__reflection" role="group" aria-label={ending.reflectionPrompt}>
        <p>{ending.reflectionPrompt}</p>
        {action(ending.practice, { phase: 'complete', reflection: 'practice' })}
        {action(ending.share, { phase: 'complete', reflection: 'share' })}
        {action(ending.rest, { phase: 'complete', reflection: 'rest' })}
      </div>
    </>;
  } else if (scene === 'complete') {
    const reflection = exam.reflection ?? 'rest';
    content = <>
      {title(ending.complete)}
      <p>{ending[`${reflection}Ending`]}</p>
      {practiceQuestion && <p className="final-exam__announcement">
        {fill(copy.question, { number: number.format(FINAL_QUESTIONS.indexOf(practiceQuestion) + 1) })}
        {' · '}
        {withMath(questions[`${practiceQuestion.id}Prompt`], practiceQuestion.prompt)}
      </p>}
      <p>{ending.closingLine}</p>
      <div className="final-exam__actions">
        <Button onClick={() => navigate(GUARDIANS_PATH)}>{guardianCopy.meet}</Button>
        <Button variant="secondary" onClick={() => navigate('/study/resources')}>{guardianCopy.library}</Button>
        <Button variant="secondary" onClick={() => setSearchParams({ view: 'results' })}>{ending.reopenResults}</Button>
        <Button variant="ghost" onClick={() => navigate('/home')}>{t.navHome}</Button>
      </div>
      <Link className="final-exam__afterword-link" to="?view=afterword">{AFTERWORD_COPY[locale].open}</Link>
    </>;
  } else {
    const score = finalExamScore(exam.answers);
    const standings = finalSchoolStandings(playerSchool, score);
    const team = standings.find(row => row.school === playerSchool)!;
    const leaders = standings.filter(row => row.rank === 1);
    const average = decimal.format(leaders[0].total / leaders[0].scores.length);
    const announcement = leaders.length === 1
      ? fill(ending.champion, { school: schoolName(leaders[0].school), average })
      : fill(ending.coChampions, {
        schools: new Intl.ListFormat(locale).format(leaders.map(row => schoolName(row.school))),
        average,
      });
    content = <>
      {title(copy.results)}
      <p className="final-exam__score">
        <span>{copy.score}</span>
        <strong><bdi dir="ltr">{number.format(score)}/{total}</bdi></strong>
      </p>
      <p>{fill(copy.placement, { school: schoolName(playerSchool), rank: number.format(team.rank), total: number.format(standings.length), score: number.format(score) })}</p>
      {mina(score >= 6 ? copy.celebrate : copy.reviewTogether)}
      <p className="final-exam__announcement">{announcement}</p>
      <table className="final-exam__table">
        <caption>{copy.standings}</caption>
        <thead><tr><th scope="col">{copy.rank}</th><th scope="col">{copy.school}</th><th scope="col">{copy.average}</th></tr></thead>
        <tbody>{standings.map(row => <tr key={row.school} className={row.school === playerSchool ? 'final-exam__team' : undefined}>
          <td>{number.format(row.rank)}</td><th scope="row">{schoolName(row.school)}</th><td>{decimal.format(row.total / row.scores.length)}</td>
        </tr>)}</tbody>
      </table>
      <details open={reviewingResults && practiceQuestion !== null ? true : undefined}><summary>{copy.paper}</summary>
        <ol className="final-exam__review">{FINAL_QUESTIONS.map(question => <li key={question.id}
          className={question === practiceQuestion ? 'final-exam__review-marked' : undefined}>
          <strong>{withMath(questions[`${question.id}Prompt`], question.prompt)}</strong>
          <p>{common.yourAnswer} · {option(question.options[exam.answers[question.id]])} · {exam.answers[question.id] === question.correct ? paper.correct : common.incorrect}</p>
          {exam.answers[question.id] !== question.correct && <p>{common.correctAnswer} · {option(question.options[question.correct])}</p>}
          <p>{withMath(questions[`${question.id}Feedback`], question.feedback)}</p>
        </li>)}</ol>
      </details>
      <div className="final-exam__actions">
        {reviewingResults
          ? <Button onClick={() => setSearchParams({})}>{common.back}</Button>
          : action(ending.backOnCampus, { phase: 'epilogue' })}
      </div>
    </>;
  }

  return <main className={`final-exam final-exam--${scene}`} dir={locale === 'ar' ? 'rtl' : undefined}>
    <StoryBackground src={backgrounds[scene]}/>
    <nav className="story__topnav">
      <button className="story__nav-btn" onClick={() => navigate('/home')}>{t.navHome}</button>
      <span>{copy.title}</span>
      <button className="story__nav-btn" onClick={() => navigate('/')}>{t.navMenu}</button>
    </nav>
    <section className="final-exam__panel">{content}</section>
  </main>;
}
