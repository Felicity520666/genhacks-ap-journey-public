import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';
import type { SchoolId } from '../types/save';
import { fill } from '../i18n/copy';
import { ART_COPY } from '../data/artStudio/copy';
import { artResources } from '../data/artStudio/resources';
import { artworkPng, TOOLS, type Artwork, type Stroke, type Tool } from '../data/artStudio/drawing';
import { FRAME_COUNT, listDrawings, readDrawing, readWall, setFrame, storeDrawing, type ArtworkEntry } from '../data/artStudio/storage';
import { GroundedFigure, GroundedStage, type StageCanvas } from './GroundedStage';
import ArtCanvas from './ArtCanvas';
import Button from './Button';
import StoryBackground from './StoryBackground';

const studio = '/assets/backgrounds/campus-life/art-studio.webp';
const gallery = '/assets/backgrounds/campus-life/art-gallery-wall.webp';
const references = '/assets/backgrounds/campus-life/art-reference-desk.webp';
const canvas: StageCanvas = [1599, 900];
const arrivalCanvas: StageCanvas = [1600, 900];
const stations = [['desk', 14, 49], ['wall', 48, 24], ['reference', 53, 59]] as const;
type View = 'arrival' | 'studio' | 'desk' | 'history' | 'wall' | 'reference';
type Copy = typeof ART_COPY.en;
type Status = 'saved' | 'opened' | 'hung' | 'removed' | 'storageError' | 'exportError' | 'emptyDrawing';
const blank: Artwork = { strokes: [] };
type Draft = { id?: string; title: string; art: Artwork; dirty: boolean };
const newDraft: Draft = { title: '', art: blank, dirty: false };

export default function ArtStudio({ school, schoolName, arrival, title, sprite, child, mirror, setLeaveGuard, children }: {
  school: SchoolId; schoolName: string; arrival: string; title: string; sprite: string; child: boolean; mirror: boolean;
  setLeaveGuard: (guard: (() => boolean) | null) => void; children: ReactNode;
}) {
  const { locale } = useLocale();
  const copy = ART_COPY[locale];
  const { save, updateSave } = useSaveContext();
  const profile = save.artStudioProfile;
  const [view, setView] = useState<View>('arrival');
  const [draft, setDraft] = useState(newDraft);
  const [past, setPast] = useState<Artwork[]>([]);
  const [future, setFuture] = useState<Artwork[]>([]);
  const [pen, setPen] = useState({ tool: 'pencil' as Tool, color: '#332b30', width: 6 });
  const [entries, setEntries] = useState<ArtworkEntry[]>([]);
  const [wall, setWall] = useState<(string | null)[]>(() => Array(FRAME_COUNT).fill(null));
  const [status, setStatus] = useState<Status>();
  const [busy, setBusy] = useState(false);
  const [book, setBook] = useState<string>();
  const operation = useRef(false);
  const viewTitle = useRef<HTMLHeadingElement>(null);
  const detail = useRef<HTMLHeadingElement>(null);
  const books = artResources(locale);
  const resource = books.find(item => item.id === book);
  const legacy = save.campusExploration?.drawing;
  const hasArt = Boolean(draft.art.strokes.length || draft.art.tiles?.some(Boolean));

  useEffect(() => {
    if (view === 'arrival' || profile) return;
    const id = crypto.randomUUID();
    updateSave(current => current.artStudioProfile ? {} : { artStudioProfile: id });
  }, [view, profile, updateSave]);

  useEffect(() => {
    if (!profile) return;
    let live = true;
    void Promise.all([listDrawings(profile), readWall(profile, school)]).then(([list, pinned]) => {
      if (live) { setEntries(list); setWall(pinned); }
    }, () => { if (live) setStatus('storageError'); });
    return () => { live = false; };
  }, [profile, school]);

  useEffect(() => {
    const guard = () => !draft.dirty || window.confirm(copy.discard);
    setLeaveGuard(guard);
    if (!draft.dirty) return () => setLeaveGuard(null);
    function beforeUnload(event: BeforeUnloadEvent) { event.preventDefault(); event.returnValue = ''; }
    window.addEventListener('beforeunload', beforeUnload);
    return () => { setLeaveGuard(null); window.removeEventListener('beforeunload', beforeUnload); };
  }, [copy.discard, draft.dirty, setLeaveGuard]);

  useEffect(() => { viewTitle.current?.focus({ preventScroll: true }); }, [view]);
  useEffect(() => { if (book && view === 'reference') detail.current?.focus({ preventScroll: true }); }, [book, view]);

  function go(next: View) {
    setStatus(undefined);
    setView(next);
  }

  function editing(art: Artwork) {
    setDraft(current => ({ ...current, art, dirty: true }));
  }

  function change(art: Artwork) {
    setPast(items => [...items, draft.art]);
    setFuture([]);
    editing(art);
    setStatus(undefined);
  }

  function undo() {
    if (!past.length) return;
    setFuture(items => [draft.art, ...items]);
    editing(past[past.length - 1]);
    setPast(items => items.slice(0, -1));
  }

  function redo() {
    if (!future.length) return;
    setPast(items => [...items, draft.art]);
    editing(future[0]);
    setFuture(items => items.slice(1));
  }

  function replace(next: Draft) {
    setPast([]);
    setFuture([]);
    setDraft(next);
    go('desk');
  }

  function confirmReplace() {
    return !operation.current && (!draft.dirty || window.confirm(copy.discard));
  }

  async function useStorage(action: () => Promise<void>) {
    if (operation.current) return;
    operation.current = true;
    setBusy(true);
    try { await action(); }
    catch { setStatus('storageError'); }
    finally { operation.current = false; setBusy(false); }
  }

  function saveArtwork() {
    if (!hasArt && !draft.id) { setStatus('emptyDrawing'); return; }
    void useStorage(async () => {
      if (!profile) throw new Error('Art profile unavailable');
      const entry = {
        profile, id: draft.id ?? crypto.randomUUID(), title: draft.title.trim(),
        updated: Date.now(), thumbnail: await artworkPng(draft.art, 320),
      };
      await storeDrawing(entry, draft.art);
      setEntries(items => [entry, ...items.filter(item => item.id !== entry.id)]);
      setDraft({ ...draft, id: entry.id, title: entry.title, dirty: false });
      setStatus('saved');
    });
  }

  function open(entry: ArtworkEntry) {
    if (!profile || !confirmReplace()) return;
    void useStorage(async () => {
      const art = await readDrawing(profile, entry.id);
      replace({ id: entry.id, title: entry.title, art, dirty: false });
      setStatus('opened');
    });
  }

  function pin(frame: number, id: string | null) {
    if (!profile) return;
    void useStorage(async () => {
      setWall(await setFrame(profile, school, frame, id));
      setStatus(id ? 'hung' : 'removed');
    });
  }

  async function download() {
    if (!hasArt) { setStatus('emptyDrawing'); return; }
    try {
      const blob = await artworkPng(draft.art);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = (draft.title.trim() || copy.untitled).replace(/[^\p{L}\p{N} _-]/gu, '_') + '.png';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch { setStatus('exportError'); }
  }

  const isArrival = view === 'arrival';
  const background = isArrival ? arrival : view === 'wall' ? gallery : view === 'reference' ? references : studio;
  const imageSize = isArrival ? arrivalCanvas : canvas;
  const occupied = wall.map(id => entries.find(item => item.id === id));

  return <div className="campus-explore__scene art-studio-layout">
    <StoryBackground src={background} fallback="/assets/backgrounds/bg_school_arts_music_studio_v001.webp"/>
    <div className="art-scene">
      <GroundedStage className="art-scene__image" canvas={imageSize}>
        {(isArrival || view === 'studio' || view === 'desk' || view === 'history') &&
          <GroundedFigure src={sprite} at={[.35, .94, child ? .41 : .59]} role="player" canvas={imageSize} mirror={mirror}/>}
      </GroundedStage>
      {view === 'studio' && stations.map(([id, x, y]) => <Button key={id} variant="secondary" className="art-hotspot"
        data-art-hotspot={id} style={{ left: `${x}%`, top: `${y}%` } as CSSProperties}
        onClick={() => go(id)}>{copy[id]}</Button>)}
      {view === 'wall' && <div className="art-wall-images" aria-hidden="true">
        {occupied.map((entry, index) => <div key={index} data-art-wall-frame={index}>
          {entry && <Thumbnail entry={entry}/>}
        </div>)}
      </div>}
    </div>
    <section className="campus-explore__panel art-studio-panel">
      <p>{schoolName}</p>
      <h1 id="campus-explore-heading" tabIndex={-1} ref={viewTitle}>{isArrival ? title : copy.studio}</h1>
      {isArrival ? <>
        <div><Button onClick={() => go('studio')}>{copy.enter}</Button></div>
        {children}
      </> : <>
        <nav className="art-area-buttons" aria-label={copy.areas}>
          {(['studio', 'desk', 'history', 'wall', 'reference'] as const).map(id =>
            <Button key={id} variant="secondary" aria-pressed={view === id} data-art-view={id} onClick={() => go(id)}>{copy[id]}</Button>)}
        </nav>
        {view === 'desk' && <div className="art-working" onKeyDown={event => {
          if (busy || !(event.ctrlKey || event.metaKey) || (event.target as HTMLElement).closest('input, textarea, select, [contenteditable=true]')) return;
          const key = event.key.toLowerCase();
          if (key !== 'z' && key !== 'y') return;
          event.preventDefault();
          if (key === 'y' || event.shiftKey) redo();
          else undo();
        }}>
          <h2>{copy.desk}</h2>
          <div className="art-tools" role="group" aria-label={copy.tools}>
            {TOOLS.map(tool => <Button key={tool} variant="secondary" data-art-tool={tool} aria-pressed={pen.tool === tool}
              onClick={() => setPen(current => ({ ...current, tool }))}>{copy[tool]}</Button>)}
          </div>
          <div className="art-tools">
            <label>{copy.color} <input type="color" value={pen.color} onChange={e => setPen({ ...pen, color: e.target.value })}/></label>
            <label>{copy.size} <input type="range" min="1" max="52" value={pen.width}
              onChange={e => setPen({ ...pen, width: Number(e.target.value) })}/> <output>{pen.width}</output></label>
          </div>
          <ArtCanvas art={draft.art} label={copy.canvas} help={copy.keyboard} pen={pen} disabled={busy}
            onStroke={(stroke: Stroke) => change({ ...draft.art, strokes: [...draft.art.strokes, stroke] })}/>
          <div className="art-tools">
            <Button variant="secondary" data-art-action="undo" disabled={!past.length || busy} onClick={undo}>{copy.undo}</Button>
            <Button variant="secondary" data-art-action="redo" disabled={!future.length || busy} onClick={redo}>{copy.redo}</Button>
            <Button variant="secondary" data-art-action="clear" disabled={!hasArt || busy}
              onClick={() => { if (window.confirm(copy.clearAsk)) change(blank); }}>{copy.clear}</Button>
          </div>
          <label className="art-title">{copy.title}<input type="text" autoComplete="off" maxLength={64} dir="auto" placeholder={copy.untitled}
            value={draft.title} disabled={busy} onChange={event => setDraft({ ...draft, title: event.target.value, dirty: true })}/></label>
          <div className="art-tools">
            <Button data-art-action="save" disabled={!profile || busy} onClick={saveArtwork}>{copy.save}</Button>
            <Button variant="secondary" data-art-action="png" onClick={() => void download()}>{copy.png}</Button>
            <Button variant="secondary" data-art-action="new" disabled={busy} onClick={() => { if (confirmReplace()) replace(newDraft); }}>{copy.fresh}</Button>
            {legacy?.some(Boolean) && <Button variant="secondary" disabled={busy}
              onClick={() => { if (confirmReplace()) replace({ ...newDraft, art: { strokes: [], tiles: [...legacy] }, dirty: true }); }}>{copy.legacy}</Button>}
          </div>
        </div>}
        {view === 'history' && <>
          <h2>{copy.history}</h2><p>{copy.local}</p>
          {entries.length ? <div className="art-history">
            {entries.map(entry => <article key={entry.id} data-art-entry={entry.id}>
              <Thumbnail entry={entry}/>
              <h3 dir="auto">{entry.title || copy.untitled}</h3>
              <time dateTime={new Date(entry.updated).toISOString()}>{new Date(entry.updated).toLocaleString(locale)}</time>
              <Button disabled={busy} onClick={() => open(entry)}>{copy.continue}</Button>
            </article>)}
          </div> : <p>{copy.empty}</p>}
        </>}
        {view === 'wall' && <>
          <h2>{copy.wall}</h2><p>{copy.local}</p>
          {entries.length === 0 && <p>{copy.empty}</p>}
          <div className="art-frame-controls">
            {occupied.map((entry, index) => <FrameControl key={index} number={index} entry={entry}
              options={entries.filter(item => !wall.includes(item.id))} busy={busy} copy={copy} place={id => pin(index, id)}/>)}
          </div>
        </>}
        {view === 'reference' && <>
          <h2>{copy.reference}</h2>
          <div className="art-reference-deck">
            {books.map(item => <Button key={item.id} variant="secondary" data-art-book={item.id} aria-pressed={book === item.id}
              onClick={() => setBook(item.id)}>
              <bdi>{item.title}</bdi>
            </Button>)}
          </div>
          {resource && <article className="art-resource">
            <p><bdi lang="en">{resource.publisher}</bdi> · {copy[resource.kind]}</p>
            <h3 ref={detail} tabIndex={-1}>{resource.title}</h3>
            <p>{resource.note}</p>
            <a href={resource.url} target="_blank" rel="noopener noreferrer" aria-describedby="art-source-hint">{copy.source}</a>
            <small id="art-source-hint">{copy.newTab}</small>
          </article>}
        </>}
      </>}
      {status && <p role="status" className="campus-explore__result">{copy[status]}</p>}
    </section>
  </div>;
}

function Thumbnail({ entry }: { entry: ArtworkEntry }) {
  const [image, setImage] = useState('');
  useEffect(() => {
    const url = URL.createObjectURL(entry.thumbnail);
    setImage(url);
    return () => URL.revokeObjectURL(url);
  }, [entry.thumbnail]);
  return image ? <img src={image} alt=""/> : null;
}

function FrameControl({ number, entry, options, busy, copy, place }: {
  number: number; entry?: ArtworkEntry; options: ArtworkEntry[]; busy: boolean; copy: Copy; place: (id: string | null) => void;
}) {
  const [chosen, setChosen] = useState('');
  return <fieldset data-art-frame={number}>
    <legend>{fill(copy.frame, { number: number + 1 })}</legend>
    {entry ? <>
      <bdi>{entry.title || copy.untitled}</bdi>
      <Button variant="secondary" disabled={busy} onClick={() => { setChosen(''); place(null); }}>{copy.remove}</Button>
    </> : <>
      <select aria-label={copy.choose} disabled={!options.length || busy}
        value={options.some(item => item.id === chosen) ? chosen : ''} onChange={event => setChosen(event.target.value)}>
        <option value="">{copy.choose}</option>
        {options.map(item => <option key={item.id} value={item.id}>{item.title || copy.untitled}</option>)}
      </select>
      <Button disabled={busy || !options.some(item => item.id === chosen)} onClick={() => place(chosen)}>{copy.hang}</Button>
    </>}
  </fieldset>;
}
