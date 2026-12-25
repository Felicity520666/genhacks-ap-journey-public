import { registeredFrameForSprite } from '../hooks/useRegisteredAvatar';
import { useEffect, useState, type ReactNode } from 'react';

export type StageCanvas = readonly [width: number, height: number];
const defaultCanvas: StageCanvas = [1672, 941];
export type Anchor = readonly [x: number, y: number, height: number];

export function GroundedStage({ background, className, children, canvas = defaultCanvas }: { background?: string; className: string; children?: ReactNode; canvas?: StageCanvas }) {
  const [width, height] = canvas;
  return <svg className={className} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    {background && <image href={background} width={width} height={height}/>}
    {children}
  </svg>;
}

type Alpha = { w: number; h: number; left: number; right: number; top: number; sole: number; contactX: number };
const measured = new Map<string, Promise<Alpha>>();
export function measureAlpha(src: string) {
  const fixed = registeredFrameForSprite(src);
  if (fixed) return Promise.resolve(fixed);
  const cached = measured.get(src);
  if (cached) return cached;
  const image = new Image();
  image.src = src;
  const pending = image.decode().then(() => {
    const w = image.naturalWidth, h = image.naturalHeight;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d')!;
    ctx.drawImage(image, 0, 0);
    const rgba = ctx.getImageData(0, 0, w, h).data;
    let left = w, right = 0, top = h, sole = 0;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        if (rgba[(y * w + x) * 4 + 3] < 32) continue;
        left = Math.min(left, x); right = Math.max(right, x);
        top = Math.min(top, y); sole = y + 1;
      }
    }
    let contactLeft = w, contactRight = -1;
    for (let y = Math.max(0, sole - 18); y < sole; y++) {
      for (let x = left; x <= right; x++) {
        if (rgba[(y * w + x) * 4 + 3] < 160) continue;
        contactLeft = Math.min(contactLeft, x);
        contactRight = Math.max(contactRight, x);
      }
    }
    const contactX = contactRight >= contactLeft ? (contactLeft + contactRight) / 2 : (left + right) / 2;
    return { w, h, left, right, top, sole, contactX };
  }).catch(error => { measured.delete(src); throw error; });
  measured.set(src, pending);
  return pending;
}

export function GroundedFigure({ src, geometrySource = src, overlay, at, role, canvas = defaultCanvas, alignSole = false, useFrameHeight = false, mirror = false }: {
  src: string; geometrySource?: string; overlay?: string; at: Anchor; role: string; canvas?: StageCanvas; alignSole?: boolean; useFrameHeight?: boolean; mirror?: boolean;
}) {
  const [width, height] = canvas;
  const [loaded, setLoaded] = useState<{src: string; alpha: Alpha}>();
  useEffect(() => {
    if (!geometrySource || registeredFrameForSprite(geometrySource)) return;
    let active = true;
    void measureAlpha(geometrySource).then(alpha => { if (active) setLoaded({src: geometrySource, alpha}); }).catch(() => undefined);
    return () => { active = false; };
  }, [geometrySource]);
  const geometry = registeredFrameForSprite(geometrySource) ?? (loaded?.src === geometrySource ? loaded.alpha : undefined);
  if (!src || !geometry || geometry.sole <= geometry.top) return null;
  const {w, h, left, right, top, sole, contactX} = geometry;
  const [nx, ny, size] = at;
  const x = nx * width, y = ny * height;
  const scale = size * height / (useFrameHeight ? h : sole - top);
  const anchorX = alignSole ? contactX : (left + right) / 2;
  const placement = { x: x - anchorX * scale, y: y - sole * scale, width: w * scale, height: h * scale };
  const transform = mirror ? `translate(${x * 2} 0) scale(-1 1)` : undefined;
  return <g data-stage-actor={role} data-sole={`${x},${y}`}>
    <ellipse cx={x} cy={y - 2} rx={size * 70} ry={size * 11} fill="#252333" opacity=".24"/>
    <image href={src} transform={transform} {...placement}/>
    {overlay && <image href={overlay} transform={transform} {...placement}/>}
  </g>;
}
