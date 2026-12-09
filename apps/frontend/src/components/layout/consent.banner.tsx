'use client';

import { FC, useCallback, useEffect, useRef, useState } from 'react';
import { EventEmitter } from 'events';
import { getCookie } from 'react-use-cookie';
import { useVariables } from '@gitroom/react/helpers/variable.context';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { Button, TadweenScope } from '@gitroom/frontend/components/tadween/ui';
import { CONSENT_COOKIE } from '@gitroom/helpers/utils/tracking.consent';

const consentEmitter = new EventEmitter();

// "Cookie settings" in the account menu
export const openCookieSettings = () => consentEmitter.emit('open');

type Consent = 'granted' | 'denied';

// Google Consent Mode: the tags of the container (gtm.component.tsx) follow
// the answer; there is no gtag without a GTM id
const updateGoogleConsent = (value: Consent) =>
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.(
    'consent',
    'update',
    {
      ad_storage: value,
      ad_user_data: value,
      ad_personalization: value,
      analytics_storage: value,
    }
  );

// The cookie banner. In the EEA, the UK and Switzerland, ads measurement
// (Google tags, the Meta pixel and Conversions API) and analytics (PostHog)
// wait for an answer, kept for 180 days in tdw_consent on the root domain so
// the landing site shares it. Elsewhere it only opens from "Cookie settings".
export const ConsentBanner: FC = () => {
  const t = useT();
  const { consentRegion, cookieDomain, privacyUrl, trackingAllowed } =
    useVariables();
  const [open, setOpen] = useState(false);
  // counts the openings from "Cookie settings", which move focus into it
  const [requested, setRequested] = useState(0);
  const banner = useRef<HTMLElement>(null);

  useEffect(() => {
    const show = () => setOpen(true);
    const request = () => {
      show();
      setRequested((n) => n + 1);
    };
    // in the region, until the visitor answers
    if (
      consentRegion &&
      !['granted', 'denied'].includes(getCookie(CONSENT_COOKIE))
    ) {
      show();
    }
    consentEmitter.on('open', request);
    return () => {
      consentEmitter.off('open', request);
    };
  }, [consentRegion]);

  useEffect(() => {
    if (requested) {
      banner.current?.querySelector('button')?.focus();
    }
  }, [requested]);

  // while it shows, the page keeps a focused element clear of it (WCAG 2.4.11)
  useEffect(() => {
    const element = banner.current;
    if (!open || !element) {
      return;
    }
    const root = document.documentElement;
    const pad = () => {
      root.style.scrollPaddingBottom = `${
        window.innerHeight - element.getBoundingClientRect().top
      }px`;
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

  const answer = useCallback(
    (value: Consent) => {
      // on the root domain only when the app is served on it (not localhost)
      const domain = (cookieDomain || '').replace(/^\./, '');
      const onDomain =
        !!domain &&
        (location.hostname === domain ||
          location.hostname.endsWith(`.${domain}`));
      const cookie = (name: string, content: string, maxAge: number) => {
        document.cookie = [
          `${name}=${content}`,
          'Path=/',
          `Max-Age=${maxAge}`,
          'SameSite=Lax',
          ...(onDomain ? [`Domain=${cookieDomain}`] : []),
          ...(location.protocol === 'https:' ? ['Secure'] : []),
        ].join('; ');
      };
      cookie(CONSENT_COOKIE, value, 180 * 24 * 60 * 60);
      // a refusal also drops the Meta ids the server and the pixel set on the
      // root domain (the track id is httpOnly, out of reach here)
      if (value === 'denied') {
        cookie('_fbc', '', 0);
        cookie('_fbp', '', 0);
      }
      updateGoogleConsent(value);
      setOpen(false);
      // the Meta pixel and PostHog start with the page, and stop with it
      // when they were running before the refusal
      if (value === 'granted' || trackingAllowed) {
        window.location.reload();
      }
    },
    [cookieDomain, trackingAllowed]
  );

  if (!open) {
    return null;
  }

  return (
    <TadweenScope>
      <section
        ref={banner}
        className="tdw-cookie-banner"
        aria-label={t('tdw_cookie_settings', 'Cookie settings')}
      >
        <p className="tdw-cookie-banner-text">
          {t(
            'tdw_consent_text',
            'We use cookies to measure our ads and see how Tadween is used. You can accept or reject them.'
          )}{' '}
          <a
            href={privacyUrl || 'https://tadween.app/privacy'}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t('tdw_consent_privacy', 'Privacy policy')}
          </a>
        </p>
        {/* the same look for both: rejecting is as easy as accepting */}
        <div className="tdw-cookie-banner-actions">
          <Button variant="secondary" onClick={() => answer('granted')}>
            {t('tdw_consent_accept', 'Accept')}
          </Button>
          <Button variant="secondary" onClick={() => answer('denied')}>
            {t('tdw_consent_reject', 'Reject')}
          </Button>
        </div>
      </section>
    </TadweenScope>
  );
};
