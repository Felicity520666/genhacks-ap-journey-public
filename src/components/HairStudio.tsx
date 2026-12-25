import { useState } from 'react';
import {
  applySalonLook, canUseHairStudio, DYE_HEX, DYE_IDS, dyeChangePrice, hairHex, normalizeHairHex, quoteHairChange,
  isCustomHair, sameHairLook, savedHairLook, STYLE_IDS, STYLE_PRICES, type HairLook,
} from '../data/salonDye';
import { SALON_DYE_COPY } from '../data/salonDyeCopy';
import { hairLookLabel, hairStyleLabel, SALON_STYLE_COPY } from '../data/salonStyleCopy';
import { resolveCampusLook } from '../data/campusLook';
import { coinBalance } from '../data/campusShop/catalog';
import { coinLabel, SHOP_COPY } from '../data/campusShop/copy';
import { campusLifeCopy } from '../data/campusLifeCopy';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import { supportsUniformHairStyle, useDyedSpriteResult } from '../hooks/useDyedCasualSprite';
import HairPortrait from './HairPortrait';
import { APPEARANCE_COPY } from '../data/appearanceCopy';
import { TEEN_SPRITES_FACE_LEFT } from '../data/sprites';
import { hasAvatarArt } from '../data/avatarRig';
import Button from './Button';

const original: HairLook = { style: 'original', dye: 'natural' };

export default function HairStudio({ uniformSprite, onTutoring }: { uniformSprite?: string; onTutoring: () => void }) {
  const { save, updateSave } = useSaveContext();
  const { locale } = useLocale();
  const dye = SALON_DYE_COPY[locale];
  const copy = SALON_STYLE_COPY[locale];
  const life = campusLifeCopy(locale);
  const artCopy = APPEARANCE_COPY[locale];
  const [draft, setDraft] = useState<HairLook>();
  const [showUniform, setShowUniform] = useState(false);
  const [hexInput, setHexInput] = useState<string>();
  const [receipt, setReceipt] = useState<HairLook>();
  const [cancelled, setCancelled] = useState(false);
  const appearance = save.character?.appearanceId;
  const canApplyChanges = canUseHairStudio(save);

  const current = savedHairLook(save);
  const preview = draft ?? current;
  const changed = !sameHairLook(current, preview);
  const price = quoteHairChange(current, preview);
  const canPreviewUniform = Boolean(uniformSprite && supportsUniformHairStyle(uniformSprite, preview.style, appearance, preview));
  const uniform = showUniform ? uniformSprite : undefined;
  const savedOutfit = resolveCampusLook(save);
  const currentArt = useDyedSpriteResult(savedOutfit.src, preview, appearance);
  const uniformArt = useDyedSpriteResult(uniform ?? '', preview, appearance);
  const everydayArt = useDyedSpriteResult(appearance && canApplyChanges ? TEEN_SPRITES_FACE_LEFT[appearance] : '', preview, appearance);
  // A free reset must remain possible for a pre-existing save using old,
  // unsupported clothing. It changes the hair only, never the saved outfit.
  const recoveryReset = !isCustomHair(preview) && currentArt.status === 'unavailable' && !uniform;
  const previewArt = uniform ? uniformArt : recoveryReset ? everydayArt : currentArt;
  const matching = (currentArt.status === 'ready' || recoveryReset) && everydayArt.status === 'ready' && previewArt.status === 'ready';
  if (!appearance) return <p>{copy.unavailable}</p>;
  const balance = coinBalance(save);
  const message = cancelled ? dye.cancelled : receipt && sameHairLook(receipt, current) ? copy.applied : '';
  const styleName = hairStyleLabel(locale, appearance, preview.style);
  const cost = (amount: number) => amount === 0 ? dye.free : coinLabel(locale, amount);

  function tryOn(look?: HairLook) {
    setDraft(look);
    setHexInput(undefined);
    setReceipt(undefined);
    setCancelled(false);
  }

  const color = hairHex(preview) ?? '#D86C93';
  const displayHex = hexInput ?? hairHex(preview) ?? '';
  const invalidHex = Boolean(hexInput && !normalizeHairHex(hexInput));
  const changeColor = (hex: string) => {
    const shade = DYE_IDS.find(id => id !== 'natural' && DYE_HEX[id] === hex);
    tryOn(shade ? { style: preview.style, dye: shade } : { style: preview.style, dye: 'natural', hex });
  };

  return <section className="salon-dye" aria-labelledby="hair-studio-title">
    <h2 id="hair-studio-title">{copy.title}</h2>
    <div className="salon-dye__layout">
      <figure className="salon-dye__mirror" data-avatar-status={previewArt.status} data-salon-preview-style={preview.style} data-salon-look={uniform ? 'uniform' : preview.hex ?? preview.dye}>
        {previewArt.src ? <img className="salon-dye__base" src={previewArt.src} alt={`${uniform ? life.uniformPreview : life.casualPreview} · ${hairLookLabel(locale, appearance, preview)}`}/> :
          <figcaption className="avatar-preview-placeholder" role="status">{previewArt.status === 'pending' ? artCopy.loading : artCopy.unavailable}</figcaption>}
      </figure>
      <div className="salon-dye__controls">
        <p><strong>{SHOP_COPY[locale].wallet}</strong> <bdi>{coinLabel(locale, balance)}</bdi></p>
        <p role="status" data-salon-saved={current.hex ?? current.dye} data-salon-saved-style={current.style}>
          <strong>{copy.saved}</strong> · {hairLookLabel(locale, appearance, current)}
        </p>
        <label className="salon-dye__label">{dye.colour}
          <select data-salon-colour value={preview.hex ? 'custom' : preview.dye} onChange={event => {
            const shade = DYE_IDS.find(id => id === event.currentTarget.value);
            if (shade) tryOn({ style: preview.style, dye: shade });
          }}>
            {preview.hex && <option value="custom">{preview.hex}</option>}
            {DYE_IDS.map(id => <option key={id} value={id}>{dye[id]}</option>)}
          </select>
        </label>
        <div className="salon-dye__custom">
          <input type="color" aria-label={dye.colour} value={color} onChange={event => {
            const hex = normalizeHairHex(event.currentTarget.value);
            if (hex) changeColor(hex);
          }}/>
          <label>HEX
            <input type="text" value={displayHex} placeholder="#D86C93" maxLength={7}
              autoComplete="off" spellCheck={false} dir="ltr" aria-invalid={invalidHex}
              onChange={event => {
                const input = event.currentTarget.value;
                const hex = normalizeHairHex(input);
                if (hex) changeColor(hex);
                else setHexInput(input);
              }}/>
          </label>
        </div>
        {uniformSprite && <Button variant="secondary" aria-pressed={Boolean(uniform)} disabled={!showUniform && !canPreviewUniform} onClick={() => setShowUniform(!showUniform)}>
          {uniform ? life.casualPreview : life.uniformPreview}
        </Button>}
        {uniformSprite && !canPreviewUniform && <p>{copy.uniformUnavailable}</p>}
        {!canApplyChanges && <p>{copy.unavailable}</p>}
        {canApplyChanges && !matching && <p role="status">{currentArt.status === 'unavailable' || everydayArt.status === 'unavailable' || previewArt.status === 'unavailable' ? artCopy.unavailable : artCopy.loading}</p>}
      </div>
    </div>
    <div className="hair-studio__styles" role="group" aria-label={copy.style}>
      {STYLE_IDS.map(style => <Button key={style} variant="secondary" data-salon-style={style}
        aria-pressed={preview.style === style} disabled={!canApplyChanges} onClick={() => tryOn({ ...preview, style })}>
        <HairPortrait appearance={appearance} source={uniform ?? savedOutfit.src} look={{ ...preview, style }} decorative/>
        <span>{hairStyleLabel(locale, appearance, style)}</span>
        {style === current.style && <small>{life.savedLook}</small>}
      </Button>)}
    </div>
    {changed && <div className="hair-studio__quote" data-salon-quote={price} aria-live="polite">
      {preview.style !== current.style && <p>{styleName} · <bdi>{cost(STYLE_PRICES[preview.style])}</bdi></p>}
      {(preview.dye !== current.dye || preview.hex !== current.hex) && <p>{preview.hex ?? dye[preview.dye]} · <bdi>{cost(dyeChangePrice(preview))}</bdi></p>}
      <p><strong>{copy.price}</strong> · <bdi>{cost(price)}</bdi></p>
    </div>}
    {price > balance && <p role="status">{copy.poor}</p>}
    <div className="campus-explore__actions">
      <Button data-salon-apply disabled={!canApplyChanges || !changed || !matching || invalidHex || price > balance} onClick={() => {
        updateSave(previous => {
          if (resolveCampusLook(previous).src !== savedOutfit.src || (!recoveryReset && !hasAvatarArt(resolveCampusLook(previous).src, appearance, preview)) || !hasAvatarArt(TEEN_SPRITES_FACE_LEFT[appearance], appearance, preview)) return {};
          return applySalonLook(previous, appearance, current, preview);
        });
        setReceipt(preview);
        setDraft(undefined);
        setCancelled(false);
      }}>{copy.confirm}</Button>
      <Button data-salon-cancel variant="secondary" disabled={!changed && !uniform && hexInput === undefined} onClick={() => {
        tryOn();
        setShowUniform(false);
        setCancelled(true);
      }}>{life.cancel}</Button>
      {isCustomHair(preview) && <Button variant="secondary" data-salon-original onClick={() => tryOn(original)}>{copy.reset}</Button>}
    </div>
    <div><Button data-salon-tutor variant="secondary" onClick={onTutoring}>{dye.earn}</Button></div>
    {message && <p role="status">{message}</p>}
  </section>;
}
