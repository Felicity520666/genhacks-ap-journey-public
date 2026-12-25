// Pure pigment operation; the input is a HAIR-ONLY RGBA layer, not a person.
// White mask = pigment; black = untouched. Alpha never changes.
export function tintHairPixels(rgba: Uint8ClampedArray, mask: Uint8ClampedArray, hex: string) {
  if (rgba.length !== mask.length || !/^#[0-9a-f]{6}$/i.test(hex)) throw new Error('Invalid hair pigment inputs');
  const rgb = [1, 3, 5].map(i => Number.parseInt(hex.slice(i, i + 2), 16));
  for (let i = 0; i < rgba.length; i += 4) {
    if (!rgba[i + 3]) continue;
    const coverage = mask[i] / 255 * (mask[i + 3] / 255);
    if (!coverage) continue;
    const luma = (.2126 * rgba[i] + .7152 * rgba[i + 1] + .0722 * rgba[i + 2]) / 255;
    const brightness = Math.min(1.47, .11 + luma * 2.15);
    const shadow = Math.min(1, brightness);
    const highlight = Math.max(0, brightness - 1);
    for (let c = 0; c < 3; c++) {
      const shade = rgb[c] * shadow + (255 - rgb[c]) * highlight;
      rgba[i + c] += (shade - rgba[i + c]) * coverage;
    }
  }
  return rgba;
}
