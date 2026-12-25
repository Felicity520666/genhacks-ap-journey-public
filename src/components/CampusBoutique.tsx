import { APPEARANCE_COPY } from '../data/appearanceCopy';
import { useNavigate } from 'react-router-dom';
import { FORMAL_COPY } from '../data/formalCopy';
import { isPaidPromOutfit } from '../data/formalOutfits';
import { useState } from 'react';
import { availableClothes, coinBalance, DEPARTMENTS, purchaseClothes, type Department, type ShopItemId } from '../data/campusShop/catalog';
import { clothingName, coinLabel, SHOP_COPY } from '../data/campusShop/copy';
import { hasWearableShopArt, resolveCampusLook } from '../data/campusLook';
import { useDyedCasualSpriteResult } from '../hooks/useDyedCasualSprite';
import { useSaveContext } from '../hooks/SaveContext';
import { fill } from '../i18n/copy';
import { useLocale } from '../i18n/LocaleContext';
import type { SchoolId } from '../types/save';
import Button from './Button';

export default function CampusBoutique({ school, tutoring }: { school: SchoolId; tutoring: () => void }) {
  const { locale, t } = useLocale();
  const copy = SHOP_COPY[locale];
  const artCopy = APPEARANCE_COPY[locale];
  const navigate = useNavigate();
  const { save, updateSave } = useSaveContext();
  const [department, setDepartment] = useState<Department>('everyday');
  const [chosen, setChosen] = useState<ShopItemId>();
  const [purchased, setPurchased] = useState<ShopItemId>();
  const departments = DEPARTMENTS;
  const [confirming,setConfirming]=useState<ShopItemId>();
  const formalCopy=FORMAL_COPY[locale];
  const visibleDepartment = departments.includes(department) ? department : 'everyday';
  const stock = availableClothes(school, save).filter(item => item.department === visibleDepartment);
  const preview = stock.find(item => item.id === chosen) ?? stock[0];
  const schoolName = t[`schoolName_${school}` as keyof typeof t];
  const owned = save.wardrobe.includes(preview.id);
  const wearable = hasWearableShopArt(save, preview.id);
  const source = resolveCampusLook(save, preview.id, true).src;
  const art = useDyedCasualSpriteResult(wearable ? source : '', save);
  const formal=isPaidPromOutfit(preview.id);
  const ready=wearable&&(art.status==='ready'||formal);
  const buy=(confirmed=false)=>{updateSave(current=>hasWearableShopArt(current,preview.id)?purchaseClothes(current,preview.id,confirmed):{});setPurchased(preview.id);setConfirming(undefined);};
  const balance = coinBalance(save);
  const missing = Math.max(0, preview.price - balance);

  return <div className="campus-shop">
    <div className="shop-wallet">
      <p><strong>{copy.wallet}</strong> <bdi>{coinLabel(locale, balance)}</bdi></p>
      <Button variant="secondary" onClick={tutoring}>{copy.tutoring}</Button>
    </div>
    <nav className="shop-departments" aria-label={copy.departments}>
      {departments.map(id => <Button key={id} variant="secondary" data-shop-department={id}
        aria-pressed={visibleDepartment === id} onClick={() => { setDepartment(id); setChosen(undefined); setPurchased(undefined); setConfirming(undefined); }}>{copy[id]}</Button>)}
    </nav>
    <div className="shop-rack" role="group" aria-label={copy.racks}>
      {stock.map(item => <Button key={item.id} variant="secondary" data-shop-item={item.id} aria-pressed={preview.id === item.id}
        onClick={() => { setChosen(item.id); setPurchased(undefined); setConfirming(undefined); }}>
        <img src={item.src} alt="" loading="lazy"/>
        <span>{clothingName(locale, item, schoolName)}</span>
      </Button>)}
    </div>
    <article className="shop-preview" data-shop-preview={preview.id} data-avatar-status={art.status} data-art-diagnosis={wearable ? (art.status === 'unavailable' ? 'registered-load-failed' : art.status) : 'unregistered-look'}>
      <div className="shop-preview__figure"><img src={art.src || preview.src} alt=""/></div>
      <div>
        <h2>{clothingName(locale, preview, schoolName)}</h2>
        <p><bdi>{coinLabel(locale, preview.price)}</bdi></p>
        {formal && <p data-formal-only>{formalCopy.only} {formalCopy.freeChoice}</p>}
        {!wearable || art.status === 'unavailable' ? <p role="status">{artCopy.unavailable}</p> : art.status === 'pending' ? <p role="status">{artCopy.loading}</p> : null}
        {owned ? <p role="status">{purchased === preview.id ? artCopy.receipt : copy.owned}</p> : <>
          {missing > 0 && <p role="status">{fill(copy.short, { count: new Intl.NumberFormat(locale).format(missing) })}</p>}
          <Button disabled={missing > 0 || !ready} data-shop-buy={preview.id} onClick={() => {
            if(formal)setConfirming(preview.id);else buy();
          }}>{copy.buy}</Button>
          {formal && confirming===preview.id && <div role="group" data-formal-confirm><p>{formalCopy.confirm}</p><Button disabled={missing>0||!ready} onClick={()=>buy(true)}>{formalCopy.confirmBuy}</Button><Button variant="secondary" onClick={()=>setConfirming(undefined)}>{formalCopy.cancel}</Button></div>}
        </>}
        {owned && <Button variant="secondary" onClick={() => navigate('/wardrobe')}>{artCopy.goWardrobe}</Button>}
      </div>
    </article>
  </div>;
}
