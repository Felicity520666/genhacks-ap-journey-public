import { useEffect, useRef, useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { useAudio } from '../audio/AudioContext';
import { useSaveContext } from '../hooks/SaveContext';
import { KITCHEN_COPY } from '../data/cafeteriaKitchenCopy';
import type { AppearanceId } from '../types/save';
import { fill } from '../i18n/copy';
import { GroundedFigure, GroundedStage, type StageCanvas } from './GroundedStage';
import Button from './Button';

export const KITCHEN_BACKGROUND = '/assets/backgrounds/campus-life/teaching-kitchen-wide.webp';
const canvas: StageCanvas = [1600, 900];
const art = {
  fish: '/assets/props/cafeteria/raw-salmon.webp',
  oil: '/assets/props/cafeteria/cooking-oil.webp',
  lemon: '/assets/props/cafeteria/lemon.webp',
  dill: '/assets/props/cafeteria/dill.webp',
  plate: '/assets/props/cafeteria/plated-salmon.webp',
  rice: '/assets/props/cafeteria/side-rice.webp',
  vegetables: '/assets/props/cafeteria/side-vegetables.webp',
} as const;
const ingredients = [
  ['fish', 'prepareFish'], ['oil', 'addOil'], ['lemon', 'addLemon'], ['dill', 'addDill'],
] as const;
const sides = ['rice', 'vegetables'] as const;
type Ingredient = (typeof ingredients)[number][0];
type Side = (typeof sides)[number];
type Feedback = { key: 'added' | 'removed'; ingredient: Ingredient } | { key: 'fishFirst' | 'missing' | 'saved' };

export function KitchenStage({ player, appearance, child, mirror }: { player: string; appearance: AppearanceId; child: boolean; mirror: boolean }) {
  const kitchenSprite = child ? player : `/assets/characters/teaching-kitchen-apron/${appearance.slice(-3).toLowerCase()}.webp`;
  const turnRight = child ? mirror : appearance === 'childF02' || appearance === 'childM02';
  return <GroundedStage className="cafeteria-kitchen-art" canvas={canvas}>
    <GroundedFigure src={kitchenSprite} role="player" at={[.32, .91, child ? .39 : .56]} canvas={canvas} mirror={turnRight} alignSole/>
  </GroundedStage>;
}

export default function CafeteriaKitchen({ exit }: { exit: () => void }) {
  const { locale } = useLocale();
  const { playSfx } = useAudio();
  const { save, updateSave } = useSaveContext();
  const copy = KITCHEN_COPY[locale];
  const [prepared, setPrepared] = useState<Ingredient[]>([]);
  const [phase, setPhase] = useState<'prep' | 'cooking' | 'tray'>('prep');
  const [side, setSide] = useState<Side>();
  const [feedback, setFeedback] = useState<Feedback>();
  const resultHeading = useRef<HTMLHeadingElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const lastSide = save.campusExploration?.kitchen?.side;

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (phase === 'tray') resultHeading.current?.focus({ preventScroll: true });
  }, [phase]);

  const missing = ingredients.map(([id]) => id).filter(id => !prepared.includes(id));
  const missingNames = new Intl.ListFormat(locale, { type: 'conjunction' }).format(missing.map(id => copy[id]));
  const feedbackText = feedback ? fill(copy[feedback.key], {
    ingredient: 'ingredient' in feedback ? copy[feedback.ingredient] : '',
    ingredients: missingNames,
  }) : '';

  function toggle(ingredient: Ingredient) {
    if (phase !== 'prep') return;
    if (ingredient !== 'fish' && !prepared.includes('fish')) {
      setFeedback({ key: 'fishFirst' });
      return;
    }
    const onBoard = prepared.includes(ingredient);
    setPrepared(onBoard ? ingredient === 'fish' ? [] : prepared.filter(id => id !== ingredient) : [...prepared, ingredient]);
    setFeedback({ key: onBoard ? 'removed' : 'added', ingredient });
  }

  function cook() {
    if (timer.current !== undefined || phase !== 'prep') return;
    if (missing.length) {
      setFeedback({ key: 'missing' });
      return;
    }
    setFeedback(undefined);
    setPhase('cooking');
    timer.current = setTimeout(() => {
      timer.current = undefined;
      setPhase('tray');
      playSfx('correct-answer');
    }, 1450);
  }

  function saveTray() {
    if (phase !== 'tray' || !side) return;
    updateSave(current => ({
      campusExploration: {
        ...(current.campusExploration ?? { visited: [], rewarded: [] }),
        kitchen: { recipe: 'lemon-dill-salmon', side },
      },
    }));
    setFeedback({ key: 'saved' });
  }

  function restart() {
    clearTimeout(timer.current);
    timer.current = undefined;
    setPrepared([]);
    setPhase('prep');
    setFeedback(undefined);
    setSide(undefined);
  }

  return <div className="cafeteria-kitchen">
    <div><Button variant="secondary" onClick={exit}>{copy.back}</Button></div>
    <h2>{copy.recipe}</h2>
    {lastSide && <p>{fill(copy.lastTray, { side: copy[lastSide] })}</p>}
    {phase !== 'tray' ? <>
      <p>{copy.guide}</p>
      <div className="kitchen-board" role="group" aria-label={copy.board}>
        {ingredients.map(([id]) => prepared.includes(id) && <img key={id} data-prepared={id} src={art[id]} alt={copy[id]}/>)}
      </div>
      <div className="kitchen-ingredients">
        {ingredients.map(([id, action]) => {
          const onBoard = prepared.includes(id);
          return <Button key={id} data-ingredient={id} variant="secondary" aria-pressed={onBoard} disabled={phase === 'cooking'} onClick={() => toggle(id)}>
            <img src={art[id]} alt=""/>
            <span>{onBoard ? fill(copy.remove, { ingredient: copy[id] }) : copy[action]}</span>
          </Button>;
        })}
      </div>
      {phase === 'cooking' ? <p role="status">{copy.cooking} <progress aria-label={copy.cooking}/></p>
        : <div><Button data-kitchen-cook onClick={cook}>{copy.cook}</Button></div>}
    </> : <>
      <h3 ref={resultHeading} tabIndex={-1}>{copy.plate}</h3>
      <div className="kitchen-tray" role="group" aria-label={copy.tray}>
        <img data-kitchen-plate src={art.plate} alt={copy.recipe}/>
        {side && <img data-tray-side={side} src={art[side]} alt={copy[side]}/>}
      </div>
      <p>{copy.sidePrompt}</p>
      <div className="kitchen-ingredients">
        {sides.map(id => <Button key={id} data-kitchen-side={id} variant="secondary" aria-pressed={side === id}
          onClick={() => { setSide(id); setFeedback(undefined); }}><img src={art[id]} alt=""/><span>{copy[id]}</span></Button>)}
      </div>
      <div><Button data-kitchen-save disabled={!side} onClick={saveTray}>{copy.save}</Button></div>
    </>}
    <p className="kitchen-feedback" role="status">{feedbackText}</p>
    <div><Button variant="secondary" data-kitchen-restart onClick={restart}>{copy.restart}</Button></div>
  </div>;
}
