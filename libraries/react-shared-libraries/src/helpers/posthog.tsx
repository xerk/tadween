'use client';

import posthog from 'posthog-js';
import { PostHogProvider } from 'posthog-js/react';
import { FC, ReactNode, useEffect } from 'react';

// The same id the backend sends its events with (sign-up, scheduled posts,
// trial and payment), so they join the browser's pageviews. An admin who
// impersonates a customer keeps their own identity.
export const setPostHogUser = (
  user?: { id: string; orgId: string; impersonate?: boolean } | null
) => {
  try {
    if (!posthog.__loaded || !user?.id || user.impersonate) {
      return;
    }
    posthog.identify(user.id);
    posthog.register({ organization_id: user.orgId });
  } catch (err) {
    /* never let analytics break the app */
  }
};

export const capturePostHog = (
  event: string,
  properties?: Record<string, any>
) => {
  try {
    if (posthog.__loaded) {
      posthog.capture(event, properties);
    }
  } catch (err) {
    /* never let analytics break the app */
  }
};

// on logout, so the next person on this browser starts anonymous
export const resetPostHog = () => {
  try {
    if (posthog.__loaded) {
      posthog.reset();
    }
  } catch (err) {
    /* never let analytics break the app */
  }
};

// The PostHog Cloud region of an ingestion host (https://us.i.posthog.com),
// none for a self-hosted instance
const posthogRegion = (host: string) =>
  /^https:\/\/(us|eu)\.i\.posthog\.com\/?$/.exec(host)?.[1];

export const PHProvider: FC<{
  children: ReactNode;
  phkey?: string;
  host?: string;
  proxy?: boolean;
}> = ({ children, phkey, host, proxy }) => {
  useEffect(() => {
    if (!phkey || !host) {
      return;
    }
    const region = posthogRegion(host);
    posthog.init(phkey, {
      // with the proxy on, the browser sends to /ingest/<region> on the app's
      // own domain (var/docker/nginx.conf), so ad blockers don't drop it; the
      // backend keeps sending to the host directly
      api_host: proxy && region ? `/ingest/${region}` : host,
      ...(region ? { ui_host: `https://${region}.posthog.com` } : {}),
      person_profiles: 'identified_only',
      // the app is a single page app, a pageview per route change
      capture_pageview: 'history_change',
      // pages show users' posts and files: recordings mask every text and
      // input and block media, like Sentry's replay, so they show where
      // people click and get stuck, never what they wrote. Console logs and
      // network requests are not recorded, and no clicked element texts
      // (autocapture and dead clicks stay off whatever the project says)
      session_recording: {
        maskAllInputs: true,
        maskTextSelector: '*',
        blockSelector:
          'img, picture, video, audio, canvas, iframe, object, embed, svg image',
        recordHeaders: false,
        recordBody: false,
      },
      enable_recording_console_log: false,
      autocapture: false,
      capture_dead_clicks: false,
    });
  }, []);
  if (!phkey || !host) {
    return <>{children}</>;
  }
  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
};
