import Button from './Button';
import StoryBackground from './StoryBackground';
import './ChapterIntertitle.css';

export const YEARS_ART = '/assets/story/afterword/years.webp';

export default function ChapterIntertitle({ title, subtitle, nextLabel, onNext }: {
  title: string; subtitle?: string; nextLabel: string; onNext: () => void;
}) {
  return <main className="chapter-intertitle">
    <StoryBackground src={YEARS_ART}/>
    <div className="chapter-intertitle__contents">
      <h1>{title}</h1>
      {subtitle && <p className="chapter-intertitle__subtitle">{subtitle}</p>}
      <Button onClick={onNext} autoFocus>{nextLabel}</Button>
    </div>
  </main>;
}
