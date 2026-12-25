import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Layout from '../components/Layout';
import { LIBRARY_COPY } from '../data/library/copy';
import { STUDY_DESK_COPY } from '../data/studyDesk/copy';
import { RESOURCE_CONTENT, RESOURCE_TIPS, RESOURCE_UI } from '../data/studyDesk/resourceCopy';
import { RESOURCES, RESOURCE_CATEGORIES, type ResourceCategory, type StudyResource } from '../data/studyDesk/resources';
import { useSaveContext } from '../hooks/SaveContext';
import { useLocale } from '../i18n/LocaleContext';

const image = '/assets/backgrounds/study/resource-room.webp';
const categories = ['all', ...RESOURCE_CATEGORIES, 'saved'] as const;
const tips = ['limits', 'derivatives', 'integrals', 'differential-equations', 'free-response', 'finalReview'] as const;
type Filter = ResourceCategory | 'all' | 'saved';
const normalize = (value: string) => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim();

export default function ResourceRoom() {
  const { locale } = useLocale();
  const { save, updateSave } = useSaveContext();
  const desk = STUDY_DESK_COPY[locale];
  const copy = RESOURCE_UI[locale];
  const content = RESOURCE_CONTENT[locale];
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const categoryControl = useRef<HTMLSelectElement>(null);
  const bookmarks = new Set(save.studyDesk.bookmarks);
  const query = normalize(search).split(/\s+/).filter(Boolean);
  const matches = RESOURCES.filter(resource => {
    if (filter === 'saved' ? !bookmarks.has(resource.id) : filter !== 'all' && filter !== resource.category) return false;
    const text = normalize([
      content[resource.id], content[`${resource.id}Note`], resource.publisher, copy[resource.category], resource.tags,
    ].join(' '));
    return query.every(term => text.includes(term));
  });

  function toggleBookmark(id: StudyResource['id']) {
    if (filter === 'saved') categoryControl.current?.focus({ preventScroll: true });
    updateSave(current => {
      const progress = current.studyDesk;
      const existing = progress.bookmarks.includes(id);
      return {
        studyDesk: { ...progress, bookmarks: existing ? progress.bookmarks.filter(key => key !== id) : [...progress.bookmarks, id] },
      };
    });
  }

  return <Layout showHomeNav showMenuNav title={desk.room}>
    <div className="screen study-tools" dir={locale === 'ar' ? 'rtl' : undefined}>
      <header className="study-tools__heading">
        <div><h1>{desk.room}</h1><Link to="/study/desk">{desk.desk}</Link></div>
      </header>
      <div className="resource-room__intro">
        <img src={image} alt=""/>
        <p>{copy.intro}</p>
      </div>
      <section className="study-tool-panel" aria-label={desk.room}>
        <div className="study-tool-form resource-room__filters">
          <label>{copy.search}<input type="search" value={search} dir="auto" onChange={event => setSearch(event.target.value)}/></label>
          <label>{copy.category}<select value={filter} ref={categoryControl} onChange={event => setFilter(event.target.value as Filter)}>
            {categories.map(id => <option value={id} key={id}>{copy[id]}</option>)}
          </select></label>
        </div>
        <p id="study-external-links">{desk.linksNotice}</p>
        {matches.length === 0 ? <p role="status">{copy.empty}</p> : <ul className="resource-room__list">
          {matches.map(resource => <li key={resource.id} data-study-resource={resource.id}>
            <p className="resource-room__publisher"><bdi dir="ltr" lang="en">{resource.publisher}</bdi></p>
            <h2 id={`study-resource-title-${resource.id}`}>{content[resource.id]}</h2>
            <p className="resource-room__access">{copy[resource.access]}</p>
            <p>{content[`${resource.id}Note`]}</p>
            <div className="study-tool-actions">
              <a href={resource.url} target="_blank" rel="noopener noreferrer"
                aria-labelledby={`study-resource-link-${resource.id} study-resource-title-${resource.id}`}
                aria-describedby="study-external-links">
                <span id={`study-resource-link-${resource.id}`}>{copy.open}</span> <span aria-hidden="true">↗</span>
              </a>
              <Button variant="secondary" aria-pressed={bookmarks.has(resource.id)} data-resource-bookmark={resource.id}
                onClick={() => toggleBookmark(resource.id)}>
                {copy.bookmark}<span className="sr-only"> {content[resource.id]}</span>
              </Button>
            </div>
          </li>)}
        </ul>}
      </section>
      <section className="study-tool-panel resource-room__tips" aria-labelledby="study-tips-title">
        <h2 id="study-tips-title">{copy.tips}</h2>
        {tips.map(id => <details key={id}>
          <summary>{id === 'finalReview' ? copy.finalReview : LIBRARY_COPY[locale][id]}</summary>
          <p>{RESOURCE_TIPS[locale][id]}</p>
        </details>)}
      </section>
    </div>
  </Layout>;
}
