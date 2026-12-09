import { TrackEnum } from '@gitroom/nestjs-libraries/user/track.enum';
import { Provider, User } from '@prisma/client';
import { Injectable } from '@nestjs/common';
import { createHash } from 'crypto';
import { META_GRAPH_API_VERSION } from '@gitroom/nestjs-libraries/integrations/social/facebook.provider';

// The Conversions API is called directly instead of through
// facebook-nodejs-business-sdk: the SDK registers a process wide
// uncaughtException handler on first use that re-throws every error of the
// app (killing the process before Sentry reports it), and its requests have
// no timeout.
@Injectable()
export class TrackService {
  private hashValue(value: string) {
    return createHash('sha256')
      .update(value.trim().toLowerCase())
      .digest('hex');
  }

  // A _fbc cookie is sent as is, a bare fbclid has to be wrapped as
  // fb.<subdomainIndex>.<creationTime ms>.<fbclid> (index 1 when built on a server)
  private toFbc(fbc: string) {
    return fbc.startsWith('fb.') ? fbc : `fb.1.${Date.now()}.${fbc}`;
  }

  // Never throws and never rejects: a pixel failure (bad token, Meta outage,
  // timeout) must not break the request or the webhook that fired it, so
  // callers fire it in the background.
  async track(
    uniqueId: string,
    ip: string,
    agent: string,
    tt: TrackEnum,
    additional: Record<string, any>,
    fbc?: string,
    user?: User,
    fbp?: string
  ) {
    const accessToken = process.env.FACEBOOK_PIXEL_ACCESS_TOKEN;
    const pixelId = process.env.NEXT_PUBLIC_FACEBOOK_PIXEL;
    const userAgent = agent || user?.agent;
    // website events are rejected without a user agent; a /t call without an
    // event the app knows has nothing to send. The server sets _fbp for every
    // browser where ads measurement is allowed (applyTrackCookies), so an
    // event without fbp comes from one where it isn't (tdw_consent), such as
    // the Stripe webhook's for a checkout that didn't carry it.
    if (
      !accessToken ||
      !pixelId ||
      !userAgent ||
      !fbp ||
      typeof TrackEnum[tt] !== 'string'
    ) {
      return;
    }

    try {
      const clientIp = ip || user?.ip;
      const response = await fetch(
        `https://graph.facebook.com/${META_GRAPH_API_VERSION}/${pixelId}/events`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            access_token: accessToken,
            data: [
              {
                event_name: TrackEnum[tt],
                event_time: Math.floor(Date.now() / 1000),
                event_id: uniqueId || user?.id,
                event_source_url: process.env.FRONTEND_URL,
                action_source: 'website',
                user_data: {
                  client_user_agent: userAgent,
                  ...(clientIp ? { client_ip_address: clientIp } : {}),
                  // Only for accounts made with an email and password: an
                  // email that came from a sign-in provider (Google, Apple,
                  // GitHub...) is that provider's user data, which the
                  // privacy policy says is never used for advertising.
                  ...(user?.providerName === Provider.LOCAL &&
                  user.email?.includes('@')
                    ? { em: [this.hashValue(user.email)] }
                    : {}),
                  ...(fbc ? { fbc: this.toFbc(fbc) } : {}),
                  ...(fbp ? { fbp } : {}),
                },
                ...(additional?.value
                  ? {
                      custom_data: {
                        value: additional.value,
                        currency: (additional.currency || 'USD').toUpperCase(),
                      },
                    }
                  : {}),
              },
            ],
          }),
          signal: AbortSignal.timeout(10000),
        }
      );

      if (!response.ok) {
        console.error(
          `Facebook pixel rejected ${TrackEnum[tt]}:`,
          await response.text()
        );
        return;
      }

      await response.body?.cancel();
    } catch (err) {
      console.error(`Facebook pixel failed to send ${TrackEnum[tt]}:`, err);
    }
  }

  // Product analytics event for PostHog, keyed by the user id the app passes
  // to posthog.identify(). Ids and plain values only, never content or email.
  // Like track(), it never throws and never rejects.
  async capture(
    distinctId: string,
    event: string,
    properties: Record<string, any> = {}
  ) {
    const apiKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
    const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;
    if (!apiKey || !host || !distinctId) {
      return;
    }

    try {
      const response = await fetch(`${host.replace(/\/+$/, '')}/i/v0/e/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          api_key: apiKey,
          event,
          distinct_id: distinctId,
          properties,
          timestamp: new Date().toISOString(),
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!response.ok) {
        console.error(`PostHog rejected ${event}:`, await response.text());
        return;
      }

      await response.body?.cancel();
    } catch (err) {
      console.error(`PostHog failed to send ${event}:`, err);
    }
  }
}
