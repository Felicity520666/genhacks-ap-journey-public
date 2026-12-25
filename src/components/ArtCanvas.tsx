import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { DIMENSIONS, drawingLayer, paintArtwork, paintStroke, type Artwork, type Point, type Stroke, type Tool } from '../data/artStudio/drawing';

type Pen = { tool: Tool; color: string; width: number };

export default function ArtCanvas({ art, pen, label, help, disabled, onStroke }: {
  art: Artwork; pen: Pen; label: string; help: string; disabled: boolean; onStroke: (stroke: Stroke) => void;
}) {
  const [width, height] = DIMENSIONS;
  const paper = useRef<HTMLCanvasElement>(null);
  const backdrop = useRef<HTMLCanvasElement | undefined>(undefined);
  const active = useRef<{ pointer: number; stroke: Stroke } | undefined>(undefined);
  const animation = useRef(0);
  const [cursor, moveCursor] = useState<Point>([width / 2, height / 2]);
  const [focused, setFocused] = useState(false);
  const bound = (x: number, y: number): Point => [Math.round(Math.max(0, Math.min(width, x))), Math.round(Math.max(0, Math.min(height, y)))];

  function render() {
    const target = paper.current?.getContext('2d');
    if (!target || !backdrop.current) return;
    target.clearRect(0, 0, width, height);
    target.drawImage(backdrop.current, 0, 0);
    if (active.current) paintStroke(target, active.current.stroke);
  }

  function queueRender() {
    if (animation.current) return;
    animation.current = requestAnimationFrame(() => { animation.current = 0; render(); });
  }

  useEffect(() => {
    const layer = backdrop.current ?? drawingLayer();
    backdrop.current = layer;
    paintArtwork(layer.getContext('2d')!, art);
    queueRender();
  }, [art]);
  useEffect(() => () => {
    cancelAnimationFrame(animation.current);
    animation.current = 0;
  }, []);

  function addPoint(stroke: Stroke, event: PointerEvent<HTMLCanvasElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    const points = event.nativeEvent.getCoalescedEvents?.() ?? [];
    for (const item of points.length ? points : [event]) {
      const next = bound((item.clientX - rect.x) * width / rect.width, (item.clientY - rect.y) * height / rect.height);
      const last = stroke.points[stroke.points.length - 1];
      if (!last || Math.hypot(next[0] - last[0], next[1] - last[1]) >= 1.5) stroke.points.push(next);
    }
  }

  function finish(event: PointerEvent<HTMLCanvasElement>) {
    const drawing = active.current;
    if (!drawing || drawing.pointer !== event.pointerId) return;
    if (event.type === 'pointerup') addPoint(drawing.stroke, event);
    active.current = undefined;
    onStroke(drawing.stroke);
  }

  return <>
    <div className="art-canvas">
      <canvas ref={paper} width={width} height={height} aria-label={label} aria-describedby="art-keyboard-tip" tabIndex={0}
        onFocus={event => setFocused(event.currentTarget.matches(':focus-visible'))}
        onBlur={() => setFocused(false)}
        onPointerDown={event => {
          if (disabled || active.current || event.button !== 0) return;
          const stroke: Stroke = { ...pen, points: [] };
          active.current = { pointer: event.pointerId, stroke };
          event.currentTarget.setPointerCapture(event.pointerId);
          addPoint(stroke, event);
          queueRender();
        }}
        onPointerMove={event => {
          if (active.current?.pointer !== event.pointerId) return;
          addPoint(active.current.stroke, event);
          queueRender();
        }}
        onPointerUp={finish} onPointerCancel={finish} onLostPointerCapture={finish}
        onKeyDown={event => {
          if (disabled || event.ctrlKey || event.metaKey || event.altKey) return;
          const x = event.key === 'ArrowLeft' ? -10 : event.key === 'ArrowRight' ? 10 : 0;
          const y = event.key === 'ArrowUp' ? -10 : event.key === 'ArrowDown' ? 10 : 0;
          if (!x && !y && event.key !== ' ') return;
          event.preventDefault();
          setFocused(true);
          const next = bound(cursor[0] + x, cursor[1] + y);
          moveCursor(next);
          if (event.key === ' ' || event.shiftKey) onStroke({ ...pen, points: event.key === ' ' ? [cursor] : [cursor, next] });
        }}/>
      {focused && <span className="art-cursor" style={{ left: `${cursor[0] * 100 / width}%`, top: `${cursor[1] * 100 / height}%` }} aria-hidden="true"/>}
    </div>
    <p id="art-keyboard-tip" className="art-keyboard-tip">{help}</p>
  </>;
}
