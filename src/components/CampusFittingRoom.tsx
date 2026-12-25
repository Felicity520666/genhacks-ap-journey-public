import { useState } from 'react';
import { campusLifeCopy } from '../data/campusLifeCopy';
import { appliedCampusOutfit, campusOutfits, equipCampusOutfit, isShopOutfit, resolveCampusLook, type CampusOutfit } from '../data/campusLook';
import { CLOTHING } from '../data/campusShop/catalog';
import { clothingName } from '../data/campusShop/copy';
import { useDyedCasualSpriteResult } from '../hooks/useDyedCasualSprite';
import { APPEARANCE_COPY } from '../data/appearanceCopy';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import Button from './Button';

export default function CampusFittingRoom({ draft, setDraft }: {
  draft: CampusOutfit | null;
  setDraft: (outfit: CampusOutfit | null) => void;
}) {
  const { locale } = useLocale();
  const { save, updateSave } = useSaveContext();
  const copy = campusLifeCopy(locale);
  const [saved, setSaved] = useState(false);
  const outfits = campusOutfits(save);
  const select = (outfit: CampusOutfit) => { setDraft(outfit); setSaved(false); };
  const applied = appliedCampusOutfit(save);
  const current = draft ?? applied;

  function apply() {
    if (draft === null || !outfits.includes(draft)) return;
    updateSave(current => equipCampusOutfit(current, draft));
    setDraft(null);
    setSaved(true);
  }

  return <div className="campus-life-activity">
    <div className="campus-fitting__options" role="group" aria-label={copy.preview}>
      {outfits.map(outfit => <LookTile key={outfit} label={isShopOutfit(outfit) ? clothingName(locale, CLOTHING.find(item => item.id === outfit)!) : outfit === 'uniform' ? copy.uniformPreview : copy[outfit]} src={resolveCampusLook(save, outfit).src}
        active={current === outfit} savedLabel={applied === outfit ? copy.savedLook : undefined} onClick={() => select(outfit)}/>)}
    </div>
    <div className="campus-explore__actions">
      <Button onClick={apply} disabled={draft === null}>{copy.apply}</Button>
      <Button variant="secondary" onClick={() => { setDraft(null); setSaved(false); }} disabled={draft === null}>{copy.cancel}</Button>
      <Button variant="secondary" onClick={() => select('default')}>{copy.reset}</Button>
    </div>
    {saved && <p role="status">{copy.saved}</p>}
  </div>;
}

function LookTile({ label, src, active, savedLabel, onClick }: {
  label: string; src: string; active: boolean; savedLabel?: string; onClick: () => void;
}) {
  const { save } = useSaveContext();
  const { locale } = useLocale();
  const result = useDyedCasualSpriteResult(src, save);
  const sprite = result.src;
  return <Button className="campus-fitting__tile"
    variant="secondary" aria-pressed={active} disabled={result.status !== "ready"} onClick={onClick}>
    <span className="campus-fitting__thumbnail">{sprite ? <img src={sprite} alt=""/> : <span aria-hidden="true">—</span>}</span>
    <span>{label}</span>
    {result.status !== "ready" && <small>{result.status === "pending" ? APPEARANCE_COPY[locale].loading : APPEARANCE_COPY[locale].unavailable}</small>}
    {savedLabel && <small>{savedLabel}</small>}
  </Button>;
}
