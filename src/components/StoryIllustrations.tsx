import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { STORY_ILLUSTRATION_COPY } from '../data/storyIllustrationCopy';
import { parkBeat } from '../data/parkVisuals';
import ParkStoryVisual from './ParkStoryVisual';
import './StoryIllustrations.css';

const NOTEBOOK = '/assets/story/toy-notebook.webp';
const CAR = '/assets/story/wooden-car.webp';
const CROUCHING_RIVERA = '/assets/story/continuity/rivera-crouching.webp';
const HOME_ROUTES = [[2, 3, 4, 5], [4, 5, 6, 7]];
const CLASS_ROUTES = [[1, 2, 3, 4, 5], [4, 5, 6, 7]];
const TURN_ROUTE = [[2, 3, 4, 5, 6, 5, 4]];
const TILES = [1, 2, 3, 4, 5, 6, 7];
const STEP_MS = 510;

type Mode = 'notebook' | 'circled' | 'starts' | 'draw' | 'draw-complete' |
  'toy-first' | 'toy-second' | 'toy-complete' | 'class-place' | 'class-question' |
  'class-answer' | 'turn-path' | 'turn-answer';

function illustrationFor(nodeId: string, line: number, parkIntro: boolean): Mode | undefined {
  switch (nodeId) {
    case 'childhood-home-studied': return line === 0 ? undefined : line === 1 ? 'notebook' : line === 2 ? 'circled' : 'starts';
    case 'childhood-study-draw': return line === 0 ? 'draw' : 'draw-complete';
    case 'childhood-study-toy': return line === 0 ? 'toy-first' : line === 1 ? 'toy-second' : 'toy-complete';
    case 'childhood-classroom': {
      const lessonLine = line - Number(parkIntro);
      return lessonLine < 0 ? undefined : lessonLine === 0 ? 'class-place' : 'class-question';
    }
    case 'childhood-classroom-reconsider': return line === 0 ? 'class-question' : 'class-answer';
    case 'childhood-classroom-correct': return line === 0 ? 'class-answer' : undefined;
    case 'childhood-classroom-mina-finished': return line === 2 ? 'turn-path' : undefined;
    case 'childhood-classroom-turnaround-hint': return 'turn-path';
    case 'childhood-classroom-turnaround-end': return line === 0 ? 'turn-answer' : undefined;
    default: return undefined;
  }
}

export function StoryIllustration({ nodeId, lineIndex, parkIntro = false }: {
  nodeId: string; lineIndex: number; parkIntro?: boolean;
}) {
  const park = parkBeat(nodeId, lineIndex);
  if (park) return <ParkStoryVisual beat={park} team={nodeId === 'childhood-park-team'}/>;
  const mode = illustrationFor(nodeId, lineIndex, parkIntro);
  if (!mode) return null;
  if (mode === 'notebook' || mode === 'circled' || mode === 'starts') {
    return <NotebookIllustration mode={mode}/>;
  }
  return <RouteIllustration key={mode} mode={mode} showFloor={nodeId === 'childhood-classroom'}/>;
}

function NotebookIllustration({ mode }: { mode: 'notebook' | 'circled' | 'starts' }) {
  const frame = useRef<HTMLElement>(null);
  const [lead, setLead] = useState<{ width: number; height: number; x: number; y: number; endX: number; endY: number }>();
  useEffect(() => {
    const figure = frame.current;
    const stage = figure?.parentElement;
    const slot = stage?.querySelector('.stage-slot--right');
    if (!figure || !stage || !slot) return;
    const measure = () => {
      const book = slot.querySelector<HTMLImageElement>('img[src*="reader-"]');
      if (!book?.naturalWidth) return;
      const base = stage.getBoundingClientRect();
      const img = book.getBoundingClientRect();
      const closeup = figure.getBoundingClientRect();
      const size = Math.min(img.width / book.naturalWidth, img.height / book.naturalHeight);
      setLead({
        width: base.width, height: base.height,
        x: img.left + (img.width - book.naturalWidth * size) / 2 + book.naturalWidth * size * .39 - base.left,
        y: img.bottom - book.naturalHeight * size * .69 - base.top,
        endX: closeup.left - base.left,
        endY: closeup.top + closeup.height * .7 - base.top,
      });
    };
    const observer = new ResizeObserver(measure);
    [figure, stage, slot].forEach(element => observer.observe(element));
    slot.addEventListener('load', measure, true);
    measure();
    return () => { observer.disconnect(); slot.removeEventListener('load', measure, true); };
  }, []);
  return <>
    {lead && <svg className="story-notebook-lead" viewBox={`0 0 ${lead.width} ${lead.height}`} aria-hidden="true">
      <path d={`M ${lead.x} ${lead.y} L ${lead.endX - 12} ${lead.endY} H ${lead.endX}`}/>
      <circle cx={lead.x} cy={lead.y} r="3.7"/>
    </svg>}
    <figure ref={frame} className="story-illustration story-illustration--notebook" data-illustration={mode} aria-hidden="true">
      <img src={NOTEBOOK} alt="" width="1555" height="1012" draggable={false}/>
      {mode === 'circled' && <span className="story-illustration__ring story-illustration__ring--seven"/>}
      {mode === 'starts' && <>
        <span className="story-illustration__ring story-illustration__ring--two"/>
        <span className="story-illustration__ring story-illustration__ring--four"/>
      </>}
    </figure>
  </>;
}

function ClassroomFloor({ placing }: { placing: boolean }) {
  const tiles = <div className="class-floor-cars" aria-hidden="true" dir="ltr">
    <span data-tile="1">1{!placing && <img src={CAR} alt="" draggable={false}/>}</span>
    <span>2</span><span>3</span>
    <span data-tile="4">4<img src={CAR} alt="" draggable={false}/></span>
  </div>;
  // The first car is painted into Rivera's sprite. Anchor tile 1 below
  // its wheels at source pixel (686, 787), so both scale as one unit.
  return placing ? <svg className="class-placement" viewBox="0 0 930 875" aria-hidden="true">
    <foreignObject x="652" y="787" width="272" height="50">{tiles}</foreignObject>
    <image href={CROUCHING_RIVERA} width="800" height="875"/>
  </svg> : tiles;
}

function RouteIllustration({ mode, showFloor }: { mode: Exclude<Mode, 'notebook' | 'circled' | 'starts'>; showFloor: boolean }) {
  const { locale } = useLocale();
  const classroom = mode.startsWith('class-') || mode.startsWith('turn-');
  const track = mode.startsWith('turn-') ? TURN_ROUTE : classroom ? CLASS_ROUTES : HOME_ROUTES;
  const isAxis = mode.startsWith('draw');
  const isMoving = mode === 'toy-first' || mode === 'toy-second' || mode === 'draw' || mode === 'turn-answer';
  const showTotals = mode === 'draw-complete' || mode === 'toy-complete' || mode === 'class-answer' || mode === 'turn-answer';
  const [step, setStep] = useState(0);
  const [replay, setReplay] = useState(0);

  useEffect(() => {
    if (!isMoving) return;
    const length = mode === 'draw' || mode === 'turn-answer' ? 6 : 3;
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) {
      setStep(length);
      return;
    }
    const timers = Array.from({ length }, (_, index) =>
      window.setTimeout(() => setStep(index + 1), (index + 1) * STEP_MS + (index >= 3 ? 280 : 80)));
    return () => timers.forEach(timer => window.clearTimeout(timer));
  }, [isMoving, mode, replay]);

  return <>
    {showFloor && <ClassroomFloor placing={mode === 'class-place'}/>}
    <figure className={`story-illustration story-illustration--track${classroom ? ' story-illustration--class' : ''}`} data-illustration={mode}>
    <div className="story-route" dir="ltr" aria-hidden="true">
      {track.map((route, index) => {
        const last = route.length - 1;
        const completed = mode === 'turn-answer' ? step : showTotals ? last : mode === 'draw' ? Math.min(last, Math.max(0, step - 3 * index))
          : (mode === 'toy-first' && index === 0) || (mode === 'toy-second' && index === 1) ? step
          : mode === 'toy-second' && index === 0 ? last : 0;
        return <div className={`story-route__row${isAxis ? ' story-route__row--axis' : ''}`} key={route[0] + ':' + index}>
          {classroom && track.length > 1 && <b className="story-route__lane">{index === 0 ? 'A' : 'B'}</b>}
          <div className="story-route__tiles">
            {TILES.map(tile => <span key={tile} data-start={tile === route[0] || undefined} data-finish={(mode !== 'class-place' && tile === route[last]) || undefined}>{tile}</span>)}
          </div>
          <div className="story-route__path">
            {route.slice(1).map((tile, hop) => {
              const from = route[hop];
              return mode !== 'class-place' && (isAxis ? hop < completed : (!isMoving || hop < completed)) &&
                <span key={hop} className={`story-route__hop${tile < from ? ' story-route__hop--back' : ''}`} style={{ '--from': Math.min(from, tile) - 1 } as CSSProperties}>{showTotals || isAxis ? hop + 1 : ''}</span>;
            })}
          </div>
          {!isAxis && <img key={replay} className={`story-route__car${mode === 'class-place' ? ' story-route__car--place' : ''}`} src={CAR} alt="" draggable={false}
            data-tile={route[completed]} data-returning={(mode === 'turn-answer' && completed >= 4) || undefined} style={{ '--tile': route[completed] - 1 } as CSSProperties}/>}
          {mode.startsWith('toy') && <i className="story-route__eraser" style={{ '--tile': route[0] - 1 } as CSSProperties}/>}
          {showTotals && track.length > 1 && <strong className="story-route__count">{last}</strong>}
        </div>;
      })}
    </div>
    {isMoving && <button className="story-illustration__replay" type="button" onClick={() => {
      setStep(0);
      setReplay(value => value + 1);
    }}>{STORY_ILLUSTRATION_COPY[locale].replay}</button>}
  </figure></>;
}
