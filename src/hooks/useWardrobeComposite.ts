import { useEffect, useState } from 'react';
import { hairHex, type HairLook } from '../data/salonDye';

const root = '/assets/characters/shared-wardrobe';
const skinScale: Record<string, readonly [number, number, number]> = {
  f01: [1, 1, 1], f02: [.77, .63, .52], m01: [.99, .91, .84], m02: [.88, .74, .61],
};
// Centre of the neck just above the cut edge, measured on each authored head.
const neckCenters: Record<string, Record<HairLook['style'], number>> = {
  f01: { original: 239, tailored: 247, styled: 242, extensions: 247 },
  f02: { original: 256, tailored: 261, styled: 255, extensions: 251 },
  m01: { original: 247, tailored: 250, styled: 248, extensions: 250 },
  m02: { original: 259, tailored: 257, styled: 253, extensions: 249 },
};

const prepared = new Map<string, Promise<string>>();
const decoded = new Map<string, Promise<HTMLImageElement>>();

function image(url: string) {
  const cached = decoded.get(url);
  if (cached) return cached;
  const asset = new Image();
  asset.src = url;
  const pending = asset.decode().then(() => asset).catch(error => { decoded.delete(url); throw error; });
  if (decoded.size >= 80) decoded.delete(decoded.keys().next().value!);
  decoded.set(url, pending);
  return pending;
}

function maskedColor(ctx: CanvasRenderingContext2D, base: HTMLImageElement, mask: HTMLImageElement, transform: (value: number, shade: number, channel: number) => number, fillSkinEdges = false) {
  const { naturalWidth: width, naturalHeight: height } = base;
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(mask, 0, 0);
  const coverage = ctx.getImageData(0, 0, width, height).data;
  ctx.clearRect(0, 0, width, height);
  ctx.drawImage(base, 0, 0);
  const pixels = ctx.getImageData(0, 0, width, height);
  for (let i = 0; i < pixels.data.length; i += 4) {
    let strength = coverage[i] / 255;
    const column = (i / 4) % width;
    if (fillSkinEdges && strength === 0 && i >= width * 4 * 2 && i < coverage.length - width * 4 * 2 &&
        column > 1 && column < width - 2 && pixels.data[i] - pixels.data[i + 1] > 14 && pixels.data[i + 1] - pixels.data[i + 2] > 10) {
      const vertical = Math.min(coverage[i - width * 4], coverage[i + width * 4]);
      const horizontal = Math.min(coverage[i - 4], coverage[i + 4]);
      strength = Math.max(vertical, horizontal) / 255;
    }
    if (!strength || !pixels.data[i + 3]) continue;
    const shade = (pixels.data[i] * .2126 + pixels.data[i + 1] * .7152 + pixels.data[i + 2] * .0722) / 103;
    for (let channel = 0; channel < 3; channel++) {
      const value = pixels.data[i + channel];
      pixels.data[i + channel] = value + (transform(value, shade, channel) - value) * strength;
    }
  }
  ctx.putImageData(pixels, 0, 0);
}

function trimBodyNeck(ctx: CanvasRenderingContext2D, neckTop: number, stubHeight = 15) {
  // These shop frames share a centered, straight cut at the top of the neck.
  // Remove the stub and its antialiased outline before posing the authored head.
  ctx.clearRect(225, neckTop, 64, stubHeight);
}

function composite(body: string, identity: string, style: HairLook['style'], color: string | undefined, shop: boolean) {
  const key = JSON.stringify([body, identity, style, color]);
  const cached = prepared.get(key);
  if (cached) return cached;
  const stem = `${root}/heads/${identity}-${style}`;
  const skin = skinScale[identity];
  const work = Promise.all([
    image(body), image(`${stem}.webp`),
    color ? image(`${stem}.png`) : undefined,
    shop ? image(body.replace(/\.webp$/, '-skin.png')).catch(() => undefined) : undefined,
  ]).then(([clothes, head, pigment, skinMask]) => {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d')!;
    const qingheHoodie = body.endsWith('/qinghe-hoodie.webp');
    if (skinMask) {
      const deeperTone = identity === 'f02';
      const correction = [-26, -63, -72];
      const hoodieTone = identity === 'm02' ? [.84, .70, .60] : skin;
      maskedColor(ctx, clothes, skinMask, (value, _shade, channel) => deeperTone
        ? value + correction[channel] : value * (qingheHoodie ? hoodieTone[channel] : skin[channel]), deeperTone || qingheHoodie);
    }
    else ctx.drawImage(clothes, 0, 0);
    const neckTop = body.endsWith('/midnight-prom-gown.webp') ? 224 : 186;
    const attach = shop && skinMask && neckCenters[identity];
    if (attach) trimBodyNeck(ctx, neckTop, qingheHoodie ? 10 : undefined);
    // F02's uniform collar sits farther right than the shared head's neck.
    const nativeF02Uniform = !shop && identity === 'f02' && body.includes('_uniform_');
    const offsetX = attach ? 256 - attach[style] : nativeF02Uniform ? 269 - neckCenters.f02[style] : 0;
    const offsetY = attach ? neckTop - 185 : nativeF02Uniform && style === 'tailored' ? 3 : 0;
    if (qingheHoodie && identity === 'm02' && style === 'original') {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(512, 0);
      ctx.lineTo(512, 170);
      ctx.lineTo(278, 170);
      ctx.lineTo(275, 209);
      ctx.lineTo(226, 207);
      ctx.lineTo(228, 174);
      ctx.lineTo(0, 174);
      ctx.closePath();
      ctx.clip();
    }
    if (pigment && color) {
      const headCanvas = document.createElement('canvas');
      headCanvas.width = head.naturalWidth;
      headCanvas.height = head.naturalHeight;
      const tint = [1, 3, 5].map(offset => Number.parseInt(color.slice(offset, offset + 2), 16));
      const headCtx = headCanvas.getContext('2d')!;
      maskedColor(headCtx, head, pigment, (_value, shade, channel) =>
        tint[channel] * Math.min(shade, 1) + (255 - tint[channel]) * Math.min(Math.max(shade - 1, 0), .5));
      ctx.drawImage(headCanvas, offsetX, offsetY);
    } else {
      ctx.drawImage(head, offsetX, offsetY);
    }
    if (qingheHoodie && identity === 'm02' && style === 'original') ctx.restore();
    return canvas.toDataURL('image/webp', .92);
  }).catch(error => { prepared.delete(key); throw error; });
  if (prepared.size >= 36) prepared.delete(prepared.keys().next().value!);
  prepared.set(key, work);
  return work;
}

export function useWardrobeComposite(body: string | undefined, identity: string | undefined, look: HairLook, shop: boolean) {
  const color = hairHex(look);
  const { style } = look;
  const key = body && identity ? JSON.stringify([body, identity, style, color]) : undefined;
  const [ready, setReady] = useState<{ key: string; sprite: string }>();
  useEffect(() => {
    if (!body || !identity || !key) return;
    let active = true;
    void composite(body, identity, style, color, shop).then(sprite => {
      if (active) setReady({ key, sprite });
    }).catch(error => { console.error('Could not render wardrobe art', error); });
    return () => { active = false; };
  }, [body, identity, style, color, key, shop]);
  return key && ready?.key === key ? ready.sprite : undefined;
}
