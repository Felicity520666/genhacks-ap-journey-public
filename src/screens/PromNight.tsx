import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import AppearanceNotice from '../components/AppearanceNotice';
import { GroundedFigure, GroundedStage, type StageCanvas } from '../components/GroundedStage';
import { useAvatarRender } from '../hooks/useRegisteredAvatar';
import { FORMAL_COPY } from '../data/formalCopy';
import { SHOWCASE_DAY_COPY } from '../data/showcaseDay';
import { CLOTHING } from '../data/campusShop/catalog';
import { clothingName } from '../data/campusShop/copy';
import { isFreePromOutfit } from '../data/formalOutfits';
import type { PromOutfit } from '../types/save';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { isPromUnlocked, resolvePromLook, availablePromSelections, canSelectPromOutfit, selectPromOutfit } from '../data/promProgress';
import { PROM_NIGHT_COPY } from '../data/promNight';
import { ASSET_MANIFEST } from '../data/assetManifest';
import { FINAL_EXAM_COPY } from '../data/finalExamCopy';
import { FRIEND_MINA_TEEN_PROM_FORMAL_FACE_LEFT } from '../data/sprites';
import type { SchoolId } from '../types/save';

const PROM_CANVAS: StageCanvas = [1600, 900];
const PROM_BACKGROUND = ASSET_MANIFEST.backgroundScenes['school-prom-gym']!;

export default function PromNight() {
  const nav = useNavigate();
  const { save, updateSave } = useSaveContext();
  const { locale, t } = useLocale();
  const copy = PROM_NIGHT_COPY[locale];
  const prom = save.prom;
  const look = resolvePromLook(save);
  const art = useAvatarRender(look.plan);
  const formalCopy=FORMAL_COPY[locale];
  const [selecting,setSelecting]=useState(false);
  const outfit = art.src;
  const appearance = save.character?.appearanceId;
  const school = (save.entranceSeason.selectedSchool ?? save.schoolId) as SchoolId | null;
  const ready = Boolean(isPromUnlocked(save) && appearance && school);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus({ preventScroll: true }), [prom.phase]);
  useEffect(() => {
    if (!ready) { nav('/home', { replace: true }); return; }
    if (!prom.attended && art.status==='ready' && !selecting) updateSave(current => ({ prom: { ...current.prom, attended: true } }));
  }, [ready, prom.attended, updateSave, nav, art.status, selecting]);

  if (!ready || !appearance || !school) return null;
  const patch = (next: Partial<typeof prom>) => updateSave(current => ({ prom: { ...current.prom, ...next } }));
  const roleLine = save.showcase.role === 'graph' ? copy.graph : copy.explain;
  const recoveryLine = save.showcaseDay.firstAttemptCorrect === false ? copy.recovered : copy.direct;
  function choose(id:PromOutfit){updateSave(current=>selectPromOutfit(current,id));setSelecting(false);}
  const choices=<><p>{formalCopy.freeChoice}</p><div className="story__choices">{availablePromSelections(save).map(id=>{
    const item=CLOTHING.find(x=>x.id===id);
    const name=isFreePromOutfit(id)?SHOWCASE_DAY_COPY[locale][id]:item?clothingName(locale,item):id;
    return <Button key={id} variant="secondary" disabled={!canSelectPromOutfit(save,id)} onClick={()=>choose(id)}>{name}</Button>
  })}</div></>;
  let body: React.ReactNode;
if(prom.phase==='arrival')body=<><h1 ref={heading} tabIndex={-1}>{copy.arrivalTitle}</h1><p>{copy.arrival}</p><Button onClick={()=>patch({phase:'choice'})}>{copy.enter}</Button></>;
else if(prom.phase==='choice')body=<><h1 ref={heading} tabIndex={-1}>{copy.ask}</h1><div className="story__choices"><Button variant="secondary" onClick={()=>patch({phase:'display-write',branch:'display'})}>{copy.display}</Button><Button variant="secondary" onClick={()=>patch({phase:'note-write',branch:'note'})}>{copy.note}</Button></div></>;
else if(prom.phase==='display-write')body=<><h1 ref={heading} tabIndex={-1}>{copy.displayTitle}</h1><p>{copy.displayText}</p><p className="prom-memory">{roleLine}</p><Button onClick={()=>patch({phase:'display-response'})}>{copy.place}</Button></>;
else if(prom.phase==='display-response')body=<><h1 ref={heading} tabIndex={-1}>{copy.publicEnd}</h1><p>{roleLine}</p><p>{recoveryLine}</p><p>{copy.classmate}</p><Button onClick={()=>patch({phase:'ending',completed:true})}>{copy.finish}</Button></>;
else if(prom.phase==='note-write')body=<><h1 ref={heading} tabIndex={-1}>{copy.noteTitle}</h1><p>{copy.noteText}</p><p className="prom-memory">{roleLine}</p><Button onClick={()=>patch({phase:'note-response'})}>{copy.give}</Button></>;
else if(prom.phase==='note-response')body=<><h1 ref={heading} tabIndex={-1}>{copy.privateEnd}</h1><p>{roleLine}</p><p>{recoveryLine}</p><p>{copy.mina}</p><Button onClick={()=>patch({phase:'ending',completed:true})}>{copy.finish}</Button></>;
else body=<><h1 ref={heading} tabIndex={-1}>{copy.endingTitle}</h1><p>{prom.branch==='display'?copy.displayEnding:copy.noteEnding}</p><div className="final-exam__actions">{prom.completed && <Button onClick={()=>nav('/final-exam')}>{FINAL_EXAM_COPY[locale].go}</Button>}<Button variant="secondary" onClick={()=>nav('/home')}>{copy.home}</Button></div></>;
  const playerFacesRight = look.facesRight;
  const minaOutfit = FRIEND_MINA_TEEN_PROM_FORMAL_FACE_LEFT;
  return <main className="prom-screen" dir={locale === 'ar' ? 'rtl' : undefined}>
    <nav className="story__topnav">
      <button className="story__nav-btn" onClick={() => nav('/home')}>{t.navHome}</button>
      <span>{copy.title}</span>
      <button className="story__nav-btn" onClick={() => nav('/')}>{t.navMenu}</button>
    </nav>
    <GroundedStage background={PROM_BACKGROUND} canvas={PROM_CANVAS} className="prom-stage">
      <GroundedFigure src={minaOutfit} canvas={PROM_CANVAS} role="mina" at={[.61, .88, .57]} alignSole/>
      <GroundedFigure src={!selecting?outfit:""} canvas={PROM_CANVAS} role="player" at={[.39, .88, .57]} mirror={!playerFacesRight} alignSole/>
    </GroundedStage>
    <section className="prom-panel">{selecting||!prom.selectedOutfit||!canSelectPromOutfit(save,prom.selectedOutfit)?choices:look.requiresHairConsent?<><p>{formalCopy.hairConsent}</p><Button onClick={()=>patch({originalHairForProm:true})}>{formalCopy.useOriginal}</Button><Button variant="secondary" onClick={()=>setSelecting(true)}>{formalCopy.choose}</Button></>:art.status==='ready'?<>{body}{prom.phase==='arrival'&&<Button variant="secondary" onClick={()=>setSelecting(true)}>{formalCopy.choose}</Button>}</>:<><AppearanceNotice art={art}/><Button variant="secondary" onClick={()=>setSelecting(true)}>{formalCopy.choose}</Button></>}</section>
  </main>;
}
