// Ads measurement and analytics (Google tags, the Meta pixel and Conversions
// API, PostHog) wait for the visitor's choice in the EEA, the UK and
// Switzerland. The choice is the tdw_consent cookie (granted or denied) on the
// root domain, so the landing site and the app share it. The landing site is
// standalone and keeps its own copy of the list in apps/landing/src/lib/config.ts.
export const CONSENT_COOKIE = 'tdw_consent';

export const CONSENT_REGION = [
  // EU
  'AT',
  'BE',
  'BG',
  'HR',
  'CY',
  'CZ',
  'DK',
  'EE',
  'FI',
  'FR',
  'DE',
  'GR',
  'HU',
  'IE',
  'IT',
  'LV',
  'LT',
  'LU',
  'MT',
  'NL',
  'PL',
  'PT',
  'RO',
  'SK',
  'SI',
  'ES',
  'SE',
  // rest of the EEA, the UK and Switzerland
  'IS',
  'LI',
  'NO',
  'GB',
  'CH',
];

// The visitor's country as the edge in front of the app reports it, in the
// order proxy.ts reads it: Cloudflare, Vercel, then a reverse proxy
export const countryFromHeaders = (
  header: (name: string) => string | string[] | null | undefined
) => {
  for (const name of [
    'cf-ipcountry',
    'x-vercel-ip-country',
    'x-country-code',
  ]) {
    const value = header(name);
    if (typeof value === 'string' && value) {
      return value.trim().toUpperCase();
    }
  }
  return '';
};

export const isConsentRegion = (country?: string | null) =>
  CONSENT_REGION.includes((country || '').trim().toUpperCase());

// Allowed when the visitor accepted, or never chose and is outside the consent
// region. A refusal wins in any country.
export const trackingAllowed = (
  consent: string | null | undefined,
  consentRegion: boolean
) => consent === 'granted' || (consent !== 'denied' && !consentRegion);
