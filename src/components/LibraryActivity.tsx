import { useEffect, useRef, useState } from 'react';
import { useLocale } from '../i18n/LocaleContext';
import { useSaveContext } from '../hooks/SaveContext';
import { bookCopy, type BookId } from '../data/library/catalog';
import { LIBRARY_COPY } from '../data/library/copy';
import Button from './Button';

export type LibraryView = 'main' | 'shelf' | BookId;
type Book = ReturnType<typeof bookCopy>[number];
const normalize = (value: string) => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().trim();

export default function LibraryActivity({ view, go }: { view: LibraryView; go: (view: LibraryView) => void }) {
  const { locale } = useLocale();
  const copy = LIBRARY_COPY[locale];
  const { save } = useSaveContext();
  const bookmarks = save.campusExploration?.library?.bookmarks ?? [];
  const books = bookCopy(locale);
  const [query, setQuery] = useState('');
  const [onlyBookmarks, setOnlyBookmarks] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => { heading.current?.focus({ preventScroll: true }); }, [view]);
  if (view === 'main') return <Button onClick={() => go('shelf')}>{copy.enter}</Button>;

  const book = books.find(item => item.id === view);
  if (book) return <>
    <Button variant="secondary" onClick={() => go('shelf')}>{copy.shelf}</Button>
    <h2 tabIndex={-1} ref={heading} dir="auto">{book.title}</h2>
    <ReadingBook key={book.id} book={book}/>
  </>;

  const parts = normalize(query).split(/\s+/).filter(Boolean);
  const results = books.filter(item => {
    if (onlyBookmarks && !bookmarks.includes(item.id)) return false;
    const catalogueText = normalize([item.title, item.publisher, ...item.topics.map(topic => copy[topic])].join(' '));
    return parts.every(part => catalogueText.includes(part));
  });
  return <>
    <Button variant="secondary" onClick={() => go('main')}>{copy.exitShelf}</Button>
    <h2 tabIndex={-1} ref={heading}>{copy.shelf}</h2>
    <label className="library-search">{copy.search}
      <input type="search" value={query} dir="auto" onChange={event => setQuery(event.target.value)}/>
    </label>
    <label className="library-bookmarks"><input type="checkbox" checked={onlyBookmarks}
      onChange={event => setOnlyBookmarks(event.target.checked)}/>{copy.bookmarkedOnly}</label>
    {results.length ? <ul className="library-shelf" aria-label={copy.shelf}>
      {results.map(item => <li key={item.id}>
        <Button data-book-id={item.id} onClick={() => go(item.id)}>
          <span dir="auto">{item.title}</span>
          {bookmarks.includes(item.id) && <small>{copy.bookmark}</small>}
        </Button>
      </li>)}
    </ul> : <p role="status">{copy.empty}</p>}
  </>;
}

function ReadingBook({ book }: { book: Book }) {
  const { locale } = useLocale();
  const copy = LIBRARY_COPY[locale];
  const { save, updateSave } = useSaveContext();
  const library = save.campusExploration?.library;
  const bookmarked = library?.bookmarks.includes(book.id) ?? false;
  const savedNote = library?.notes[book.id] ?? '';
  const [note, setNote] = useState(savedNote);
  const [confirmed, setConfirmed] = useState(false);

  function write(action: (value: NonNullable<NonNullable<typeof save.campusExploration>['library']>) =>
    NonNullable<NonNullable<typeof save.campusExploration>['library']>) {
    updateSave(current => {
      const progress = current.campusExploration ?? { visited: [], rewarded: [] };
      return { campusExploration: { ...progress, library: action(progress.library ?? { bookmarks: [], notes: {} }) } };
    });
  }

  function toggleBookmark() {
    write(current => ({ ...current, bookmarks: current.bookmarks.includes(book.id)
      ? current.bookmarks.filter(id => id !== book.id) : [...current.bookmarks, book.id] }));
  }

  return <div className="library-reading">
    <p><bdi className="library-publisher" lang="en">{book.publisher}</bdi> <span>{copy.english}</span></p>
    <p>{book.summary}</p>
    <aside><strong>{copy.studyNote}</strong><p>{book.studyNote}</p></aside>
    <p id="library-link-behavior">{copy.newTab}</p>
    <ul className="library-links" aria-describedby="library-link-behavior">
      {book.links.map(link => <li key={link.url}>
        <a href={link.url} target="_blank" rel="noopener noreferrer">{link.label}</a>
      </li>)}
    </ul>
    <Button variant="secondary" aria-pressed={bookmarked} onClick={toggleBookmark}>{copy.bookmark}</Button>
    <form className="library-note" onSubmit={event => {
      event.preventDefault();
      write(current => ({ ...current, notes: { ...current.notes, [book.id]: note } }));
      setConfirmed(true);
    }}>
      <label>{copy.note}<textarea value={note} dir="auto" maxLength={400}
        onChange={event => { setNote(event.target.value); setConfirmed(false); }}/></label>
      <Button type="submit" disabled={note === savedNote}>{copy.saveNote}</Button>
      {confirmed && <p role="status">{copy.saved}</p>}
    </form>
  </div>;
}
