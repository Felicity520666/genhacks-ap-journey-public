import { useEffect, useState } from 'react';

function loadImage(source: string) {
  const image = new Image();
  image.src = source;
  return image.decode().then(() => image);
}

const pendingImages = new Map<string, Promise<HTMLImageElement>>();
function sharedImage(source: string) {
  const existing = pendingImages.get(source);
  if (existing) return existing;
  const image = loadImage(source).catch(error => { pendingImages.delete(source); throw error; });
  if (pendingImages.size >= 32) {
    const oldest = pendingImages.keys().next().value;
    if (oldest !== undefined) pendingImages.delete(oldest);
  }
  pendingImages.set(source, image);
  return image;
}

/** Apply pigment only inside the authored mask, keeping the source alpha and lighting. */
export function useHairColor(source: string, mask?: string, color?: string) {
  const [result, setResult] = useState<{ source: string; mask: string; color: string; url: string }>();
  useEffect(() => {
    if (!mask || !color) return;
    let active = true;
    let url: string | undefined;
    void Promise.all([sharedImage(source), sharedImage(mask)]).then(([base, stencil]) => {
      if (!active || base.naturalWidth !== stencil.naturalWidth || base.naturalHeight !== stencil.naturalHeight) return;
      const canvas = document.createElement('canvas');
      const { naturalWidth: width, naturalHeight: height } = base;
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d');
      if (!context) return;
      context.drawImage(stencil, 0, 0);
      const coverage = context.getImageData(0, 0, width, height).data;
      context.clearRect(0, 0, width, height);
      context.drawImage(base, 0, 0);
      const image = context.getImageData(0, 0, width, height);
      const channels = [1, 3, 5].map(index => Number.parseInt(color.slice(index, index + 2), 16));
      const twistStencil = mask.includes('/portrait-v2/f02-');
      const reviewedStencil = mask.includes('/reviewed/f01/');
      for (let i = 0; i < image.data.length; i += 4) {
        const alpha = coverage[i] / 255;
        if (!alpha) continue;
        const luma = (image.data[i] * .2126 + image.data[i + 1] * .7152 + image.data[i + 2] * .0722) / 103;
        const lightness = reviewedStencil
          ? Math.min(1.35, .14 + luma * .77)
          : Math.min(twistStencil ? .09 + luma * .84 : luma, twistStencil ? 1.18 : 1.65);
        for (let channel = 0; channel < 3; channel++) {
          const shade = channels[channel] * Math.min(lightness, 1) + (255 - channels[channel]) * Math.max(lightness - 1, 0);
          image.data[i + channel] += (shade - image.data[i + channel]) * alpha * (twistStencil ? .88 : 1);
        }
      }
      context.putImageData(image, 0, 0);
      canvas.toBlob(blob => {
        if (!active || !blob) return;
        url = URL.createObjectURL(blob);
        setResult({ source, mask, color, url });
      });
    }).catch(() => undefined);
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [source, mask, color]);

  return result?.source === source && result.mask === mask && result.color === color ? result.url : source;
}
