'use client';

import { useEffect, useState } from 'react';
import type { Dict } from '@/content/types';
import { CONSENT_COOKIE, CONSENT_COOKIE_DOMAIN, CONSENT_REGION, COOKIE_SETTINGS_HREF } from '@/lib/config';

type Consent = 'granted' | 'denied';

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

/** The cookie banner. In the EEA, the UK and Switzerland, Google tags run without cookies until
    the visitor accepts; the answer is kept 180 days in the tdw_consent cookie, on
    NEXT_PUBLIC_CONSENT_COOKIE_DOMAIN when this host is on it, so the app reads the same answer.
    The footer's "Cookie settings" link (COOKIE_SETTINGS_HREF) opens it again, anywhere. */
export function ConsentBanner({ copy, privacyHref }: { copy: Dict['consent']; privacyHref: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let live = true;
    if (!savedConsent()) {
      visitorCountry().then((country) => {
        if (live && CONSENT_REGION.includes(country) && !savedConsent()) setOpen(true);
      });
    }
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.(`a[href="${COOKIE_SETTINGS_HREF}"]`);
      if (!a) return;
      e.preventDefault();
      setOpen(true);
    };
    document.addEventListener('click', onClick);
    return () => {
      live = false;
      document.removeEventListener('click', onClick);
    };
  }, []);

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
    setOpen(false);
  };

  if (!open) return null;
  return (
    <section className="pz-consent" aria-label={copy.settings}>
      <p>
        {copy.text} <a href={privacyHref}>{copy.privacy}</a>
      </p>
      {/* the same look for both: rejecting is as easy as accepting */}
      <div className="pz-consent-actions">
        <button type="button" className="pz-btn pz-btn-secondary" onClick={() => answer('granted')}>
          {copy.accept}
        </button>
        <button type="button" className="pz-btn pz-btn-secondary" onClick={() => answer('denied')}>
          {copy.reject}
        </button>
      </div>
    </section>
  );
}
