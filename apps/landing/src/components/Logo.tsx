import { useId } from 'react';
import { cx } from './Icon';

/** The ت mark, inline so its parts can move (landing.css, "Logo mark"): the tile, the letter's
    bowl and its two dots, the second one gold. The bowl is drawn through a mask, a pen stroke
    along its centreline from the right tip to the left tip, so the home intro can write it the
    way Arabic is written; at rest the stroke is whole and the mark is the static logo. It
    carries its own Nile ground, so it works in both themes. */
export function LogoMark({ size = 30 }: { size?: number }) {
  const ink = `mark-ink-${useId().replace(/[^\w-]/g, '')}`;
  return (
    <svg className="pz-mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <mask id={ink} maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="64">
          <path className="pz-mark-ink" d="M53.32 19.03 L53 21 C50.75 35 44.5 43 34.75 44.25 C24.5 45.5 15.75 41 12 31 L11.3 29.13" fill="none" stroke="#ffffff" strokeWidth="12" strokeLinejoin="round" />
        </mask>
      </defs>
      <rect className="pz-mark-tile" width="64" height="64" rx="15" fill="#0b7062" />
      <g transform="translate(-0.5 1.5)">
        <path className="pz-mark-bowl" mask={`url(#${ink})`} d="M12 31 C 14.5 43.5, 24 49.5, 35 48 C 45.5 46.5, 52 37.5, 53 21 C 49.5 32.5, 43.5 39.5, 34.5 40.5 C 25 41.5, 17 38.5, 12 31 Z" fill="#ffffff" />
        <path className="pz-mark-dot" d="M25 18.5 L29.5 23 L25 27.5 L20.5 23 Z" fill="#ffffff" />
        <path className="pz-mark-dot is-gold" d="M37 18.5 L41.5 23 L37 27.5 L32.5 23 Z" fill="#f2b54a" />
      </g>
    </svg>
  );
}

/** The ت mark beside the Geist wordmark. */
export function Logo({ size = 30, href, label, arabic, className }: { size?: number; href?: string; label?: string; arabic?: boolean; className?: string }) {
  const inner = (
    <>
      <LogoMark size={size} />
      <span className="pz-logo-word">Tadween</span>
      {arabic ? <span className="pz-logo-ar" lang="ar">تدوين</span> : null}
    </>
  );
  return href ? (
    <a className={cx('pz-logo', className)} href={href} aria-label={label}>
      {inner}
    </a>
  ) : (
    <span className={cx('pz-logo', className)}>{inner}</span>
  );
}
