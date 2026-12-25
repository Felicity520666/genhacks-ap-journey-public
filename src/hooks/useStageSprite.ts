import { useEffect, useState } from 'react';

/** Keep the visible figure grounded independently of transparent sprite margins. */
export function useStageSprite(source?: string) {
  const [result, setResult] = useState<{ source: string; url: string }>();
  useEffect(() => {
    if (!source) return;
    let active = true;
    let url: string | undefined;
    const image = new Image();
    image.src = source;
    void image.decode().then(() => {
      if (!active) return;
      const canvas = document.createElement('canvas');
      const { naturalWidth: width, naturalHeight: height } = image;
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(image, 0, 0);
      const pixels = ctx.getImageData(0, 0, width, height).data;
      const rows = new Uint32Array(height);
      const columns = new Uint32Array(width);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          if (pixels[(y * width + x) * 4 + 3] < 100) continue;
          rows[y]++;
          columns[x]++;
        }
      }
      const left = columns.findIndex(count => count > 5);
      const top = rows.findIndex(count => count > 5);
      if (left < 0 || top < 0) return;
      let right = width - 1;
      let bottom = height - 1;
      while (columns[right] <= 5) right--;
      while (rows[bottom] <= 5) bottom--;
      canvas.width = right - left + 1;
      canvas.height = bottom - top + 1;
      ctx.drawImage(image, -left, -top);
      canvas.toBlob(blob => {
        if (!active || !blob) return;
        url = URL.createObjectURL(blob);
        setResult({ source, url });
      });
    }).catch(() => undefined);
    return () => {
      active = false;
      if (url) URL.revokeObjectURL(url);
    };
  }, [source]);
  return result?.source === source ? result?.url : source;
}
