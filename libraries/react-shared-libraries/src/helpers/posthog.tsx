'use client';

import posthog from 'posthog-js';
import { PostHogProvider } from 'posthog-js/react';
import { FC, ReactNode, useEffect } from 'react';

// The same id the backend sends its events with (sign-up, scheduled posts,
// trial and payment), so they join the browser's pageviews. An admin who
// impersonates a customer keeps their own identity.
export const setPostHogUser = (
  user?: {
    id: string;
    orgId: string;
    email?: string | null;
    name?: string | null;
    role?: string;
    impersonate?: boolean;
  } | null
) => {
  try {
    if (!posthog.__loaded || !user?.id || user.impersonate) {
      return;
    }
    // the id is the stable distinct id; email and name are person properties
    posthog.identify(user.id, {
      ...(user.email ? { email: user.email } : {}),
      ...(user.name ? { name: user.name } : {}),
      ...(user.role ? { role: user.role } : {}),
    });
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

// for the error boundaries (error.tsx, global-error.tsx), which catch errors
// before the automatic exception capture can see them
export const captureExceptionPostHog = (error: unknown) => {
  try {
    if (posthog.__loaded) {
      posthog.captureException(error);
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
      // uncaught errors and unhandled promise rejections
      capture_exceptions: true,
    });
  }, []);
  if (!phkey || !host) {
    return <>{children}</>;
  }
  return <PostHogProvider client={posthog}>{children}</PostHogProvider>;
};
