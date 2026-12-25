import { useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import Button from '../components/Button';
import { openCampusShop } from '../components/CampusExploration';
import { campusSchool } from '../data/campusExploration';
import { appliedCampusOutfit, equipCampusOutfit, resolveCampusLook, type CampusOutfit } from '../data/campusLook';
import { useDyedCasualSpriteResult } from '../hooks/useDyedCasualSprite';
import { APPEARANCE_COPY } from '../data/appearanceCopy';
import AppearanceNotice from '../components/AppearanceNotice';
import { coinBalance, ownedClothes } from '../data/campusShop/catalog';
import { clothingName, coinLabel, SHOP_COPY } from '../data/campusShop/copy';
import { STUDY_DESK_COPY } from '../data/studyDesk/copy';
import { COZY_OUTFIT } from '../data/studyDesk/progress';
import { SHOWCASE_DAY_COPY } from '../data/showcaseDay';
import { isPromUnlocked, canSelectPromOutfit, selectPromOutfit, promSource, freePromClaim } from '../data/promProgress';
import { FORMAL_COPY } from '../data/formalCopy';
import { isPaidPromOutfit } from '../data/formalOutfits';
import { PROM_NIGHT_COPY } from '../data/promNight';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { CHILD_SPRITES_FACE_LEFT, TEEN_SPRITES_FACE_LEFT, resolveTeenUniform } from '../data/sprites';
import type { PromOutfit } from '../types/save';

type Tab = 'all' | 'everyday' | 'uniform' | 'formal' | 'merch' | 'sportswear';
const wardrobeArt = '/assets/backgrounds/campus-life/home-wardrobe.webp';
const TAB_COPY = {
  en: ['All', 'School Uniform', 'Prom'], es: ['Todo', 'Uniforme escolar', 'Baile'], fr: ['Tout', 'Uniforme scolaire', 'Bal'],
  de: ['Alle', 'Schuluniform', 'Abschlussball'], 'pt-BR': ['Tudo', 'Uniforme escolar', 'Baile'],
  hi: ['सभी', 'स्कूल यूनिफ़ॉर्म', 'प्रॉम'], ko: ['전체', '교복', '프롬'], ja: ['すべて', '制服', 'プロム'],
  'zh-CN': ['全部', '校服', '舞会'], 'zh-TW': ['全部', '制服', '舞會'], ar: ['الكل', 'الزي المدرسي', 'الحفل'],
} as const;

export default function Wardrobe() {
  const nav = useNavigate();
  const location = useLocation();
  const [query] = useSearchParams();
  const { save, updateSave } = useSaveContext();
  const { locale, t } = useLocale();
  const copy = SHOWCASE_DAY_COPY[locale];
  const shop = SHOP_COPY[locale];
  const requested = query.get('tab');
  const canEquipProm = isPromUnlocked(save);
  const formalCopy=FORMAL_COPY[locale];
  const hasFormal=ownedClothes(save).some(item=>isPaidPromOutfit(item.id));
  const [tab, setTab] = useState<Tab>(requested === 'prom' && (canEquipProm || hasFormal) ? 'formal' : requested === 'uniform' ? 'uniform' : 'all');
  const school = campusSchool(save);
  const issued = Boolean((save.entranceSeason.selectedSchool ?? save.schoolId) && save.firstTerm.uniformIssued);
  const worn = appliedCampusOutfit(save);
  const appearance = save.character?.appearanceId;
  const schoolId = school;
  const everyday = appearance && (save.character?.ageStage === 'child'
    ? CHILD_SPRITES_FACE_LEFT[appearance].listening : TEEN_SPRITES_FACE_LEFT[appearance]);
  const current = useDyedCasualSpriteResult(save.character ? resolveCampusLook(save).src : '', save);
  const uniformSource = appearance && schoolId ? resolveTeenUniform(appearance, schoolId) : undefined;
  const purchased = ownedClothes(save);
  const [all, uniform, prom] = TAB_COPY[locale];
  const tabs: [Tab, string][] = [['all', all], ['everyday', shop.everyday]];
  if (issued) tabs.push(['uniform', uniform]);
  if (purchased.some(item => item.department === 'merch')) tabs.push(['merch', shop.merch]);
  if (purchased.some(item => item.department === 'sportswear')) tabs.push(['sportswear', shop.sportswear]);
  if (canEquipProm || hasFormal) tabs.push(['formal', purchased.some(item => item.department === 'formal') ? shop.formal : prom]);
  const visible = tabs.some(([id]) => id === tab) ? tab : 'all';
  const title = canEquipProm && visible === 'formal' ? copy.wardrobeTitle : t.homeNavWardrobe;
  const visiblePurchased = purchased.filter(item => visible === 'all' || item.department === visible);

  function wear(outfit: CampusOutfit) {
    updateSave(current => equipCampusOutfit(current, outfit));
  }

  function chooseProm(selectedOutfit: PromOutfit) {
    updateSave(current=>selectPromOutfit(current,selectedOutfit));
  }

  return <main className="wardrobe-screen" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
    <nav className="story__topnav">
      <Button variant="secondary" onClick={() => nav('/home')}>{t.navHome}</Button>
      <span>{title}</span>
      <Button variant="secondary" onClick={() => nav('/')}>{t.navMenu}</Button>
    </nav>
    <div className="wardrobe-layout">
      <div className="wardrobe-room-art" style={{ backgroundImage: `url("${wardrobeArt}")` }} aria-hidden="true"/>
      <section className="wardrobe-panel">
        <div className="wardrobe-heading">
          <h1>{title}</h1>
          {save.character && <><p>{shop.closet}</p>
          <AppearanceNotice art={current}/></>}
        </div>
        {!save.character ? <Button onClick={() => nav('/home')}>{copy.returnHome}</Button> : <>
          <div className="shop-wallet">
            <p><strong>{shop.wallet}</strong> <bdi>{coinLabel(locale, coinBalance(save))}</bdi></p>
            {school ? <Button onClick={() => nav({ pathname: location.pathname, search: openCampusShop(location.search) }, {
              state: { ...location.state, campusBreak: true }, preventScrollReset: true,
            })}>{shop.goShop}</Button> : <p>{shop.shopUnlock}</p>}
          </div>
          <nav className="wardrobe-tabs" aria-label={shop.closet}>
            {tabs.map(([id, name]) => <Button key={id} variant="secondary" aria-pressed={visible === id} data-wardrobe-tab={id}
              onClick={() => setTab(id)}>{name}</Button>)}
          </nav>
          <div className="wardrobe-options wardrobe-inventory">
            {(visible === 'all' || visible === 'everyday') &&
              <OutfitCard id="default" src={everyday} name={shop.everyday} status={worn === 'default' ? shop.equipped : shop.owned}
                action={ready => worn !== 'default' && <Button variant="secondary" disabled={!ready} onClick={() => wear('default')}>{shop.equip}</Button>}/>}
            {issued && (visible === 'all' || visible === 'uniform') &&
              <OutfitCard id="school-uniform" src={uniformSource} name={uniform} status={worn === 'uniform' ? shop.equipped : shop.owned}
                action={ready => worn !== 'uniform' && <Button variant="secondary" disabled={!ready} onClick={() => wear('uniform')}>{shop.equip}</Button>}/>}
            {visiblePurchased.map(item =>
              <OutfitCard key={item.id} id={item.id}
                name={item.id === COZY_OUTFIT && save.studyDesk.gifts.length ? STUDY_DESK_COPY[locale].cozy
                  : clothingName(locale, item, item.school ? t[`schoolName_${item.school}` as keyof typeof t] : undefined)}
                src={isPaidPromOutfit(item.id)?promSource(save,item.id):resolveCampusLook(save, item.id).src} hanger={item.src}
                status={isPaidPromOutfit(item.id)?(save.prom.selectedOutfit===item.id?formalCopy.selected:shop.owned):worn === item.id ? shop.equipped : shop.owned}
                promOnly={isPaidPromOutfit(item.id)}
                action={ready => isPaidPromOutfit(item.id)?<><Button variant="secondary" disabled>{shop.equip}</Button><Button disabled={!canSelectPromOutfit(save,item.id)||save.prom.selectedOutfit===item.id} onClick={()=>chooseProm(item.id as PromOutfit)}>{formalCopy.choose}</Button></>:worn !== item.id && <Button variant="secondary" disabled={!ready} onClick={() => wear(item.id)}>{shop.equip}</Button>}/>)}
            {canEquipProm && (visible === 'all' || visible === 'formal') &&
              (['classic', 'modern'] as const).map(id => <OutfitCard key={id} id={id} src={promSource(save,id)} promOnly
                name={copy[id]} status={save.prom.selectedOutfit===id?formalCopy.selected:freePromClaim(save) && freePromClaim(save)!==id?formalCopy.claimed:formalCopy.freeChoice}
                action={() => <><Button variant="secondary" disabled>{shop.equip}</Button><Button disabled={!canSelectPromOutfit(save,id)||save.prom.selectedOutfit===id} onClick={()=>chooseProm(id)}>{formalCopy.choose}</Button></>}/>)}

          </div>
          {(visible === 'all' || visible === 'formal') && canEquipProm && <div className="wardrobe-confirm">
            {canEquipProm && <Button onClick={() => nav('/prom-night')}>{PROM_NIGHT_COPY[locale].goProm}</Button>}
            <Button variant="secondary" onClick={() => nav('/showcase-day')}>{copy.invitationAgain}</Button>
          </div>}
        </>}
      </section>
    </div>
  </main>;
}

function OutfitCard({ id, name, src, hanger, status, action, promOnly }: {
  id: string; name: string; src?: string; hanger?: string; status: string; promOnly?: boolean; action?: (ready: boolean) => React.ReactNode;
}) {
  const { save } = useSaveContext();
  const { locale } = useLocale();
  const art = useDyedCasualSpriteResult(src ?? '', save);
  const copy = APPEARANCE_COPY[locale];
  const display = art.src || hanger;
  return <article className="wardrobe-card" data-wardrobe-item={id} data-avatar-status={art.status}>
    <div className="wardrobe-card__figure">
      {display ? <img src={display} alt="" loading="lazy"/> :
        <div className="wardrobe-hanger" aria-hidden="true"><span/></div>}
    </div>
    <h2>{name}</h2>
    <strong>{status}</strong>
    {promOnly && <p data-formal-only>{FORMAL_COPY[locale].only}</p>}
    {art.status !== 'ready' && <p role="status">{art.status === 'pending' ? copy.loading : copy.unavailable}</p>}
    {action?.(art.status === 'ready')}
  </article>;
}
