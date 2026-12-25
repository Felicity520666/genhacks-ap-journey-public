import { useEffect, useState } from 'react';

export async function preloadImage(src: string): Promise<void> {
  const image = new Image();
  image.src = src;
  await image.decode().catch(() => { if (!image.complete) throw new Error(`Unable to decode ${src}`); });
}

export default function StoryBackground({ src, fallback }: { src: string; fallback?: string }) {
  const [displaySrc, setDisplaySrc] = useState(fallback ?? src);
  const [incomingSrc, setIncomingSrc] = useState<string | null>(null);
  const [crossfading, setCrossfading] = useState(false);
  useEffect(() => {
    setIncomingSrc(null);
    setCrossfading(false);
    if (src === displaySrc) return;
    let cancelled = false, frame = 0, timer = 0;
    const image = new Image();
    image.src = src;
    void image.decode().then(() => src, () => fallback).then(next => {
      if (cancelled || !next || next === displaySrc) return;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) { setDisplaySrc(next); return; }
      setIncomingSrc(next);
      frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => {
        if (cancelled) return;
        setCrossfading(true);
        timer = window.setTimeout(() => { setDisplaySrc(next); setIncomingSrc(null); setCrossfading(false); }, 240);
      }); });
    });
    return () => { cancelled = true; cancelAnimationFrame(frame); clearTimeout(timer); };
  }, [src, fallback, displaySrc]);
  return <div className="story__backgrounds" aria-hidden="true">
    <div className="story__bg story__bg-layer story__bg-layer--settled" style={{ backgroundImage: `url(${displaySrc})` }}/>
    {incomingSrc && (
      <div className={`story__bg story__bg-layer story__bg-layer--incoming${crossfading ? ' story__bg-layer--visible' : ''}`} style={{ backgroundImage: `url(${incomingSrc})` }}/>
    )}
  </div>;
}
