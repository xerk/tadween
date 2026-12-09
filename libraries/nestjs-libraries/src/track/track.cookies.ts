import { Request, Response } from 'express';
import { randomInt } from 'crypto';
import { makeId } from '@gitroom/nestjs-libraries/services/make.is';
import { getCookieUrlFromDomain } from '@gitroom/helpers/subdomain/subdomain.management';
import { BillingSubscribeDto } from '@gitroom/nestjs-libraries/dtos/billing/billing.subscribe.dto';
import {
  CONSENT_COOKIE,
  countryFromHeaders,
  isConsentRegion,
  trackingAllowed,
} from '@gitroom/helpers/utils/tracking.consent';

const DAY = 1000 * 60 * 60 * 24;

// Whether this browser may get the Meta cookies and Conversions API events:
// the visitor accepted (tdw_consent), or never chose and is outside the
// consent region (the EEA, the UK and Switzerland). Cloudflare sends the
// country to the origin in cf-ipcountry.
export const adTrackingAllowed = (req: Request) =>
  trackingAllowed(
    req?.cookies?.[CONSENT_COOKIE],
    isConsentRegion(countryFromHeaders((name) => req?.headers?.[name]))
  );

export type AdTrackingIds = Partial<
  Pick<BillingSubscribeDto, 'fbc' | 'fbp' | 'adsDenied'>
>;

// What a sign-up's trial saves on the Stripe subscription for the webhook's
// Meta events: this browser's _fbc / _fbp when ads measurement is allowed,
// else the opt-out marker (adsDenied), so the webhook sends nothing
export const adTrackingIds = (req: Request): AdTrackingIds => {
  if (!adTrackingAllowed(req)) {
    return { adsDenied: '1' };
  }
  // the same limit as a checkout's: longer doesn't fit Stripe metadata
  const cookie = (name: string) => {
    const value = req?.cookies?.[name];
    return typeof value === 'string' && value && value.length <= 500
      ? value
      : undefined;
  };
  const fbc = cookie('_fbc');
  const fbp = cookie('_fbp');
  return { ...(fbc ? { fbc } : {}), ...(fbp ? { fbp } : {}) };
};

const cookieOptions = (expiresInDays: number, httpOnly: boolean) => ({
  domain: getCookieUrlFromDomain(process.env.FRONTEND_URL!),
  ...(!process.env.NOT_SECURED
    ? {
        secure: true,
        httpOnly,
        sameSite: 'none' as const,
      }
    : {}),
  expires: new Date(Date.now() + DAY * expiresInDays),
});

// Sets the visitor cookies on the root domain, so postiz.com and
// platform.postiz.com share them, and returns the ids for the Conversions API.
//
// _fbc / _fbp are written by the server in Meta's own format instead of
// waiting for the pixel: when an adblocker kills the pixel nothing else would
// create them, and the server events would lose the ad click and the browser
// id. They are not httpOnly because the pixel (when it loads) reuses them and
// the billing page reads them for the Stripe metadata.
export const applyTrackCookies = (
  req: Request,
  res: Response,
  fbclid?: string
) => {
  const uniqueId = req?.cookies?.track || makeId(10);
  if (!req?.cookies?.track) {
    res.cookie('track', uniqueId, cookieOptions(365, true));
  }

  // a new ad click replaces the old one, the same click keeps its creation time
  const currentFbc = req?.cookies?._fbc;
  const isNewClick = !!fbclid && !currentFbc?.endsWith(`.${fbclid}`);
  const fbc = isNewClick
    ? `fb.1.${Date.now()}.${fbclid}`
    : // the fbclid cookie was set by older versions of this endpoint
      currentFbc || req?.cookies?.fbclid;
  if (isNewClick) {
    res.cookie('_fbc', fbc, cookieOptions(90, false));
  }

  const fbp = req?.cookies?._fbp || `fb.1.${Date.now()}.${randomInt(2 ** 31)}`;
  if (!req?.cookies?._fbp) {
    res.cookie('_fbp', fbp, cookieOptions(90, false));
  }

  return { uniqueId, fbc, fbp };
};
