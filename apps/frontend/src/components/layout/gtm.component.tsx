'use client';

import Script from 'next/script';
import { FC, useEffect } from 'react';
import { useUser } from '@gitroom/frontend/components/layout/user.context';
import { useVariables } from '@gitroom/react/helpers/variable.context';
import {
  CONSENT_COOKIE,
  CONSENT_REGION,
} from '@gitroom/helpers/utils/tracking.consent';

export const TrialTracker: FC = () => {
  const user = useUser();
  const { googleAdsId, googleAdsTrialTracking } = useVariables();
  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      !user?.id ||
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      !window.gtag ||
      !googleAdsId ||
      !googleAdsTrialTracking
    )
      return;
    const params = new URLSearchParams(window.location.search);
    if (params.get('trialStart') !== 'true') return;
    const key = `gtm_start_trial_${user?.id}`;
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, '1');
    // eslint-disable-next-line @typescript-eslint/ban-ts-comment
    // @ts-expect-error
    gtag('event', 'conversion', {
      send_to: `${googleAdsId}/${googleAdsTrialTracking}`,
      transaction_id: user.id,
    });
  }, [user]);
  return null;
};

// One script, so Google Consent Mode's defaults are in the dataLayer before
// /g.js (the container) loads: denied in the consent region (Google tags then
// run without cookies) and granted elsewhere, then the visitor's own answer
// (tdw_consent, from the cookie banner) wherever they gave it. gtag stays
// global: TrialTracker and the cookie banner call it.
export const GoogleTagManagerComponent: FC<{ gtmId?: string }> = ({
  gtmId,
}) => {
  if (!gtmId) {
    return null;
  }
  return (
    <Script id="google-ads-gtag" strategy="afterInteractive">
      {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('consent', 'default', {ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied', wait_for_update: 500, region: ${JSON.stringify(
      CONSENT_REGION
    )}});
    gtag('consent', 'default', {ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted'});
    (function () {
      var consent = document.cookie.match(/(?:^|;\\s*)${CONSENT_COOKIE}=(granted|denied)(?:;|$)/);
      if (consent) {
        gtag('consent', 'update', {ad_storage: consent[1], ad_user_data: consent[1], ad_personalization: consent[1], analytics_storage: consent[1]});
      }
    })();
    gtag('js', new Date());
    gtag('config', '${gtmId}');
    (function () {
      var container = document.createElement('script');
      container.async = true;
      container.src = '/g.js';
      document.head.appendChild(container);
    })();
  `}
    </Script>
  );
};
