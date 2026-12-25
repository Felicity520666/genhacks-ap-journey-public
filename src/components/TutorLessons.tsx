import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { AP_CALCULUS_AB_UNITS } from '../data/apCurriculum';
import { GUARDIAN_COPY, GUARDIAN_HINTS, type GuardianUnit } from '../data/guardianCopy';
import { getSchoolById } from '../data/schools';
import { TUTOR_LESSON_COPY, TUTOR_LESSONS } from '../data/tutorLessons';
import { getTutorSpiritById, type TutorSpiritData } from '../data/tutorSpirits';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import { campusSchool } from '../data/campusExploration';
import Button from './Button';
import GuardianChat from './GuardianChat';
import GuardianPortrait from './GuardianPortrait';
import './TutorLessons.css';

function GuardianDesk({ spirit }: { spirit: TutorSpiritData }) {
  const { locale, t } = useLocale();
  const navigate = useNavigate();
  const notes = TUTOR_LESSON_COPY[locale];
  const copy = GUARDIAN_COPY[locale];
  const lesson = TUTOR_LESSONS[spirit.schoolId];
  const [unit, setUnit] = useState(String(lesson.unit) as GuardianUnit);
  const [showHint, setShowHint] = useState(false);
  const topic = AP_CALCULUS_AB_UNITS[Number(unit) - 1];
  const signatureTopic = AP_CALCULUS_AB_UNITS[lesson.unit - 1];
  const school = getSchoolById(spirit.schoolId)!;

  return <div className="guardian-desk" style={{ '--guardian-accent': school.themeColor } as React.CSSProperties}>
    <header>
      <GuardianPortrait spirit={spirit.id}/>
      <div>
        <h3>{t[`tutorName_${spirit.id}`]}</h3>
        <p>{copy[spirit.id]}</p>
      </div>
    </header>

    <label className="guardian-desk__unit">{copy.topic}
      <select value={unit} onChange={event => {
        setUnit(event.currentTarget.value as GuardianUnit);
        setShowHint(false);
      }}>
        {AP_CALCULUS_AB_UNITS.map(item => <option key={item.id} value={item.order}>
          {item.order} · {item.copy[locale].title}
        </option>)}
      </select>
    </label>
    <p>{topic.copy[locale].summary}</p>
    <div className="study-tool-actions">
      <Button variant={showHint ? 'secondary' : 'primary'} aria-expanded={showHint}
        aria-controls="guardian-topic-hint" onClick={() => setShowHint(!showHint)}>{copy.hint}</Button>
      <Button variant="secondary" onClick={() => navigate(`/study/ap-practice/${unit}`)}>{copy.practice}</Button>
      <Button variant="secondary" onClick={() => navigate(`/study/videos#unit-${unit}`)}>{copy.videos}</Button>
    </div>
    <p id="guardian-topic-hint" className="guardian-desk__hint" role="status" hidden={!showHint}>
      {showHint ? GUARDIAN_HINTS[locale][unit] : ''}
    </p>

    <details className="guardian-desk__note">
      <summary>{notes.title}</summary>
      <strong>{signatureTopic.copy[locale].title}</strong>
      <p><bdi dir="ltr">{lesson.example}</bdi></p>
      <p>{notes[spirit.schoolId]}</p>
    </details>
    <GuardianChat key={`${unit}-${locale}`} spirit={spirit} unit={unit}/>
  </div>;
}

export default function TutorLessons() {
  const { locale, t } = useLocale();
  const { save } = useSaveContext();
  const location = useLocation();
  const heading = useRef<HTMLHeadingElement>(null);
  const school = getSchoolById(campusSchool(save) ?? '');
  const spirit = school ? getTutorSpiritById(school.tutorSpiritId) : undefined;
  const copy = GUARDIAN_COPY[locale];

  useEffect(() => {
    if (location.hash !== '#school-guardians') return;
    heading.current?.scrollIntoView({ block: 'start' });
    heading.current?.focus({ preventScroll: true });
  }, [location.key, location.hash]);

  return <section className="guardian-lounge" id="school-guardians" aria-labelledby="guardian-heading">
    <header>
      <h2 id="guardian-heading" ref={heading} tabIndex={-1}>{copy.title}</h2>
      {spirit && school && <p>{t[`schoolName_${spirit.schoolId}`]}</p>}
    </header>
    {spirit ? <GuardianDesk key={spirit.id} spirit={spirit}/> : <p>{ASSIGNMENT_COPY[locale]}</p>}
  </section>;
}

const ASSIGNMENT_COPY = {
  en: 'Your guardian joins you after you enroll at a school.',
  'zh-CN': '入学后，你所在学校的守护精灵会来这里陪你学习。',
  'zh-TW': '入學後，你所在學校的守護精靈會來這裡陪你學習。',
  fr: 'Le gardien de ton école te rejoindra après ton inscription.',
  es: 'El guardián de tu escuela se unirá a ti cuando te matricules.',
  de: 'Nach der Einschreibung begleitet dich der Schutzgeist deiner Schule.',
  'pt-BR': 'O guardião da sua escola chega depois da matrícula.',
  ja: '入学すると、学校の守護精霊がここで学習を手伝ってくれます。',
  ko: '입학하면 학교의 수호 정령이 여기서 공부를 도와줘요.',
  hi: 'दाख़िले के बाद तुम्हारे स्कूल का संरक्षक यहाँ पढ़ाई में साथ देगा।',
  ar: 'بعد التسجيل، ينضم إليك حارس مدرستك هنا ليساعدك في الدراسة.',
};
