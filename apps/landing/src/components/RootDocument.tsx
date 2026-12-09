import type { ReactNode } from 'react';
import Script from 'next/script';
import type { Dict } from '@/content/types';
import { CONSENT_COOKIE, CONSENT_REGION, GTM_ID } from '@/lib/config';
import { fontVars } from '@/lib/fonts';
import { PATHS, localePath } from '@/lib/routes';
import { themeScript } from '@/lib/theme';
import { ConsentBanner } from './ConsentBanner';
import { ReferralCapture } from './ReferralCapture';
import '@/app/tokens.css';
import '@/app/landing.css';

const CRISP_WEBSITE_ID = 'd2b8ee57-fdd8-4b31-88ae-bc6478b3e722';
/** Google Consent Mode v2, at the start of the GTM script so it is in the dataLayer before the
    container loads: denied in the consent region (Google tags then run without cookies) and
    granted elsewhere, then the visitor's answer (tdw_consent) wherever they gave it. gtag stays
    global for ConsentBanner. */
const consentScript =
  `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}` +
  `gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'denied',wait_for_update:500,region:${JSON.stringify(CONSENT_REGION)}});` +
  `gtag('consent','default',{ad_storage:'granted',ad_user_data:'granted',ad_personalization:'granted',analytics_storage:'granted'});` +
  `(function(){var c=document.cookie.match(/(?:^|;\\s*)${CONSENT_COOKIE}=(granted|denied)(?:;|$)/);if(c)gtag('consent','update',{ad_storage:c[1],ad_user_data:c[1],ad_personalization:c[1],analytics_storage:c[1]});})();`;
const gtmScript = (id: string) =>
  `${consentScript}(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`;
const crispScript = `window.$crisp=[];window.CRISP_WEBSITE_ID="${CRISP_WEBSITE_ID}";(function(){var d=document,s=d.createElement("script");s.src="https://client.crisp.chat/l.js";s.async=1;d.getElementsByTagName("head")[0].appendChild(s);})();`;

/** <html> for one language. English and Arabic are separate root layouts so `/ar` gets
    lang="ar" dir="rtl" in the server HTML. The inline script sets the theme before paint;
    ReferralCapture hands a ?ref= code on to the app's links. GTM (when GTM_ID is set) keeps
    the Google Ads click so a sign-up in the app can be credited to it; ConsentBanner asks
    visitors in the EEA, the UK and Switzerland first. */
export function RootDocument({ t, children }: { t: Dict; children: ReactNode }) {
  return (
    <html lang={t.lang} dir={t.dir} className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <ReferralCapture />
        <ConsentBanner copy={t.consent} privacyHref={localePath(t.lang, PATHS.privacy)} />
        <Script id="crisp-chat" strategy="afterInteractive">
          {crispScript}
        </Script>
        {GTM_ID ? (
          <Script id="gtm" strategy="afterInteractive">
            {gtmScript(GTM_ID)}
          </Script>
        ) : null}
      </body>
    </html>
  );
}
