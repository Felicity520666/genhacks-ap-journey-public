import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { CAMPUS_EXPLORE_COPY } from '../data/campusExploreCopy';
import {
  CAMPUS_DESTINATIONS, campusReward, campusSchool, campusVisit,
  canVisitResidence, explorationBackground, librarySceneBackground, GYM_PRACTICE_BACKGROUND, type CampusDestination,
} from '../data/campusExploration';
import {
  FRIEND_MINA_SPRITES_FACE_RIGHT, FRIEND_MINA_TEEN_CASUAL_SPRITES_FACE_RIGHT,
  FRIEND_MINA_TEEN_UNIFORM_LISTENING_SPRITES_FACE_RIGHT, resolveTeenUniform,
} from '../data/sprites';
import type { SchoolId } from '../types/save';
import Button from './Button';
import MusicRoom, { MusicRoomMute } from './MusicRoom';
import { musicRoomCopy } from '../data/musicRoomCopy';
import { campusLifeCopy } from '../data/campusLifeCopy';
import { getSchoolById } from '../data/schools';
import { ROOM_ACTIVITY_COPY } from '../data/campusRoomActivitiesCopy';
import RoomSequence from './RoomSequence';
import WorkshopGlider from './WorkshopGlider';
import './CampusSceneFraming.css';
import CampusLifeActivity, { LIFE_ACTIVITY_ROOMS } from './CampusLifeActivity';
import IceRink from './IceRink';
import LibraryActivity, { type LibraryView } from './LibraryActivity';
import { isBookId } from '../data/library/catalog';
import { LIBRARY_COPY } from '../data/library/copy';
import ArtStudio from './ArtStudio';
import CampusGarden from './CampusGarden';
import FitnessRoom from './FitnessRoom';
import SportsField from './SportsField';
import CafeteriaStage from './CafeteriaStage';
import CafeteriaLunch from './CafeteriaLunch';
import CafeteriaKitchen, { KITCHEN_BACKGROUND, KitchenStage } from './CafeteriaKitchen';
import StoryBackground from './StoryBackground';
import { KITCHEN_COPY } from '../data/cafeteriaKitchenCopy';
import GymDrills from './GymDrills';
import { gymDrillCopy } from '../data/gymDrillCopy';
import CampusFittingRoom from './CampusFittingRoom';
import CampusBoutique from './CampusBoutique';
import HairStudio from './HairStudio';
import PeerTutoring from './PeerTutoring';
import PixelBreak from './PixelBreak';
import { PIXEL_COPY, PIXEL_LOGO } from '../data/pixelBreak';
import { SHOP_COPY } from '../data/campusShop/copy';
import { SALON_DYE_COPY } from '../data/salonDyeCopy';
import { useDyedCasualSpriteResult } from '../hooks/useDyedCasualSprite';
import { appliedCampusOutfit, resolveCampusLook, type CampusOutfit } from '../data/campusLook';
import { GroundedStage, GroundedFigure, type Anchor } from './GroundedStage';
import AppearanceNotice from './AppearanceNotice';

const QUERY = 'campus';
const PIXEL_QUERY = 'pixel';
const ENTRY_KEY = 'campusBreak';
const LIBRARY_QUERY = 'library';
const SHOP_DESTINATION = 'clothing-shop';

export function openCampusShop(search: string) {
  const query = new URLSearchParams(search);
  query.set(QUERY, SHOP_DESTINATION);
  return query.toString();
}
const roomAnchors: Partial<Record<CampusDestination, Anchor>> = {
  'club-workshop': [.31, .92, .59],
  'athletics-wing': [.39, .92, .55],
  'sports-gym': [.40, .93, .55],
  'drama-room': [.31, .94, .54],
  'clothing-shop': [.56, .93, .43],
  'residence-common-room': [.52, .91, .40],
};


export function CampusExploreEntry({ storyBreak = false, pixelBreak = false }: { storyBreak?: boolean; pixelBreak?: boolean }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { save } = useSaveContext();
  const { locale } = useLocale();
  const opensPixels = storyBreak || pixelBreak;
  if (opensPixels ? !save.character : !campusSchool(save)) return null;
  const copy = CAMPUS_EXPLORE_COPY[locale];
  return <Button className={opensPixels ? 'pixel-entry' : 'campus-explore-entry'} variant={opensPixels ? 'primary' : 'secondary'} onClick={() => {
    const query = new URLSearchParams(location.search);
    query.set(opensPixels ? PIXEL_QUERY : QUERY, '1');
    navigate({ pathname: location.pathname, search: query.toString(), hash: location.hash }, {
      state: { ...location.state, [ENTRY_KEY]: true }, preventScrollReset: true,
    });
  }}>{opensPixels && <img src={PIXEL_LOGO} alt=""/>}{opensPixels ? PIXEL_COPY[locale].entry : copy.explore}</Button>;
}

export default function CampusExploration() {
  const location = useLocation();
  const navigate = useNavigate();
  const { save } = useSaveContext();
  const { locale } = useLocale();
  const school = campusSchool(save);
  const query = new URLSearchParams(location.search);
  const wardrobeShop = location.pathname === '/wardrobe' &&
    (query.get(QUERY) === SHOP_DESTINATION || query.get(QUERY) === 'hair-salon' || query.get(LIBRARY_QUERY) === 'tutoring');
  const storyRoute = ['/home', '/orientation', '/first-week', '/story'].includes(location.pathname);
  const resume = (...params: string[]) => {
    if (location.state?.[ENTRY_KEY]) {
      navigate(-1);
    } else {
      params.forEach(param => query.delete(param));
      navigate({ pathname: location.pathname, search: query.toString(), hash: location.hash }, {
        replace: true, preventScrollReset: true,
      });
    }
  };
  if (save.character && storyRoute && query.get(PIXEL_QUERY) === '1') {
    return <StoryPixelDialog close={() => resume(PIXEL_QUERY)} leaveLabel={CAMPUS_EXPLORE_COPY[locale].resume} rtl={locale === 'ar'}/>;
  }
  if (!school || !(wardrobeShop || storyRoute) || !query.has(QUERY)) return null;
  return <ExplorationDialog school={school} resume={() => resume(QUERY, LIBRARY_QUERY)}/>;
}

function StoryPixelDialog({ close, leaveLabel, rtl }: { close: () => void; leaveLabel: string; rtl: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    return () => element?.close();
  }, []);

  return <dialog ref={dialog} className="campus-explore campus-explore--pixel" dir={rtl ? 'rtl' : 'ltr'}
    aria-labelledby="pixel-break-title" onCancel={event => { event.preventDefault(); close(); }}>
    <PixelBreak close={close} leaveLabel={leaveLabel}/>
  </dialog>;
}

function ExplorationDialog({ school, resume }: { school: SchoolId; resume: () => void }) {
  const { save, updateSave } = useSaveContext();
  const location = useLocation();
  const navigate = useNavigate();
  const currentQuery = new URLSearchParams(location.search);
  const requestedRoom = currentQuery.get(QUERY);
  const libraryParam = currentQuery.get(LIBRARY_QUERY);
  const tutoring = libraryParam === 'tutoring';
  const libraryView: LibraryView = libraryParam === 'shelf' || isBookId(libraryParam) ? libraryParam : 'main';
  const { locale, t } = useLocale();
  const copy = CAMPUS_EXPLORE_COPY[locale];
  const dialog = useRef<HTMLDialogElement>(null);
  const roomPanel = useRef<HTMLElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const leaveGuard = useRef<(() => boolean) | null>(null);
  const setLeaveGuard = useCallback((guard: (() => boolean) | null) => { leaveGuard.current = guard; }, []);
  const resumeCampus = () => { if (leaveGuard.current?.() !== false) resume(); };
  const [destination, setDestination] = useState<CampusDestination>(() => {
    if (tutoring || libraryView !== 'main') return 'library';
    return requestedRoom === SHOP_DESTINATION || requestedRoom === 'hair-salon' ? requestedRoom : 'courtyard';
  });
  const [kitchenOpen, setKitchenOpen] = useState(false);
  const [lunchOpen, setLunchOpen] = useState(false);
  const [gymPractice, setGymPractice] = useState(false);
  const [rehearsalProgress, setRehearsalProgress] = useState(0);
  const [fitnessFromWing, setFitnessFromWing] = useState(false);
  const [outfitDraft, setOutfitDraft] = useState<CampusOutfit | null>(null);
  const [showFitting, setShowFitting] = useState(false);
  const [pixelOpen, setPixelOpen] = useState(false);
  const pixelEntry = useRef<HTMLDivElement>(null);
  const restorePixelFocus = useRef(false);
  const closePixel = () => {
    restorePixelFocus.current = true;
    setPixelOpen(false);
  };
  const inMusicRoom = destination === 'music-room';
  const [returning, setReturning] = useState(() => Boolean(save.campusExploration?.visited.includes('courtyard')));
  const [activity, setActivity] = useState<'talk' | 'lap' | null>(null);
  const roomCopy = ROOM_ACTIVITY_COPY[locale];
  const [result, setResult] = useState<keyof typeof copy | 'lunchSchool' | 'lunchHobbies' | null>(null);
  const feedback = result === 'lunchSchool' || result === 'lunchHobbies' ? roomCopy[result] : result && copy[result];
  const appearance = save.character!.appearanceId;
  const child = save.character?.ageStage === 'child';
  const fitting = destination === 'clothing-shop' || destination === 'hair-salon';
  const atRink = destination === 'ice-rink';
  const atWorkshop = destination === 'club-workshop';
  const atField = destination === 'sports-field';
  const atFitness = destination === 'fitness-room';
  const atArt = destination === 'arts-room';
  const atGarden = destination === 'garden';
  const courtyard = destination === 'courtyard';
  const cafeteria = destination === 'cafeteria';
  const kitchen = cafeteria && kitchenOpen;
  const lunch = cafeteria && lunchOpen && !kitchen;
  const kitchenCopy = KITCHEN_COPY[locale];
  const library = destination === 'library';
  const libraryDetail = library && (libraryView !== 'main' || tutoring);
  const immersive = courtyard || library;
  const atGym = destination === 'sports-gym';
  const atWing = destination === 'athletics-wing';
  const atDrama = destination === 'drama-room';
  const fullRoom = immersive || cafeteria || atGym || atWing || atDrama || atWorkshop || atRink || atFitness;
  const anchor = roomAnchors[destination];
  const roomBackground = gymPractice ? GYM_PRACTICE_BACKGROUND : explorationBackground(school, destination);
  const backdrop = kitchen ? KITCHEN_BACKGROUND : library ? librarySceneBackground(school, tutoring ? 'main' : libraryView) : roomBackground;
  const backdropFallback = kitchen || courtyard ? undefined
    : cafeteria ? '/assets/backgrounds/bg_school_cafeteria_v001.webp'
      : library ? '/assets/backgrounds/bg_school_library_study_v001.webp' : undefined;
  const uniformSprite = !child ? resolveTeenUniform(appearance, school) : undefined;
  const uniform = !fitting && appliedCampusOutfit(save) === 'uniform';
  const preview = resolveCampusLook(save, fitting ? outfitDraft ?? undefined : undefined);
  const playerFacesRight = preview.facesRight;
  const playerArt = useDyedCasualSpriteResult(preview.src, save);
  const playerSprite = playerArt.src;
  const minaName = locale.startsWith('zh') ? '米娜' : 'Mina';
  const peer = playerFacesRight
    ? { name: locale.startsWith('zh') ? '俊' : 'Jun', sprite: '/assets/characters/playtest-looks/jun-tutoring-left.webp', mirror: false }
    : { name: minaName, mirror: true, sprite: child ? FRIEND_MINA_SPRITES_FACE_RIGHT['supportive-listening']
      : uniform ? FRIEND_MINA_TEEN_UNIFORM_LISTENING_SPRITES_FACE_RIGHT[school]
      : FRIEND_MINA_TEEN_CASUAL_SPRITES_FACE_RIGHT.listening };

  const minaPresent = !child && (destination === 'cafeteria' || destination === 'courtyard') &&
    (activity === 'talk' || result === 'chatDone' || result === 'lunchSchool' || result === 'lunchHobbies');
  const minaSprite = uniform ? FRIEND_MINA_TEEN_UNIFORM_LISTENING_SPRITES_FACE_RIGHT[school]
    : FRIEND_MINA_TEEN_CASUAL_SPRITES_FACE_RIGHT.listening;

  const foregroundPeer = tutoring && library ? peer : courtyard && minaPresent
    ? { name: minaName, sprite: minaSprite, mirror: true } : undefined;

  useEffect(() => {
    if (!pixelOpen && restorePixelFocus.current) {
      restorePixelFocus.current = false;
      pixelEntry.current?.querySelector('button')?.focus({ preventScroll: true });
    }
  }, [pixelOpen]);

  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    updateSave(current => campusVisit(current, destination));
    return () => element?.close();
  }, [updateSave]);

  useEffect(() => {
    if (!gymPractice) {
      if (dialog.current) dialog.current.scrollTop = 0;
      if (roomPanel.current) roomPanel.current.scrollTop = 0;
      heading.current?.focus({ preventScroll: true });
    }
  }, [destination, gymPractice, kitchen, lunch, libraryView, tutoring]);

  function goToLibrary(view: LibraryView | 'tutoring') {
    const query = new URLSearchParams(location.search);
    if (view === 'main') query.delete(LIBRARY_QUERY);
    else query.set(LIBRARY_QUERY, view);
    if (view !== 'tutoring' && requestedRoom === 'hair-salon') {
      query.set(QUERY, location.pathname === '/wardrobe' ? SHOP_DESTINATION : '1');
    }
    navigate({ pathname: location.pathname, search: query.toString(), hash: location.hash }, {
      replace: true, state: location.state, preventScrollReset: true,
    });
    if (dialog.current) dialog.current.scrollTop = 0;
  }

  function travel(next: CampusDestination, openTutoring = false) {
    if (next === destination || leaveGuard.current?.() === false) return;
    if (next === 'hair-salon' || requestedRoom === 'hair-salon' || openTutoring) {
      const query = new URLSearchParams(location.search);
      const salonContext = next === 'hair-salon' || (openTutoring && destination === 'hair-salon');
      query.set(QUERY, salonContext ? 'hair-salon' : location.pathname === '/wardrobe' ? SHOP_DESTINATION : '1');
      if (openTutoring) query.set(LIBRARY_QUERY, 'tutoring');
      else query.delete(LIBRARY_QUERY);
      navigate({ pathname: location.pathname, search: query.toString(), hash: location.hash }, {
        replace: true, state: location.state, preventScrollReset: true,
      });
    } else if (libraryDetail) goToLibrary('main');
    setKitchenOpen(false);
    setLunchOpen(false);
    setRehearsalProgress(0);
    setReturning(Boolean(save.campusExploration?.visited.includes(next)));
    setOutfitDraft(null);
    setShowFitting(false);
    setActivity(null);
    setResult(null);
    setFitnessFromWing(destination === 'athletics-wing' && next === 'fitness-room');
    setDestination(next);
    setGymPractice(false);
    updateSave(current => campusVisit(current, next));
  }

  function complete(message: Exclude<typeof result, null>, event?: Parameters<typeof campusReward>[1]) {
    if (event) updateSave(current => campusReward(current, event));
    setActivity(null);
    setResult(message);
  }

  const destinations = CAMPUS_DESTINATIONS.filter(id => id !== 'residence-common-room' || canVisitResidence(save));
  const life = campusLifeCopy(locale);
  const gym = gymDrillCopy(locale);
  const lifeActivity = LIFE_ACTIVITY_ROOMS.find(room => room === destination);
  const destinationName = (id: CampusDestination) => id === 'music-room' ? musicRoomCopy(locale).title
    : id === 'athletics-wing' ? gym.wing
    : id in life ? life[id as keyof typeof life] : copy[id as keyof typeof copy];
  const shopCopy = SHOP_COPY[locale];
  const startTutoring = () => {
    if (library) goToLibrary('tutoring');
    else travel('library', true);
  };
  const destinationList = <nav className="campus-explore__destinations" aria-label={copy.explore}>
    {destinations.map(id => <Button key={id} variant={destination === id ? 'primary' : 'secondary'}
      aria-current={destination === id ? 'location' : undefined} onClick={() => travel(id)}>{destinationName(id)}</Button>)}
  </nav>;
  const destinationPicker = <label className="courtyard-destination-picker">{copy.explore}
    <select value={destination} onChange={event => travel(event.target.value as CampusDestination)}>
      {destinations.map(id => <option key={id} value={id}>{destinationName(id)}</option>)}
    </select>
  </label>;
  return <dialog ref={dialog} className={`campus-explore${pixelOpen ? ' campus-explore--pixel' : ''}${inMusicRoom ? ' campus-explore--music' : ''}${fitting ? ' campus-explore--fitting' : ''}${(fullRoom || atArt || atGarden) && !pixelOpen ? ' campus-explore--room' : ''}${courtyard ? ' campus-explore--courtyard' : ''}${cafeteria ? ' campus-explore--cafeteria' : ''}${library ? ' campus-explore--library' : ''}${atField ? ' campus-explore--sports-field' : ''}${atFitness ? ' campus-explore--fitness-room' : ''}${atWorkshop ? ' campus-explore--workshop' : ''}${atRink ? ' campus-explore--rink' : ''}${atArt ? ' campus-explore--art-room' : ''}${atGarden ? ' campus-explore--garden' : ''}`} dir={locale === 'ar' ? 'rtl' : 'ltr'}
    style={{ '--campus-school-accent': getSchoolById(school)?.themeColor,
      '--campus-fitting-scene': fitting ? `url("${roomBackground}")` : undefined } as CSSProperties}
    aria-labelledby={pixelOpen ? 'pixel-break-title' : 'campus-explore-heading'} onCancel={event => { event.preventDefault(); if (pixelOpen) closePixel(); else if (lunch) setLunchOpen(false); else resumeCampus(); }}>
    {pixelOpen ? <PixelBreak close={closePixel}/> : <>
    {fullRoom && <StoryBackground src={backdrop} fallback={backdropFallback}/>}
    <header className="campus-explore__nav">
      <Button onClick={resumeCampus}>{location.pathname === '/wardrobe' ? t.homeNavWardrobe : copy.resume}</Button>
      {destination !== 'courtyard' && <Button variant="secondary" onClick={() => travel('courtyard')}>{copy.back}</Button>}
      {(inMusicRoom || courtyard || kitchen || atField || atFitness || atGarden) && <MusicRoomMute/>}
    </header>
    {lunch ? <CafeteriaLunch schoolName={t[`schoolName_${school}` as keyof typeof t]}
      onBack={() => setLunchOpen(false)} onFinish={() => { setLunchOpen(false); complete('lunchDone', 'lunch'); }}/> : inMusicRoom ? <>
      <h1 className="sr-only" id="campus-explore-heading" tabIndex={-1} ref={heading}>{destinationName(destination)}</h1>
      <MusicRoom school={school} back={() => travel('courtyard')}/>
    </> : atField ? <SportsField school={school} schoolName={t[`schoolName_${school}` as keyof typeof t]}
      title={copy['sports-field']} player={playerSprite}
      age={save.character!.ageStage} mirror={!playerFacesRight}>
      {destinationPicker}
      {destinationList}
      <div className="campus-explore__actions">
        <Button onClick={() => complete('catchDone')}>{copy.catch}</Button>
        {activity !== 'lap' && <Button onClick={() => { setResult(null); setActivity('lap'); }}>{copy.lap}</Button>}
      </div>
      {activity === 'lap' && <fieldset>
        <legend>{copy.lapQ}</legend>
        <Button onClick={() => complete('lapDone')}><bdi dir="ltr">0 m</bdi></Button>
        <Button onClick={() => setResult('lapHint')}><bdi dir="ltr">400 m</bdi></Button>
      </fieldset>}
      {result && <p className="campus-explore__result" role="status">{feedback}</p>}
    </SportsField> : atFitness ? <FitnessRoom schoolName={t[`schoolName_${school}` as keyof typeof t]}
      title={life['fitness-room']} background={explorationBackground(school, 'fitness-room')} player={playerSprite} child={child} mirror={!playerFacesRight}>
      {fitnessFromWing && <div><Button variant="secondary" onClick={() => travel('athletics-wing')}>{gym.backToWing}</Button></div>}
      {destinationPicker}
      {destinationList}
    </FitnessRoom> : atArt ? <ArtStudio school={school} schoolName={t[`schoolName_${school}` as keyof typeof t]}
      arrival={explorationBackground(school, 'arts-room')} title={copy['arts-room']} sprite={playerSprite} child={child} mirror={!playerFacesRight} setLeaveGuard={setLeaveGuard}>
      {destinationPicker}
      {destinationList}
      <div><Button variant="secondary" onClick={() => travel('music-room')}>{musicRoomCopy(locale).title}</Button></div>
    </ArtStudio> : atGarden ? <CampusGarden title={copy.garden} schoolName={t[`schoolName_${school}` as keyof typeof t]}
      player={playerSprite} child={child} mirror={!playerFacesRight}>
      {destinationPicker}
      {destinationList}
    </CampusGarden> : atRink ? <IceRink appearance={appearance} child={child} background={explorationBackground(school, 'ice-rink')}
      title={destinationName(destination)} schoolName={t[`schoolName_${school}` as keyof typeof t]}>
      {destinationPicker}
      {destinationList}
    </IceRink> : <div className="campus-explore__scene">
      {fitting ? null : immersive ?
        <div className="campus-foreground" data-location={tutoring ? 'tutoring' : destination} data-pair={Boolean(foregroundPeer)}>
          {(courtyard || tutoring || libraryView === 'main' || libraryView === 'shelf') && <div className="campus-foreground__player">
            <img className={!playerFacesRight ? 'campus-cast-mirror' : undefined}
              src={playerSprite || undefined} alt={save.character?.displayName ?? ''}/>
          </div>}
          {foregroundPeer && <div className="campus-foreground__peer">
            <img className={foregroundPeer.mirror ? 'campus-cast-mirror' : undefined} src={foregroundPeer.sprite} alt={foregroundPeer.name}/>
          </div>}
        </div> : kitchen ?
        <KitchenStage player={playerSprite} appearance={appearance} child={child} mirror={!playerFacesRight}/> : cafeteria ?
        <CafeteriaStage school={school} player={playerSprite} child={child} facesRight={playerFacesRight}
          mina={minaPresent} uniformMina={uniform ? minaSprite : undefined}/> :
        <GroundedStage className="campus-grounded-room" background={fullRoom ? undefined : roomBackground}>
          {atDrama && rehearsalProgress >= 1 && <GroundedFigure role="stage-prop"
            src="/assets/props/drama-rehearsal-stage/lantern-chest.webp" at={[.39, .53, .14]} alignSole/>}
          {atDrama && rehearsalProgress >= 3 && <GroundedFigure role="performer" src={minaSprite}
            at={[.51, .54, .30]} mirror alignSole/>}
          {atDrama && rehearsalProgress >= 2 && <GroundedFigure role="microphone"
            src="/assets/props/drama-rehearsal-stage/microphone-stand.webp" at={[.55, .55, .23]} alignSole/>}
          {anchor && <GroundedFigure src={playerSprite} at={[anchor[0], anchor[1], anchor[2] * (child ? .68 : 1)]} role="player" mirror={!playerFacesRight}/>}
        </GroundedStage>}

      <section className="campus-explore__panel" ref={roomPanel}>
        <p>{t[`schoolName_${school}` as keyof typeof t]}</p>
        <h1 id="campus-explore-heading" tabIndex={-1} ref={heading}>{library && tutoring ? shopCopy.tutoring : libraryDetail ? LIBRARY_COPY[locale][libraryView === 'shelf' ? 'research' : 'desk'] : kitchen ? kitchenCopy.room : destinationName(destination)}</h1>
        <AppearanceNotice art={playerArt}/>
        {courtyard && <div ref={pixelEntry}>
          <Button className="pixel-entry" onClick={() => { dialog.current?.scrollTo(0, 0); setPixelOpen(true); }}>
            <img src={PIXEL_LOGO} alt=""/>{PIXEL_COPY[locale].entry}
          </Button>
        </div>}
        {!fitting && !libraryDetail && !kitchen && <p>{returning ? copy.revisit : copy.welcome}</p>}
        {cafeteria && !kitchen && <p>{copy[school]}</p>}
        {!libraryDetail && !kitchen && destinationPicker}
        {!fitting && !atGym && !atWing && !atDrama && !atWorkshop && !libraryDetail && !kitchen && destinationList}
        {atWing && <>
          <div className="campus-explore__actions">
            <Button onClick={() => travel('sports-gym')}>{gym.enter}</Button>
            <Button variant="secondary" onClick={() => travel('fitness-room')}>{life['fitness-room']}</Button>
          </div>
          {destinationList}
        </>}
        {atWorkshop && <WorkshopGlider/>}
        {lifeActivity && <RoomSequence activity="rehearsal" progress={rehearsalProgress} onProgress={setRehearsalProgress}/>}
        <div className="campus-explore__actions">
          {cafeteria && !kitchen && <>
            <Button onClick={() => { setActivity(null); setResult(null); setLunchOpen(true); }}>{copy.lunch}</Button>
            <Button variant="secondary" onClick={() => setKitchenOpen(true)}>{kitchenCopy.enter}</Button>
          </>}
          {!child && !kitchen && (cafeteria || courtyard) && activity !== 'talk' &&
            <Button onClick={() => { setResult(null); setActivity('talk'); }}>{copy.talk}</Button>}
          {activity === 'talk' && !kitchen && <>
            <Button onClick={() => complete(cafeteria ? 'lunchSchool' : 'chatDone', 'mina-chat')}>{copy.school}</Button>
            <Button onClick={() => complete(cafeteria ? 'lunchHobbies' : 'chatDone', 'mina-chat')}>{copy.hobbies}</Button>
          </>}
          {library && !libraryDetail && <>
            <Button onClick={() => complete('note', 'library-note')}>{copy.read}</Button>
            <Button variant="secondary" onClick={startTutoring}>{shopCopy.tutoring}</Button>
          </>}
          {destination === 'residence-common-room' &&
            <Button onClick={() => complete('quiet', 'residence-rest')}>{copy.rest}</Button>}
        </div>
        {kitchen && <CafeteriaKitchen exit={() => setKitchenOpen(false)}/>}
        {library && (tutoring ? <>
          <PeerTutoring peerName={peer.name} back={() => goToLibrary('main')}/>
          {requestedRoom === 'hair-salon' && <div><Button data-salon-return variant="secondary" onClick={() => travel('hair-salon')}>{SALON_DYE_COPY[locale].back}</Button></div>}
        </> : <LibraryActivity view={libraryView} go={goToLibrary}/>)}
        {lifeActivity && <>
          <CampusLifeActivity key={lifeActivity}/>
          {destinationList}
        </>}
        {atGym && <>
          <Button variant="secondary" onClick={() => travel('athletics-wing')}>{gym.backToWing}</Button>
          <GymDrills onPractice={() => setGymPractice(true)}/>
          {destinationList}
        </>}
        {fitting && <>
          {destination === SHOP_DESTINATION ? <>
            <CampusBoutique school={school} tutoring={startTutoring}/>
            <div><Button variant="secondary" aria-expanded={showFitting} onClick={() => {
              if (showFitting) setOutfitDraft(null);
              setShowFitting(!showFitting);
            }}>{shopCopy.tryOn}</Button></div>
            {showFitting && <CampusFittingRoom draft={outfitDraft} setDraft={setOutfitDraft}/>}
          </> : <HairStudio uniformSprite={uniformSprite} onTutoring={startTutoring}/>}
          {destinationList}
        </>}
        {result && !kitchen && <p className="campus-explore__result" role="status">{feedback}</p>}
      </section>
    </div>}
    </>}
  </dialog>;
}
