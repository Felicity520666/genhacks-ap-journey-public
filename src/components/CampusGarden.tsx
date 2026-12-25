import { useEffect, useRef, useState, type ReactNode } from 'react';
import { CAMPUS_EXPLORE_COPY } from '../data/campusExploreCopy';
import { campusReward } from '../data/campusExploration';
import { GARDEN_COPY } from '../data/gardenCopy';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import type { GardenProgress } from '../types/save';
import Button from './Button';
import { GroundedFigure, GroundedStage } from './GroundedStage';
import StoryBackground from './StoryBackground';

const gardenArt = '/assets/backgrounds/campus-life/garden/';
const flowers = ['sunflower', 'daisy', 'tulip', 'lavender'] as const;
const activities = ['walk', 'plant', 'swing'] as const;
const scenes = {
  garden: ['campus', 'campusAlt'],
  walk: ['campus', 'campusAlt'],
  plant: ['plot', 'plotAlt'],
  swing: ['swing', 'swingAlt'],
  moment: ['confession', 'momentAlt'],
} as const;
type View = keyof typeof scenes;

export default function CampusGarden({ title, schoolName, player, child, mirror, children }: {
  title: string; schoolName: string; player: string; child: boolean; mirror: boolean; children: ReactNode;
}) {
  const { locale } = useLocale();
  const copy = GARDEN_COPY[locale];
  const labels = CAMPUS_EXPLORE_COPY[locale];
  const { save, updateSave } = useSaveContext();
  const progress = save.campusExploration?.garden;
  const flower = progress?.flower && flowers.includes(progress.flower) ? progress.flower : undefined;
  const watered = Boolean(flower && progress?.watered);
  const [view, setView] = useState<View>('garden');
  const [reflect, setReflect] = useState(false);
  const [reflection, setReflection] = useState(save.campusExploration?.reflection ?? '');
  const [result, setResult] = useState<'quiet' | 'saved'>();
  const status = useRef<HTMLParagraphElement>(null);
  const focusStatus = useRef(false);
  const [scene, alt] = scenes[view];
  const overview = view === 'garden' || view === 'walk';

  useEffect(() => {
    for (const name of ['plot', 'swing', 'confession', 'flowers']) {
      const image = new Image();
      image.src = gardenArt + name + '.webp';
    }
  }, []);

  useEffect(() => {
    if (!focusStatus.current) return;
    focusStatus.current = false;
    status.current?.closest('dialog')?.scrollTo({ top: 0 });
    status.current?.focus({ preventScroll: true });
  }, [view, watered]);

  function updateGarden(patch: Partial<GardenProgress>) {
    updateSave(current => {
      const campus = current.campusExploration ?? { visited: [], rewarded: [] };
      return { campusExploration: { ...campus, garden: { ...campus.garden, ...patch } } };
    });
  }

  function go(next: View) {
    setResult(undefined);
    focusStatus.current = true;
    setView(next);
  }

  const line = view === 'garden' ? copy.welcome : view === 'walk' ? copy.walkLine
    : view === 'swing' ? copy.swingLine : view === 'moment' ? copy.momentLine
    : watered ? copy.bloom : flower ? copy.planted : copy.choose;

  return <div className="campus-explore__scene garden-layout" data-garden-view={view}>
    <StoryBackground src={gardenArt + scene + '.webp'} fallback="/assets/backgrounds/bg_school_rooftop_garden_v001.webp"/>
    <div className="garden-stage">
      <div role="img" aria-label={copy[alt]}>
        <GroundedStage className="garden-stage__image">
          {overview && <GroundedFigure src={player} at={[.34, .965, child ? .41 : .59]} role="player" mirror={mirror}/>}
        </GroundedStage>
      </div>
      {view === 'plant' && watered && <span className="garden-bloom garden-flower" data-flower={flower} aria-hidden="true"/>}
    </div>
    <section className="campus-explore__panel garden-panel">
      <p>{schoolName}</p>
      <h1 id="campus-explore-heading" tabIndex={-1}>{title}</h1>
      <p ref={status} tabIndex={-1} role="status" data-garden-line>{line}</p>
      {view === 'garden' ? <div className="garden-actions" role="group" aria-label={copy.activities}>
        {activities.map(id => <Button key={id} variant="secondary" data-garden-action={id} onClick={() => go(id)}>{copy[id]}</Button>)}
      </div> : <>
        {view === 'plant' && <div className="garden-actions" role="group" aria-label={copy.choose}>
          {flowers.map(id => <Button key={id} variant="secondary" data-garden-pick={id} aria-pressed={flower === id}
            onClick={() => { if (flower !== id) updateGarden({ flower: id, watered: false }); }}>
            <span className="garden-flower garden-flower-icon" data-flower={id} aria-hidden="true"/>{copy[id]}
          </Button>)}
        </div>}
        <div className="garden-actions">
          {view === 'plant' && flower && !watered && <Button data-garden-action="water" onClick={() => {
            focusStatus.current = true;
            updateGarden({ watered: true });
          }}>{copy.water}</Button>}
          {view === 'walk' && <Button data-garden-action="moment" onClick={() => go('moment')}>{copy.moment}</Button>}
          <Button variant="secondary" data-garden-action="back" onClick={() => go(view === 'moment' ? 'walk' : 'garden')}>{view === 'moment' ? copy.walk : copy.back}</Button>
        </div>
      </>}
      {view === 'garden' && <>
        <div className="garden-actions">
          <Button variant="secondary" onClick={() => {
            updateSave(current => campusReward(current, 'garden-rest'));
            setReflect(false);
            setResult('quiet');
          }}>{labels.rest}</Button>
          {!reflect && <Button variant="secondary" onClick={() => { setResult(undefined); setReflect(true); }}>{labels.reflect}</Button>}
        </div>
        {reflect && <form className="garden-reflection" onSubmit={event => {
          event.preventDefault();
          const text = reflection.trim();
          if (!text) return;
          updateSave(current => ({ campusExploration: { ...(current.campusExploration ?? { visited: [], rewarded: [] }), reflection: text } }));
          setReflection(text);
          setReflect(false);
          setResult('saved');
        }}>
          <label>{labels.reflect}<textarea dir="auto" value={reflection} maxLength={240} onChange={event => setReflection(event.target.value)}/></label>
          <Button type="submit" disabled={!reflection.trim()}>{labels.save}</Button>
        </form>}
        {result && <p className="campus-explore__result" role="status">{labels[result]}</p>}
        {children}
      </>}
    </section>
  </div>;
}
