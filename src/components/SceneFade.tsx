import { useEffect, useRef, useState } from 'react';

export const AGE_INTERTITLE = {
  en: 'A few years later…', 'zh-CN': '几年后……', 'zh-TW': '幾年後……',
  ja: '数年後……', ko: '몇 년 후…', ar: 'بعد بضع سنوات…',
  hi: 'कुछ साल बाद…', fr: 'Quelques années plus tard…',
  de: 'Ein paar Jahre später…', es: 'Unos años después…', 'pt-BR': 'Alguns anos depois…',
} as const;

export function useSceneFade() {
  const task = useRef<AbortController | null>(null);
  const [phase, setPhase] = useState<'idle' | 'covering' | 'covered' | 'revealing'>('idle');
  useEffect(() => () => task.current?.abort(), []);

  async function run(swap: () => void, hold = 0, ready?: Promise<unknown>) {
    if (task.current) return;
    const control = new AbortController();
    task.current = control;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const wait = (ms: number) => new Promise<void>(resolve => {
      const cancel = () => { clearTimeout(timer); resolve(); };
      const timer = setTimeout(() => { control.signal.removeEventListener('abort', cancel); resolve(); }, ms);
      control.signal.addEventListener('abort', cancel, { once: true });
    });
    setPhase('covering');
    await wait(reduced ? 20 : 190);
    if (control.signal.aborted) return;
    setPhase('covered');
    await Promise.all([hold ? wait(hold) : undefined, ready]);
    if (control.signal.aborted) return;
    swap();
    await wait(45);
    if (control.signal.aborted) return;
    setPhase('revealing');
    await wait(reduced ? 20 : 190);
    if (control.signal.aborted) return;
    setPhase('idle');
    task.current = null;
  }
  return { phase, run, busy: phase !== 'idle' };
}

export default function SceneFade({ phase, title }: { phase: ReturnType<typeof useSceneFade>['phase']; title?: string }) {
  if (phase === 'idle') return null;
  return <div className={`full-scene-fade full-scene-fade--${phase}`}>
    {phase === 'covered' && title && <span role="status">{title}</span>}
  </div>;
}
