import { STUDY_DESK_COPY } from '../data/studyDesk/copy';
import { CampusExploreEntry } from '../components/CampusExploration';
import { storyCheckpoint } from '../utils/storyCheckpoint';
import { useNavigate } from 'react-router-dom';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import { NAV_ICONS, UI_V0061_ASSETS } from '../data/sprites';
import type { TranslationDict } from '../i18n/types';
import StatBar from '../components/StatBar';
import Button from '../components/Button';
import { CAMPUS_TOUR_COPY } from '../data/campusTour';
import PlaceholderPanel from '../components/PlaceholderPanel';
import { GAME_RULES } from '../data/gameRules';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { leagueCopy } from '../data/derivativeLeague';
import { isPromUnlocked } from '../data/promProgress';
import { SHOWCASE_DAY_COPY } from '../data/showcaseDay';

type NavLabelKey = keyof Pick<
  TranslationDict,
  'homeNavStory' | 'homeNavStudy' | 'homeNavReview' | 'homeNavBackpack' | 'homeNavWardrobe' | 'homeNavSchools'
>;

type NavIconKey = keyof typeof NAV_ICONS;

interface HomeNavTile {
  labelKey:  NavLabelKey;
  iconKey:   NavIconKey;
  route:     string;
  available: boolean;
}

const NAV_TILES: HomeNavTile[] = [
  { labelKey: 'homeNavStory',    iconKey: 'story',    route: '/story',    available: true  },
  { labelKey: 'homeNavStudy',    iconKey: 'study',    route: '/study',    available: true  },
  { labelKey: 'homeNavReview',   iconKey: 'review',   route: '/review',   available: true },
  { labelKey: 'homeNavBackpack', iconKey: 'backpack', route: '/backpack', available: false },
  { labelKey: 'homeNavWardrobe', iconKey: 'wardrobe', route: '/wardrobe', available: true },
  { labelKey: 'homeNavSchools',  iconKey: 'schools',  route: '/schools',  available: true  },
];

type AgeStageKey = 'ageStage_child' | 'ageStage_tween' | 'ageStage_teen' | 'ageStage_youngAdult';

const AGE_STAGE_KEYS: Record<string, AgeStageKey> = {
  child:         'ageStage_child',
  tween:         'ageStage_tween',
  teen:          'ageStage_teen',
  'young-adult': 'ageStage_youngAdult',
};

export default function Home() {
  const navigate = useNavigate();
  const { save } = useSaveContext();
  const { t, locale } = useLocale();

  const charName     = save.character?.displayName ?? t.appTitle;
  const rawStage     = save.character?.ageStage ?? 'child';
  const ageStageKey  = AGE_STAGE_KEYS[rawStage] ?? 'ageStage_child';
  const ageStageLabel = t[ageStageKey];
  const storyRoute = storyCheckpoint(save);
  const tokenLabel = leagueCopy(locale).token;
  const showcaseCopy = SHOWCASE_DAY_COPY[locale];

  return (
    <div className="screen screen--home">
      <header className="home__header">
        <div className="home__character-info">
          <span className="home__char-name">{charName}</span>
          <span className="home__char-stage">{ageStageLabel}</span>
          {save.schoolId && <span className="home__char-school">{t[`schoolName_${save.schoolId}` as keyof typeof t] as string}</span>}
        </div>
        <div className="home__stats" aria-label={t.homeStatsLabel}>
          <StatBar label={t.homeStatKnowledge} value={save.knowledge} iconSrc={UI_V0061_ASSETS.statKnowledge} />
          <StatBar label={t.homeStatSocial} value={save.social} iconSrc={UI_V0061_ASSETS.statFriendship} />
          <StatBar label={tokenLabel} value={save.styleTokens} iconSrc={ASSET_MANIFEST.uiIcons['style-token']} />
        </div>
      </header>

      <CampusExploreEntry pixelBreak/>

      <nav className="home__nav" aria-label={t.homeStatsLabel}>
        {NAV_TILES.map((tile) => {
          const label   = t[tile.labelKey];
          const iconSrc = NAV_ICONS[tile.iconKey];
          const available = tile.available || (tile.labelKey === 'homeNavWardrobe' && save.prom.wardrobeUnlocked);
          return available ? (
            <button
              key={tile.route}
              className="home__tile home__tile--available"
              onClick={() => navigate(tile.labelKey === 'homeNavStory' ? storyRoute : tile.route)}
              aria-label={label}
            >
              <img
                src={iconSrc}
                alt=""
                aria-hidden="true"
                className="home__tile-icon-img"
                width={48}
                height={48}
              />
              <span className="home__tile-label">{label}</span>
            </button>
          ) : (
            <button
              key={tile.route}
              className="home__tile home__tile--locked"
              disabled
              aria-label={`${label} — ${t.homeComingSoon}`}
              title={t.homeComingSoon}
            >
              <img
                src={iconSrc}
                alt=""
                aria-hidden="true"
                className="home__tile-icon-img"
                width={48}
                height={48}
              />
              <span className="home__tile-label">{label}</span>
              <span className="home__tile-badge">{t.homeComingSoon}</span>
            </button>
          );
        })}
      </nav>

      <div className="study-tool-actions">
        <Button variant="secondary" onClick={() => navigate('/study/desk')}>{STUDY_DESK_COPY[locale].daily}</Button>
        <Button variant="secondary" onClick={() => navigate('/study/desk?view=exam')}>{STUDY_DESK_COPY[locale].exam}</Button>
      </div>
      <CampusExploreEntry/>
      {save.orientation.completed && <Button variant="secondary" onClick={() => navigate('/orientation', { state: { replayTour: true } })}>{CAMPUS_TOUR_COPY[locale].replay}</Button>}
      {isPromUnlocked(save) && !save.prom.attended && <Button className="home__prom-invitation" variant="secondary" onClick={()=>navigate('/showcase-day')}><img src={ASSET_MANIFEST.uiIcons['prom-invitation']} alt="" width="44" height="44"/>{showcaseCopy.invitationAgain}</Button>}

      {!save.schoolId && (
        <PlaceholderPanel
          icon=""
          title={t.homeNoSchool}
          description={t.homeNoSchoolDesc}
        />
      )}

      <footer className="home__footer">
        <Button variant="ghost" onClick={() => navigate('/')}>
          <img src={NAV_ICONS.home} alt="" aria-hidden="true" width={20} height={20} />
          {t.homeMainMenu}
        </Button>
        <Button variant="ghost" onClick={() => navigate('/settings')}>
          <img src={NAV_ICONS.settings} alt="" aria-hidden="true" width={20} height={20} />
          {t.homeSettingsLink}
        </Button>
        <Button variant="ghost" onClick={() => navigate('/rules')}>
          <img src={NAV_ICONS.review} alt="" aria-hidden="true" width={20} height={20} />
          {GAME_RULES[locale].title}
        </Button>
      </footer>
    </div>
  );
}
