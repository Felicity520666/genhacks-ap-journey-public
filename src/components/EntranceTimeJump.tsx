import { useEffect, useState } from 'react';
import { preloadImage } from './StoryBackground';
import './EntranceTimeJump.css';

const COURTYARD = '/assets/backgrounds/bg_school_campus_courtyard_v001.webp';
const MEMORY = '/assets/story/afterword/years.webp';

export default function EntranceTimeJump({ title, destination, onComplete }: {
  title: string;
  destination: string;
  onComplete: () => void;
}) {
  const [timing, setTiming] = useState<{ fade: number; courtyard: boolean }>();
  useEffect(() => {
    let active = true;
    let timer: number | undefined;
    const fade = matchMedia('(prefers-reduced-motion: reduce)').matches ? 80 : 900;
    void Promise.allSettled([preloadImage(COURTYARD), preloadImage(destination)]).then(([art]) => {
      if (!active) return;
      setTiming({ fade, courtyard: art.status === 'fulfilled' });
      timer = window.setTimeout(onComplete, 2000 + fade * 2);
    });
    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [destination, onComplete]);

  return <div className="entrance-time-jump" data-playing={timing ? '' : undefined}
    style={{ '--jump-fade': `${timing?.fade ?? 900}ms` } as React.CSSProperties}>
    <div className="entrance-time-jump__memory" style={{ backgroundImage: `url(${MEMORY})` }} aria-hidden="true"/>
    {timing?.courtyard && <div className="entrance-time-jump__courtyard" style={{ backgroundImage: `url(${COURTYARD})` }} aria-hidden="true"/>}
    <h1 role="status">{title}</h1>
  </div>;
}
