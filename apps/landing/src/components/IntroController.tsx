'use client';

import { useEffect, useRef } from 'react';

/** Starts the home intro's handoff (lib/motion/intro.ts) while the intro plays. Motion loads as
    a separate chunk through a dynamic import during the write-on, so pages without the intro
    never download it. If it never loads, landing.css lifts the intro by itself at 6s and the
    engine stops waiting for it then. Renders nothing; it finds the intro as its parent
    [data-intro]. */
export function IntroController() {
  const anchor = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const intro = anchor.current?.closest<HTMLElement>('[data-intro]');
    if (!intro || !document.documentElement.classList.contains('intro-on')) return;
    let off: (() => void) | undefined;
    let cancelled = false;
    import('@/lib/motion/intro').then(({ runIntro }) => {
      if (!cancelled) off = runIntro(intro);
    });
    return () => {
      cancelled = true;
      off?.();
    };
  }, []);

  return <span ref={anchor} hidden />;
}
