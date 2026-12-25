import { useEffect, useRef, useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { LUNCH_COPY, LUNCH_MEALS, lunchArt, type LunchMeal } from '../data/cafeteriaLunch';
import Button from './Button';
import './CafeteriaLunch.css';

export default function CafeteriaLunch({ schoolName, onFinish, onBack }: {
  schoolName: string; onFinish: () => void; onBack: () => void;
}) {
  const { locale } = useLocale();
  const copy = LUNCH_COPY[locale];
  const [selected, setSelected] = useState<LunchMeal>('classic');
  const [eating, setEating] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const finished = useRef(false);
  const describe = (meal: LunchMeal) => copy[`${meal}Desc`];
  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [eating]);
  function sit() { setLoaded(false); setFailed(false); setEating(true); }
  function finish() {
    if (finished.current) return;
    finished.current = true;
    onFinish();
  }
  return <section className="cafeteria-lunch" data-lunch-pov={eating ? 'meal' : 'menu'} aria-labelledby="campus-explore-heading">
    <header>
      <p>{schoolName}</p>
      <h1 id="campus-explore-heading" ref={heading} tabIndex={-1}>{eating ? copy[selected] : copy.title}</h1>
      {!eating && <p>{copy.choose}</p>}
    </header>
    {eating ? <>
      <figure className="cafeteria-lunch__pov">
        {!failed && <img key={selected} src={lunchArt(selected)} alt={describe(selected)} onLoad={() => setLoaded(true)} onError={() => setFailed(true)}/>}
        {!loaded && !failed && <p role="status">{copy.loading}</p>}
        {failed && <p role="status">{copy.failed}</p>}
        <figcaption>{describe(selected)}</figcaption>
      </figure>
      <div className="cafeteria-lunch__actions">
        <Button onClick={finish}>{copy.finish}</Button>
        <Button variant="secondary" onClick={() => setEating(false)}>{copy.change}</Button>
        <Button variant="secondary" onClick={onBack}>{copy.back}</Button>
      </div>
    </> : <>
      <div className="cafeteria-lunch__menu">
        {LUNCH_MEALS.map(meal => <button key={meal} type="button" className="cafeteria-lunch__meal" aria-pressed={selected === meal} onClick={() => setSelected(meal)}>
          <img src={lunchArt(meal)} alt="" loading="eager"/>
          <strong>{copy[meal]}</strong><span>{describe(meal)}</span>
        </button>)}
      </div>
      <div className="cafeteria-lunch__actions">
        <Button onClick={sit}>{copy.sit}</Button>
        <Button variant="secondary" onClick={onBack}>{copy.back}</Button>
      </div>
    </>}
  </section>;
}
