import CampusExploration from './components/CampusExploration';
import { BrowserRouter, HashRouter, Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import PlayerGuide from './components/PlayerGuide';
import LanguageSelector from './components/LanguageSelector';
import { SaveProvider } from './hooks/SaveContext';
import { LocaleProvider } from './i18n/LocaleContext';
import { useLocale } from './i18n/LocaleContext';
import type { TranslationDict } from './i18n/types';

import MainMenu          from './screens/MainMenu';
import CharacterCreation from './screens/CharacterCreation';
import Story             from './screens/Story';
import Home              from './screens/Home';
import FutureSchools     from './screens/FutureSchools';
import Settings          from './screens/Settings';
import Rules             from './screens/Rules';
import StudyHub          from './screens/StudyHub';
import StudyDesk         from './screens/StudyDesk';
import ResourceRoom      from './screens/ResourceRoom';
import PracticeReview    from './screens/PracticeReview';
import RateDetective     from './screens/RateDetective';
import EntranceSeason    from './screens/EntranceSeason';
import OrientationWeek   from './screens/OrientationWeek';
import FirstSchoolWeek   from './screens/FirstSchoolWeek';
import LimitsLab         from './screens/LimitsLab';
import DerivativeLeague  from './screens/DerivativeLeague';
import APPractice        from './screens/APPractice';
import LocalDuel         from './screens/LocalDuel';
import OnlineLeague      from './screens/OnlineLeague';
import SecondAttempt     from './screens/SecondAttempt';
import ShowcaseEpisode   from './screens/ShowcaseEpisode';
import ShowcaseDay       from './screens/ShowcaseDay';
import Wardrobe          from './screens/Wardrobe';
import PromNight         from './screens/PromNight';
import FinalExam         from './screens/FinalExam';
import TankChallenge     from './screens/TankChallenge';
import VideoLessons      from './screens/VideoLessons';
import PlaceholderPanel  from './components/PlaceholderPanel';
import Layout            from './components/Layout';
import { AudioProvider } from './audio/AudioContext';

type ComingSoonKey = keyof Pick<TranslationDict,
  'homeNavStudy' | 'homeNavReview' | 'homeNavBackpack' | 'homeNavWardrobe'>;

function ComingSoon({ nameKey }: { nameKey: ComingSoonKey }) {
  const { t } = useLocale();
  const name = t[nameKey];
  return (
    <Layout showHomeNav showMenuNav title={name}>
      <div className="screen screen--placeholder">
        <PlaceholderPanel
          title={`${name} ${t.comingSoonSuffix}`}
          description={t.comingSoonDesc}
        />
      </div>
    </Layout>
  );
}

function GuideRoute() {
  const navigate = useNavigate();
  const { state } = useLocation();
  return <PlayerGuide close={() => state?.returnTo ? navigate(-1) : navigate('/', { replace: true })}/>;
}

export default function App() {
  const Router = import.meta.env.MODE === 'pages' ? HashRouter : BrowserRouter;
  return (
    <LocaleProvider>
      <LanguageSelector />
      <SaveProvider>
        <Router>
          <AudioProvider><Routes>
            <Route path="/"         element={<MainMenu />} />
            <Route path="/how-to-play" element={<GuideRoute />} />
            <Route path="/create"   element={<CharacterCreation />} />
            <Route path="/story"    element={<Story />} />
            <Route path="/home"     element={<Home />} />
            <Route path="/schools"  element={<FutureSchools />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/rules" element={<Rules />} />
            <Route path="/study" element={<StudyHub />} />
            <Route path="/study/desk" element={<StudyDesk />} />
            <Route path="/study/resources" element={<ResourceRoom />} />
            <Route path="/study/rate-detective" element={<RateDetective />} />
            <Route path="/entrance" element={<EntranceSeason />} />
            <Route path="/orientation" element={<OrientationWeek />} />
            <Route path="/first-week" element={<FirstSchoolWeek />} />
            <Route path="/study/limits-lab" element={<LimitsLab />} />
            <Route path="/study/ap-practice/:unit" element={<APPractice />} />
            <Route path="/study/ap-practice" element={<APPractice />} />
            <Route path="/study/local-duel" element={<LocalDuel />} />
            <Route path="/study/league" element={<OnlineLeague />} />
            <Route path="/study/second-attempt" element={<SecondAttempt />} />
            <Route path="/study/tank-challenge" element={<TankChallenge />} />
            <Route path="/study/videos" element={<VideoLessons />} />
            <Route path="/showcase" element={<ShowcaseEpisode />} />
            <Route path="/showcase-day" element={<ShowcaseDay />} />
            <Route path="/derivative-league" element={<DerivativeLeague />} />

            <Route path="/review" element={<PracticeReview />} />

            {/* Placeholder routes for future screens */}
            <Route path="/backpack" element={<ComingSoon nameKey="homeNavBackpack" />} />
            <Route path="/wardrobe" element={<Wardrobe />} />
            <Route path="/prom-night" element={<PromNight />} />
            <Route path="/final-exam" element={<FinalExam />} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes><CampusExploration/></AudioProvider>
        </Router>
      </SaveProvider>
    </LocaleProvider>
  );
}
