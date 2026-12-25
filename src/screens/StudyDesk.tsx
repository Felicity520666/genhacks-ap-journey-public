import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Button from '../components/Button';
import Layout from '../components/Layout';
import { CALCULUS_AB_EXAM, calendarDate, dayNumber, localDate } from '../data/studyDesk/calendar';
import { STUDY_DESK_COPY } from '../data/studyDesk/copy';
import { REVIEW_PLAN } from '../data/studyDesk/plan';
import {
  canCheckIn, canRepair, checkIn, claimGift, COZY_ART, currentStreak, nextGiftId, repairStreak, studyTotals,
} from '../data/studyDesk/progress';
import { useLocalDate } from '../hooks/useLocalDate';
import { useSaveContext } from '../hooks/SaveContext';
import { fill } from '../i18n/copy';
import { useLocale } from '../i18n/LocaleContext';

const reviewDays = ['seven', 'six', 'five', 'four', 'three', 'two', 'one'] as const;
type Notice = 'checkEarned' | 'repairDone' | 'firstGift' | 'nextGift';

export default function StudyDesk() {
  const { locale, t } = useLocale();
  const copy = STUDY_DESK_COPY[locale];
  const { save, updateSave } = useSaveContext();
  const desk = save.studyDesk;
  const today = useLocalDate();
  const [query] = useSearchParams();
  const exam = query.get('view') === 'exam';
  const heading = useRef<HTMLHeadingElement>(null);
  const [notice, setNotice] = useState<Notice>();
  const { points, cards, towardGift, giftReady, giftSize } = studyTotals(desk);
  const count = new Intl.NumberFormat(locale);
  const checkAvailable = canCheckIn(desk, today);
  const checkedToday = desk.checked.includes(today);
  const currentCovered = desk.repaired.includes(today);

  useEffect(() => { if (exam) heading.current?.focus(); }, [exam]);

  return <Layout showHomeNav showMenuNav title={copy.desk}>
    <div className="screen study-tools" dir={locale === 'ar' ? 'rtl' : undefined}>
      <header className="study-tools__heading">
        <div>
          <h1>{copy.desk}</h1>
          <nav className="study-tool-actions" aria-label={t.homeNavStudy}>
            <Link to="/study">{t.homeNavStudy}</Link>
            <Link to="/study/resources">{copy.room}</Link>
          </nav>
        </div>
      </header>
      <div className="study-desk" data-study-desk>
        <section className="study-tool-panel" aria-labelledby="daily-check-in-title">
          <h2 id="daily-check-in-title">{copy.daily}</h2>
          <dl className="study-desk__metrics">
            <div><dt>{copy.streak}</dt><dd data-study-streak>{count.format(currentStreak(desk, today))}</dd></div>
            <div><dt>{copy.points}</dt><dd data-study-points>{count.format(points)}</dd></div>
            <div><dt>{copy.cards}</dt><dd data-study-cards>{count.format(cards)}</dd></div>
          </dl>
          <div className="study-desk__gift">
            <label htmlFor="study-gift-progress">{copy.giftProgress}</label>
            <div>
              <progress id="study-gift-progress" value={towardGift} max={giftSize}/>
              <bdi dir="ltr">{count.format(towardGift)}/{count.format(giftSize)}</bdi>
            </div>
          </div>
          <div className="study-tool-actions">
            <Button data-study-check disabled={!checkAvailable} onClick={() => {
              const date = localDate();
              if (!canCheckIn(desk, date)) return;
              updateSave(current => checkIn(current, date));
              setNotice('checkEarned');
            }}>{checkedToday || currentCovered ? copy.checkedToday : copy.checkToday}</Button>
            <Button variant="secondary" data-study-gift disabled={!giftReady} onClick={() => {
              const id = nextGiftId(desk);
              updateSave(current => claimGift(current, id));
              setNotice(desk.gifts.length ? 'nextGift' : 'firstGift');
            }}>{copy.openGift}</Button>
            <Button variant="secondary" data-study-repair disabled={!canRepair(desk, today)} aria-describedby="study-repair-rule"
              onClick={() => {
                const date = localDate();
                if (!canRepair(desk, date)) return;
                updateSave(current => repairStreak(current, date));
                setNotice('repairDone');
              }}>{copy.repair}</Button>
          </div>
          <p id="study-repair-rule">{copy.repairRule}</p>
          {!checkAvailable && !checkedToday && !currentCovered && <p>{copy.calendarLocked}</p>}
          {notice && <p className="study-tool-feedback" role="status">{copy[notice]}</p>}
          {desk.gifts.length > 0 && <figure className="study-desk__outfit">
            <img src={COZY_ART} alt=""/>
            <figcaption><strong>{copy.cozy}</strong><Link to="/wardrobe">{copy.wardrobe}</Link></figcaption>
          </figure>}
        </section>
        <ExamCountdown today={today} heading={heading}/>
      </div>
    </div>
  </Layout>;
}

function ExamCountdown({ today, heading }: { today: string; heading: React.RefObject<HTMLHeadingElement | null> }) {
  const { locale } = useLocale();
  const { save, updateSave } = useSaveContext();
  const copy = STUDY_DESK_COPY[locale];
  const plan = REVIEW_PLAN[locale];
  const target = save.studyDesk.examDate ?? CALCULUS_AB_EXAM.date;
  const examDay = dayNumber(target);
  const days = examDay - dayNumber(today);
  const defaultDate = new Date(CALCULUS_AB_EXAM.date + 'T00:00:00Z');
  const dateFormat = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC', calendar: 'gregory' });
  const formatDate = (date: string) => dateFormat.format(new Date(date + 'T00:00:00Z'));
  const [dateDraft, setDateDraft] = useState(target);
  const [notice, setNotice] = useState<'dateSaved' | 'dateInvalid'>();
  const count = new Intl.NumberFormat(locale);
  const countdown = days < 0 ? copy.past : days === 0 ? copy.examToday : days === 1 ? copy.oneDay
    : fill(copy.daysLeft, { days: count.format(days) });
  const showPlan = days >= 0 && days <= 7;

  function updateDate(date?: string) {
    updateSave(current => ({ studyDesk: { ...current.studyDesk, examDate: date } }));
    setDateDraft(date ?? CALCULUS_AB_EXAM.date);
    setNotice('dateSaved');
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!Number.isFinite(dayNumber(dateDraft))) { setNotice('dateInvalid'); return; }
    updateDate(dateDraft);
  }

  return <section className="study-tool-panel" aria-labelledby="study-countdown-title">
    <h2 id="study-countdown-title" tabIndex={-1} ref={heading}>{copy.exam}</h2>
    <p className="study-desk__countdown" data-study-countdown>{countdown}</p>
    <p><time dateTime={target}>{formatDate(target)}</time></p>
    <form className="study-tool-form" onSubmit={submit} noValidate>
      <label>{copy.examDate}<input type="date" dir="ltr" min="0001-01-01" max="9999-12-31" value={dateDraft}
        onChange={event => { setDateDraft(event.target.value); setNotice(undefined); }}/></label>
      <div className="study-tool-actions">
        <Button type="submit" data-study-date-save>{copy.saveDate}</Button>
        {(save.studyDesk.examDate || dateDraft !== CALCULUS_AB_EXAM.date) &&
          <Button type="button" variant="secondary" data-study-date-reset onClick={() => updateDate()}>{copy.resetDate}</Button>}
      </div>
    </form>
    {notice && <p className="study-tool-feedback" role="status">{copy[notice]}</p>}
    <p>{copy.reporting}</p>
    <p><a href={CALCULUS_AB_EXAM.schedule} target="_blank" rel="noopener noreferrer" aria-describedby="exam-outside-link">
      {copy.official} <span aria-hidden="true">↗</span>
    </a> · <time dateTime={CALCULUS_AB_EXAM.date}>{dateFormat.format(defaultDate)}</time></p>
    <span className="sr-only" id="exam-outside-link">{copy.linksNotice}</span>
    {days === 0 && <p>{plan.exam}</p>}
    <details className="study-desk__plan" key={`${target}-${showPlan}`} open={showPlan}>
      <summary>{copy.plan}</summary>
      <ol>
        {reviewDays.map((key, index) => {
          const date = calendarDate(examDay - reviewDays.length + index);
          return <li key={key} aria-current={date === today ? 'date' : undefined}>
            <time dateTime={date}>{formatDate(date)}</time><p>{plan[key]}</p>
          </li>;
        })}
      </ol>
    </details>
  </section>;
}
