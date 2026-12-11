'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Dict } from '@/content/types';
import { CONSENT_COOKIE, CONSENT_COOKIE_DOMAIN, CONSENT_REGION, COOKIE_SETTINGS_HREF } from '@/lib/config';
import { Icon, cx } from './Icon';

type Consent = 'granted' | 'denied';
/** The banner on its way out (landing.css, "cookie banner"): open; bitten (Accept: a bite comes
    out of the cookie); toast (the card folds into "Cookies accepted"); gone (the toast fades);
    declined (Reject: the card settles away). */
type Phase = 'open' | 'bitten' | 'toast' | 'gone' | 'declined';
/** When each step starts, in ms from the click; the CSS plays each step. */
const FOLD_AT = 750;
const FADE_AT = 3000;
const CLOSED_AT = 3500;
const DECLINED_AT = 500;
/** The toast: its text plus 18px on each side, one 40px line. */
const TOAST_PAD = 36;
const TOAST_HEIGHT = 40;

const COUNTRY_KEY = 'tdw_country';

const savedConsent = () => new RegExp(`(?:^|;\\s*)${CONSENT_COOKIE}=(granted|denied)(?:;|$)`).exec(document.cookie)?.[1];

/** The visitor's country from Cloudflare, which answers /cdn-cgi/trace on any proxied host
    (`loc=DE`), kept for the session. Without an answer (local dev) the visitor counts as
    outside the region. */
async function visitorCountry() {
  try {
    const saved = sessionStorage.getItem(COUNTRY_KEY);
    if (saved) return saved;
    const res = await fetch('/cdn-cgi/trace');
    const country = res.ok ? /^loc=([A-Z]{2})$/m.exec(await res.text())?.[1] : undefined;
    if (!country) return '';
    sessionStorage.setItem(COUNTRY_KEY, country);
    return country;
  } catch {
    return '';
  }
}

/** Google Consent Mode: the GTM container follows the answer. There's no gtag without GTM_ID. */
const updateGoogleConsent = (value: Consent) =>
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.('consent', 'update', {
    ad_storage: value,
    ad_user_data: value,
    ad_personalization: value,
    analytics_storage: value,
  });

/** The cookie on the banner, in its own illustration colours (--cookie, tokens.css). Accepting
    grows three circles in its mask into a bite and throws two crumbs off it (landing.css). */
function CookieMark() {
  return (
    <svg className="pz-consent-cookie" viewBox="0 0 48 48" width="40" height="40" aria-hidden="true">
      <defs>
        <mask id="pz-consent-bite" maskUnits="userSpaceOnUse" x="0" y="0" width="48" height="48">
          <rect width="48" height="48" fill="#fff" />
          <circle className="pz-consent-bite" cx="38" cy="10" r="9.5" />
          <circle className="pz-consent-bite" cx="44" cy="20" r="6" />
          <circle className="pz-consent-bite" cx="29" cy="4" r="5" />
        </mask>
      </defs>
      <g mask="url(#pz-consent-bite)">
        <circle className="pz-consent-dough" cx="24" cy="24" r="20" />
        <circle className="pz-consent-edge" cx="24" cy="24" r="19" fill="none" strokeWidth="2" />
        <g className="pz-consent-chips">
          <circle cx="16" cy="18" r="3" />
          <circle cx="28" cy="31" r="3.2" />
          <circle cx="15" cy="31" r="2.4" />
          <circle cx="29" cy="19" r="2.2" />
          <circle cx="22" cy="25" r="1.8" />
          <circle cx="35" cy="27" r="1.9" />
        </g>
      </g>
      <g className="pz-consent-crumb is-1">
        <circle cx="37" cy="12" r="1.8" />
      </g>
      <g className="pz-consent-crumb is-2">
        <circle cx="41" cy="18" r="1.3" />
      </g>
    </svg>
  );
}

/** The cookie banner. In the EEA, the UK and Switzerland, Google tags run without cookies until
    the visitor accepts; the answer is kept 180 days in the tdw_consent cookie, on
    NEXT_PUBLIC_CONSENT_COOKIE_DOMAIN when this host is on it, so the app reads the same answer.
    The footer's "Cookie settings" link (COOKIE_SETTINGS_HREF, role="button") opens it again,
    anywhere, and moves focus to its first button. While it shows, the page keeps a focused
    element clear of it (scroll-padding-bottom, WCAG 2.4.11).
    The answer is saved on the click; only the banner's exit takes its time. Accept takes a bite
    out of the cookie, then the card folds into a small "Cookies accepted" toast (said by its
    status line) that fades; Reject settles the card away. Timers step it, so it also ends under
    reduced motion, where the card keeps its size and only fades. */
export function ConsentBanner({ copy, privacyHref }: { copy: Dict['consent']; privacyHref: string }) {
  const [open, setOpen] = useState(false);
  // counts the openings from "Cookie settings", which move focus into it
  const [requested, setRequested] = useState(0);
  const [phase, setPhase] = useState<Phase>('open');
  const banner = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const toast = useRef<HTMLSpanElement>(null);
  const timers = useRef<number[]>([]);
  // the "Cookie settings" link that opened it, which gets the focus back on an answer
  const opener = useRef<HTMLElement | null>(null);

  useEffect(() => {
    let live = true;
    if (!savedConsent()) {
      visitorCountry().then((country) => {
        if (live && CONSENT_REGION.includes(country) && !savedConsent()) setOpen(true);
      });
    }
    const settingsLink = (e: Event) => (e.target as Element | null)?.closest?.<HTMLElement>(`a[href="${COOKIE_SETTINGS_HREF}"]`);
    const request = (e: Event) => {
      e.preventDefault();
      opener.current = settingsLink(e) ?? null;
      setOpen(true);
      // reopened while it was leaving: it comes back whole
      setPhase('open');
      setRequested((n) => n + 1);
    };
    const onClick = (e: MouseEvent) => {
      if (settingsLink(e)) request(e);
    };
    // a link with role="button" also answers Space, as a button does
    const onKey = (e: KeyboardEvent) => {
      if (e.key === ' ' && settingsLink(e)) request(e);
    };
    document.addEventListener('click', onClick);
    document.addEventListener('keydown', onKey);
    const pending = timers.current;
    return () => {
      live = false;
      document.removeEventListener('click', onClick);
      document.removeEventListener('keydown', onKey);
      pending.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  useEffect(() => {
    if (requested) banner.current?.querySelector('button')?.focus();
  }, [requested]);

  // Open again: no step left to run, and the card back to its own size
  useLayoutEffect(() => {
    if (phase !== 'open') return;
    timers.current.forEach((id) => window.clearTimeout(id));
    timers.current.length = 0;
    banner.current?.style.removeProperty('width');
    banner.current?.style.removeProperty('height');
    content.current?.style.removeProperty('width');
  }, [phase]);

  // The fold: from the size the card had (set as the step started) to the toast's
  useLayoutEffect(() => {
    const element = banner.current;
    if (phase !== 'toast' || !element || !toast.current || !element.style.height) return;
    element.style.width = `${toast.current.offsetWidth + TOAST_PAD}px`;
    element.style.height = `${TOAST_HEIGHT}px`;
  }, [phase]);

  useEffect(() => {
    const element = banner.current;
    if (!open || !element) return;
    const root = document.documentElement;
    const pad = () => {
      root.style.scrollPaddingBottom = `${window.innerHeight - element.getBoundingClientRect().top}px`;
    };
    pad();
    const observer = new ResizeObserver(pad);
    observer.observe(element);
    window.addEventListener('resize', pad);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', pad);
      root.style.scrollPaddingBottom = '';
    };
  }, [open]);

  const later = (ms: number, step: () => void) => {
    timers.current.push(window.setTimeout(step, ms));
  };
  const close = () => {
    setOpen(false);
    setPhase('open');
  };
  // The card keeps its size and its copy its lines while it folds: both are set in pixels
  // here, before the fold's transition starts. Under reduced motion it doesn't fold.
  const fold = () => {
    const element = banner.current;
    if (element && content.current && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      content.current.style.width = `${content.current.offsetWidth}px`;
      element.style.width = `${element.offsetWidth}px`;
      element.style.height = `${element.offsetHeight}px`;
      void element.offsetWidth;
    }
    setPhase('toast');
  };

  const answer = (value: Consent) => {
    const domain = CONSENT_COOKIE_DOMAIN.replace(/^\./, '');
    const onDomain = domain && (location.hostname === domain || location.hostname.endsWith(`.${domain}`));
    document.cookie = [
      `${CONSENT_COOKIE}=${value}`,
      'Path=/',
      `Max-Age=${180 * 86400}`,
      'SameSite=Lax',
      ...(onDomain ? [`Domain=${CONSENT_COOKIE_DOMAIN}`] : []),
      ...(location.protocol === 'https:' ? ['Secure'] : []),
    ].join('; ');
    updateGoogleConsent(value);
    // The buttons go inert; the link that opened the banner takes the focus back
    if (opener.current?.isConnected && banner.current?.contains(document.activeElement)) opener.current.focus({ preventScroll: true });
    if (value === 'denied') {
      // A refusal also drops the Meta ids the pixel may have set on the root domain
      for (const name of ['_fbc', '_fbp']) {
        document.cookie = [`${name}=`, 'Path=/', 'Max-Age=0', ...(onDomain ? [`Domain=${CONSENT_COOKIE_DOMAIN}`] : [])].join('; ');
      }
      setPhase('declined');
      later(DECLINED_AT, close);
      return;
    }
    setPhase('bitten');
    later(FOLD_AT, fold);
    later(FADE_AT, () => setPhase('gone'));
    later(CLOSED_AT, close);
  };

  if (!open) return null;
  const accepted = phase === 'bitten' || phase === 'toast' || phase === 'gone';
  return (
    <section
      ref={banner}
      className={cx('pz-consent', accepted && 'is-bitten', (phase === 'toast' || phase === 'gone') && 'is-toast', phase === 'gone' && 'is-gone', phase === 'declined' && 'is-declined')}
      aria-label={copy.settings}
    >
      <div ref={content} className="pz-consent-main" inert={phase !== 'open'}>
        <div className="pz-consent-copy">
          <CookieMark />
          <p>
            {copy.text} <a href={privacyHref}>{copy.privacy}</a>
          </p>
        </div>
        {/* the same look for both: rejecting is as easy as accepting */}
        <div className="pz-consent-actions">
          <button type="button" className="pz-btn pz-btn-secondary" onClick={() => answer('granted')}>
            {copy.accept}
          </button>
          <button type="button" className="pz-btn pz-btn-secondary" onClick={() => answer('denied')}>
            {copy.reject}
          </button>
        </div>
      </div>
      <p className="pz-consent-toast" role="status">
        {accepted ? (
          <span ref={toast}>
            {copy.accepted}
            <Icon name="check" size={14} />
          </span>
        ) : null}
      </p>
    </section>
  );
}
