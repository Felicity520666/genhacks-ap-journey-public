import { useEffect, useState } from 'react';
import type { AvatarFrame, AvatarPlan, CompleteAvatar, RegisteredAvatar } from '../data/avatarRig';
import { tintHairPixels } from '../data/hairPixels';

type Status = 'pending' | 'ready' | 'unavailable';
export type AvatarRender = { src: string; status: Status; registered: boolean };

const images = new Map<string, Promise<HTMLImageElement>>();
const complete = new Map<string, string>();
const running = new Map<string, Promise<string>>();
const frames = new Map<string, AvatarFrame>();
function limit<K, V>(map: Map<K, V>, cap: number) {
  while (map.size > cap) {
    const key = map.keys().next().value;
    if (key === undefined) return;
    map.delete(key);
  }
}
function load(src: string) {
  const existing = images.get(src);
  if (existing) return existing;
  const image = new Image();
  image.src = src;
  const pending = image.decode().then(() => image).catch(error => { images.delete(src); throw error; });
  images.set(src, pending);
  limit(images, 40);
  return pending;
}
function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas unavailable');
  return { c, ctx };
}
export function registeredFrameForSprite(src?: string) {
  return src ? frames.get(src) : undefined;
}
async function compose(art: RegisteredAvatar) {
  const { w, h } = art.frame;
  const [body, rear, front, mask] = await Promise.all([load(art.plate), load(art.rear), load(art.front), load(art.mask)]);
  if ([body, rear, front, mask].some(i => i.naturalWidth !== w || i.naturalHeight !== h)) {
    throw new Error('Avatar assets do not share the registered frame');
  }
  const stage = canvas(w, h);
  const stencil = canvas(w, h);
  stencil.ctx.drawImage(mask, 0, 0);
  const coverage = stencil.ctx.getImageData(0, 0, w, h).data;
  function layer(image: HTMLImageElement) {
    if (!art.color) { stage.ctx.drawImage(image, 0, 0); return; }
    const scratch = canvas(w, h);
    scratch.ctx.drawImage(image, 0, 0);
    const pixels = scratch.ctx.getImageData(0, 0, w, h);
    tintHairPixels(pixels.data, coverage, art.color);
    scratch.ctx.putImageData(pixels, 0, 0);
    stage.ctx.drawImage(scratch.c, 0, 0);
  }
  layer(rear); stage.ctx.drawImage(body, 0, 0); layer(front);
  const src = stage.c.toDataURL('image/png');
  frames.set(src, art.frame); limit(frames, 96);
  return src;
}
// Complete artwork can be dyed only by its own exact, visually reviewed stencil.
async function renderComplete(plan: CompleteAvatar) {
  const base = await load(plan.src);
  if (!plan.color) return plan.src;
  if (!plan.mask) throw new Error('No exact hair stencil');
  const mask = await load(plan.mask);
  const { naturalWidth: w, naturalHeight: h } = base;
  if (mask.naturalWidth !== w || mask.naturalHeight !== h) throw new Error('Hair mask dimension mismatch');
  const stage = canvas(w, h);
  const stencil = canvas(w, h);
  stage.ctx.drawImage(base, 0, 0);
  stencil.ctx.drawImage(mask, 0, 0);
  const pixels = stage.ctx.getImageData(0, 0, w, h);
  tintHairPixels(pixels.data, stencil.ctx.getImageData(0, 0, w, h).data, plan.color);
  stage.ctx.putImageData(pixels, 0, 0);
  return stage.c.toDataURL('image/png');
}
function keyOf(plan: AvatarPlan) {
  if (plan.kind === 'unavailable') return '';
  if (plan.kind === 'complete') return [plan.src, plan.mask ?? '', plan.color ?? 'natural'].join('|');
  return [plan.art.plate, plan.art.rear, plan.art.color ?? 'natural'].join('|');
}
function render(plan: AvatarPlan, key: string) {
  const done = complete.get(key);
  if (done) return Promise.resolve(done);
  const pending = running.get(key);
  if (pending) return pending;
  if (plan.kind === 'unavailable') return Promise.reject(new Error('No compatible avatar artwork'));
  const result = (plan.kind === 'rig' ? compose(plan.art) : renderComplete(plan))
    .then(src => { complete.set(key, src); limit(complete, 48); return src; })
    .finally(() => running.delete(key));
  running.set(key, result);
  return result;
}
export function renderAvatarPlan(plan: CompleteAvatar) { return render(plan,keyOf(plan)); }
/** A stale color or hairstyle cannot win after a newer preview has been requested.
 * Cache decoded complete renders so same-scene page changes do not flash. */
export function useAvatarRender(plan: AvatarPlan): AvatarRender {
  const key = keyOf(plan);
  const [settled, setSettled] = useState<{ key: string; src: string; status: Status }>();
  useEffect(() => {
    if (!key) return;
    let active = true;
    void render(plan, key).then(src => { if (active) setSettled({ key, src, status: 'ready' }); },
      () => { if (active) setSettled({ key, src: '', status: 'unavailable' }); });
    return () => { active = false; };
    // The key contains every input to the registered art (including the exact HEX).
  }, [key]);
  const cached = complete.get(key);
  if (!key) return { src: '', status: 'unavailable', registered: false };
  if (cached) return { src: cached, status: 'ready', registered: plan.kind === 'rig' };
  if (settled?.key === key) return { src: settled.src, status: settled.status, registered: plan.kind === 'rig' };
  return { src: '', status: 'pending', registered: plan.kind === 'rig' };
}
