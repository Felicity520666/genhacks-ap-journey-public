export const DIMENSIONS = [1000, 625] as const;
export const TOOLS = ['pencil', 'brush', 'marker', 'eraser'] as const;
export type Tool = typeof TOOLS[number];
export type Point = readonly [number, number];
export type Stroke = { tool: Tool; color: string; width: number; points: Point[] };
export type Artwork = { strokes: Stroke[]; tiles?: number[] };
const tileColors = ['#fff9ef', '#783854', '#2f7560', '#c98331', '#405c92'];

export function paintStroke(target: CanvasRenderingContext2D, mark: Stroke) {
  const [first, ...rest] = mark.points;
  if (!first) return;
  target.save();
  target.globalCompositeOperation = mark.tool === 'eraser' ? 'destination-out' : 'source-over';
  target.globalAlpha = mark.tool === 'marker' ? .27 : mark.tool === 'brush' ? .86 : 1;
  target.strokeStyle = target.fillStyle = mark.color;
  target.lineJoin = target.lineCap = 'round';
  target.lineWidth = mark.width;
  target.beginPath();
  if (!rest.length) {
    target.arc(...first, mark.width / 2, 0, 2 * Math.PI);
    target.fill();
  } else {
    target.moveTo(...first);
    for (const point of rest) target.lineTo(...point);
    target.stroke();
  }
  target.restore();
}

export function paintArtwork(target: CanvasRenderingContext2D, art: Artwork) {
  const [w, h] = DIMENSIONS;
  target.clearRect(0, 0, w, h);
  art.tiles?.slice(0, 36).forEach((color, i) => {
    const size = h / 6;
    target.fillStyle = tileColors[color] ?? tileColors[0];
    target.fillRect((w - h) / 2 + (i % 6) * size, Math.floor(i / 6) * size, size + .1, size + .1);
  });
  art.strokes.forEach(mark => paintStroke(target, mark));
}

export function drawingLayer() {
  const layer = document.createElement('canvas');
  [layer.width, layer.height] = DIMENSIONS;
  return layer;
}

export async function artworkPng(art: Artwork, width = DIMENSIONS[0] as number) {
  const layer = drawingLayer();
  paintArtwork(layer.getContext('2d')!, art);
  const output = document.createElement('canvas');
  output.width = width;
  output.height = Math.round(width * DIMENSIONS[1] / DIMENSIONS[0]);
  const painter = output.getContext('2d')!;
  painter.fillStyle = '#fff';
  painter.fillRect(0, 0, output.width, output.height);
  painter.drawImage(layer, 0, 0, output.width, output.height);
  return new Promise<Blob>((resolve, reject) => output.toBlob(blob => {
    if (blob) resolve(blob);
    else reject(new Error('PNG encoding failed'));
  }));
}
