import { useGameTranslation } from '../i18n/useGameTranslation';
import { COMMON_COPY } from '../i18n/copy';
import { storyCheckpoint } from '../utils/storyCheckpoint';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import type { TranslationDict } from '../i18n/types';
import { SCHOOLS } from '../data/schools';
import type { SchoolData } from '../data/schools';
import { getTutorSpiritById } from '../data/tutorSpirits';
import GuardianPortrait from '../components/GuardianPortrait';
import { SCHOOL_CRESTS } from '../data/sprites';
import Layout from '../components/Layout';
import Button from '../components/Button';
import { ADMISSION_THRESHOLDS, ENTRANCE_COPY } from '../data/entranceSeason';
import type { SchoolId } from '../types/save';
import { useAudio } from '../audio/AudioContext';
import {schoolStrength} from '../data/schoolStrengths';

const ELITE_CARD_ART: Partial<Record<SchoolData['id'], string>> = {
  asterwave: '/assets/schools/cards/school_card_asterwave_elite_starfield_v0051.webp',
  meridian: '/assets/schools/cards/school_card_meridian_elite_starfield_v0051.webp',
};

type SchoolNameKey = keyof Pick<TranslationDict,
  'schoolName_qinghe' | 'schoolName_maplewood' | 'schoolName_dawnbridge' |
  'schoolName_asterwave' | 'schoolName_meridian'>;

type SchoolUniformKey = keyof Pick<TranslationDict,
  'schoolUniform_qinghe' | 'schoolUniform_maplewood' | 'schoolUniform_dawnbridge' |
  'schoolUniform_asterwave' | 'schoolUniform_meridian'>;

type TutorNameKey = keyof Pick<TranslationDict,
  'tutorName_sprig' | 'tutorName_maple' | 'tutorName_sol' |
  'tutorName_aster' | 'tutorName_vector'>;

function SchoolCard({ school, offered, assessmentComplete, enrolled, onSelect }: { school: SchoolData; offered:boolean; assessmentComplete:boolean; enrolled:string | null; onSelect:()=>void }) {
  const translate = useGameTranslation();

  const { t, locale } = useLocale();
  const { playSfx } = useAudio();
  const spirit   = getTutorSpiritById(school.tutorSpiritId);
  const isElite  = school.tier === 'elite';
  const crestSrc = SCHOOL_CRESTS[school.id];

  const nameKey    = `schoolName_${school.id}`    as SchoolNameKey;
  const uniformKey = `schoolUniform_${school.id}` as SchoolUniformKey;
  const tutorKey   = `tutorName_${school.tutorSpiritId}` as TutorNameKey;

  const displayName      = t[nameKey]    ?? school.id;
  const uniformDesc      = t[uniformKey] ?? school.uniformDescription;
  const tutorDisplayName = spirit ? (t[tutorKey] ?? spirit.englishName) : '';
  const eliteArt         = isElite ? ELITE_CARD_ART[school.id] : undefined;

  return (
    <article
      className={`school-card ${offered ? 'school-card--offered' : 'school-card--locked'} ${isElite ? 'school-card--elite' : 'school-card--standard'}`}
      style={{
        '--school-color': school.themeColor,
        '--elite-card-image': eliteArt ? `url(${eliteArt})` : 'none',
      } as React.CSSProperties}
      aria-label={displayName}
    >
      {/* Color accent band */}
      <div className="school-card__band" aria-hidden="true" />

      <div className="school-card__body">
        <header className="school-card__header">
          {/* Crest — 512×512 WebP, aria-hidden; school name is HTML below */}
          {crestSrc && (
            <img
              src={crestSrc}
              alt=""
              aria-hidden="true"
              className="school-card__crest"
              width={64}
              height={64}
            />
          )}

          <div className="school-card__name-block">
            {/* School name as localized HTML text, never baked into art */}
            <span className="school-card__primary">{displayName}</span>
          </div>

          <span
            className={`school-card__tier school-card__tier--${school.tier}`}
            aria-label={isElite ? t.schoolsTierElite : t.schoolsTierStandard}
          >
            {isElite ? t.schoolsTierElite : t.schoolsTierStandard}
          </span>
        </header>

        <p className="school-card__uniform">{uniformDesc}</p>
        <p className="school-card__strength"><strong>{school.tier==='elite'?schoolStrength(locale,school.id as SchoolId):ENTRANCE_COPY[locale].openDay[SCHOOLS.findIndex(s=>s.id===school.id)]}</strong></p>

        {spirit && (
          <div className="school-card__spirit">
            <GuardianPortrait spirit={spirit.id}/>
            <span className="school-card__spirit-label">{t.schoolsTutorLabel}</span>
            <span className="school-card__spirit-name">{tutorDisplayName}</span>
          </div>
        )}

        <div className="school-card__lock" role="note">
          {enrolled === school.id ? (locale === 'zh-CN' ? '已入学' : translate("Already enrolled")) : <>
          {!enrolled && assessmentComplete && <p>{offered ? ENTRANCE_COPY[locale].offers : ENTRANCE_COPY[locale].needs(ADMISSION_THRESHOLDS[school.id as SchoolId])}</p>}
          <button className="school-card__select" onClick={()=>{playSfx('choice-select');onSelect();}}>{!enrolled && assessmentComplete && offered ? ENTRANCE_COPY[locale].selectSchool : COMMON_COPY[locale].schoolDetails}</button></>}
        </div>
      </div>
    </article>
  );
}

export default function FutureSchools() {
  const translate = useGameTranslation();

  const { save, updateSave } = useSaveContext();
  const { t, locale } = useLocale();
  const navigate=useNavigate();
  const { playSfx } = useAudio();
  const [pending,setPending]=useState<SchoolData|null>(null);
  const complete=save.entranceSeason.assessment.completed;
  const offered=save.entranceSeason.admissionOffers;
  const enrolled = save.entranceSeason.selectedSchool ?? save.schoolId;
  const [confirmed, setConfirmed] = useState(false);
  const canConfirm = !!pending && !enrolled && complete && offered.includes(pending.id as SchoolId);
  function confirm(){if(!pending||!canConfirm)return;if(!save.entranceSeason.chapterCompleted)playSfx('school-offer');updateSave({schoolId:pending.id,entranceSeason:{...save.entranceSeason,selectedSchool:pending.id as SchoolId,phase:'teaser',chapterCompleted:true}});setPending(null);setConfirmed(true)}

  return (
    <Layout showHomeNav showMenuNav title={t.schoolsPageTitle}>
      <div className="screen screen--schools">
        <h1 className="schools__heading">{t.schoolsHeading}</h1>
        <p className="schools__intro">{complete ? `${ENTRANCE_COPY[locale].results} — ${ENTRANCE_COPY[locale].offers}` : t.schoolsIntro}</p>

        {enrolled && (<>
          <p className="schools__enrolled" role="status">
            {confirmed ? (locale === 'zh-CN' ? '你已入学：' : translate("You’re enrolled at")) : t.schoolsEnrolled} <strong>{t[`schoolName_${enrolled}` as SchoolNameKey]}</strong>
          </p>
          <Button onClick={()=>navigate(storyCheckpoint(save))}>{t.homeNavStory}</Button>
        </>)}

        <div className="schools__layout">
          {/* Deliberate 3 + 2 grouping: standard row then elite row */}
          <div className="schools__group schools__group--standard">
            {SCHOOLS.filter((s) => s.tier === 'standard').map((school) => (
              <SchoolCard key={school.id} school={school} assessmentComplete={complete} enrolled={enrolled} offered={offered.includes(school.id as SchoolId)} onSelect={()=>setPending(school)} />
            ))}
          </div>
          <div className="schools__group schools__group--elite">
            {SCHOOLS.filter((s) => s.tier === 'elite').map((school) => (
              <SchoolCard key={school.id} school={school} assessmentComplete={complete} enrolled={enrolled} offered={offered.includes(school.id as SchoolId)} onSelect={()=>setPending(school)} />
            ))}
          </div>
        </div>

        <p className="schools__note">{t.schoolsNote}</p>
        {pending&&<div className="school-confirm" role="dialog" aria-modal="true" aria-labelledby="school-confirm-title"><div className="school-confirm__card"><h2 id="school-confirm-title">{t[`schoolName_${pending.id}` as keyof typeof t] as string}</h2><p>{t[`schoolUniform_${pending.id}` as keyof typeof t] as string}</p><p>{t.schoolsTutorLabel} {t[`tutorName_${pending.tutorSpiritId}` as keyof typeof t] as string}</p><p>{ENTRANCE_COPY[locale].openDay[SCHOOLS.findIndex(s=>s.id===pending.id)]}</p><div><Button audioCue="cancel-back" variant="secondary" onClick={()=>setPending(null)}>{ENTRANCE_COPY[locale].cancel}</Button>{canConfirm && <Button audioCue="choice-select" onClick={confirm}>{ENTRANCE_COPY[locale].confirmSchool}</Button>}</div></div></div>}
      </div>
    </Layout>
  );
}
