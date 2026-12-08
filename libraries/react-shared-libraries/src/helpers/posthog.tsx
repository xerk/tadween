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

export const PHProvider: FC<{
  children: ReactNode;
  phkey?: string;
  host?: string;
}> = ({ children, phkey, host }) => {
  useEffect(() => {
    if (!phkey || !host) {
      return;
    }
    posthog.init(phkey, {
      api_host: host,
      person_profiles: 'identified_only',
      // the app is a single page app, a pageview per route change
      capture_pageview: 'history_change',
      // pages show users' posts and files: no recordings and no clicked
      // element texts, whatever the project's settings say
      disable_session_recording: true,
      autocapture: false,
    });
  }, []);
  if (!phkey || !host) {
    return <>{children}</>;
  }
  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
};
