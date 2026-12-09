'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { cx } from './Icon';

/** A brand mark on an app-icon tile: the mark (an SVG in public/logos, drawn as a CSS mask)
    in `fg`, which can be a gradient, on `bg`. */
export interface LogoMark {
  name: string;
  logo: string;
  bg: string;
  fg: string;
}

// An app-icon tile in a headline that swaps one mark for the next every few seconds, the
// old one leaving upwards as the new one rises. `delay` staggers tiles in the same title.
// Decorative: the marks have no text, so the heading reads the same without them. With
// reduced motion it keeps the first mark; in a hidden tab it waits.
export function LogoCycle({ marks, delay = 0, every = 2600 }: { marks: LogoMark[]; delay?: number; every?: number }) {
  const [at, setAt] = useState(0);

  useEffect(() => {
    if (marks.length < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const next = () => {
      if (!document.hidden) setAt((i) => (i + 1) % marks.length);
    };
    let timer: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      next();
      timer = setInterval(next, every);
    }, every + delay);
    return () => {
      clearTimeout(start);
      clearInterval(timer);
    };
  }, [marks.length, delay, every]);

  return (
    <span className="pz-logotile" aria-hidden="true">
      {marks.map((m, i) => (
        <span
          key={m.name}
          className={cx('pz-logotile-face', i === at && 'is-on', i === (at - 1 + marks.length) % marks.length && 'is-off')}
          style={{ background: m.bg, ['--logo' as string]: `url(${m.logo})`, ['--fg' as string]: m.fg } as CSSProperties}
        >
          <span className="pz-logotile-mark" />
        </span>
      ))}
    </span>
  );
}
