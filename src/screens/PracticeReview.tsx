import { Link } from 'react-router-dom';
import Layout from '../components/Layout';
import { AP_CALCULUS_AB_UNITS } from '../data/apCurriculum';
import { questionBank } from '../data/apPractice/bank.mjs';
import { latestPracticeReview, loadPractice } from '../data/apPractice/storage';
import { LIMITS_LAB_COPY } from '../data/limitsLab';
import { STUDY_COPY } from '../data/studyContent';
import { STUDY_DESK_COPY } from '../data/studyDesk/copy';
import { COMMON_COPY } from '../i18n/copy';
import { useLocale } from '../i18n/LocaleContext';

export default function PracticeReview() {
  const { locale, t } = useLocale();
  const desk = STUDY_DESK_COPY[locale];
  const study = STUDY_COPY[locale];
  const common = COMMON_COPY[locale];
  const store = loadPractice();
  const completed = latestPracticeReview(store)?.session;
  const active = store.active;
  const ids = Array.isArray(active?.questionIds) ? active.questionIds : [];
  const firstQuestion = questionBank.find(question => question.id === ids[0]);
  const unit = AP_CALCULUS_AB_UNITS.find(item => item.order === firstQuestion?.unit);
  const checkpoint = active?.mode === 'checkpoint';
  const completedUnit = AP_CALCULUS_AB_UNITS.find(item => item.order === questionBank.find(question =>
    question.id === completed?.questionIds[0])?.unit);
  const checkpointRoute = '/study/ap-practice?mode=checkpoint';
  const resumeRoute = firstQuestion && checkpoint ? checkpointRoute
    : unit && active?.mode === 'practice' ? `/study/ap-practice/${unit.order}` : undefined;
  const links = [
    { label: study.moduleTitle, url: '/study/rate-detective' },
    { label: LIMITS_LAB_COPY[locale].title, url: '/study/limits-lab' },
    { label: desk.secondAttempt, url: '/study/second-attempt' },
    { label: desk.tank, url: '/study/tank-challenge' },
    { label: desk.checkpoint, url: checkpointRoute },
  ];

  return <Layout showHomeNav showMenuNav title={desk.review}>
    <div className="screen study-tools" dir={locale === 'ar' ? 'rtl' : undefined}>
      <header className="study-tools__heading">
        <div><h1>{desk.review}</h1><p>{desk.reviewIntro}</p></div>
      </header>
      {resumeRoute && <section className="study-tool-panel">
        <h2>{checkpoint ? desk.checkpoint : unit?.copy[locale].title}</h2>
        <div><Link className="btn btn--primary" to={resumeRoute}>{active.finished ? common.review : study.resume}</Link></div>
      </section>}
      {completed && <section className="study-tool-panel">
        <h2>{completed.mode === 'checkpoint' ? desk.checkpoint : completedUnit?.copy[locale].title}</h2>
        {completed.completedAt && Number.isFinite(Date.parse(completed.completedAt)) &&
          <time dateTime={completed.completedAt}>{new Date(completed.completedAt).toLocaleDateString(locale)}</time>}
        <div><Link className="btn btn--primary" to="/study/ap-practice?review=latest">{common.review}</Link></div>
      </section>}
      <section className="study-tool-panel">
        <h2>{common.practice}</h2>
        <ul className="practice-review__links">
          {links.filter(({ url }) => url !== resumeRoute).map(({ label, url }) => <li key={url}><Link to={url}>{label}</Link></li>)}
        </ul>
      </section>
      <nav className="study-tool-actions" aria-label={t.homeNavStudy}>
        <Link to="/study">{t.homeNavStudy}</Link>
        <Link to="/study/desk?view=exam">{desk.exam}</Link>
        <Link to="/study/resources">{desk.room}</Link>
      </nav>
    </div>
  </Layout>;
}
