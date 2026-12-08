'use client';

import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';
import { captureExceptionPostHog } from '@gitroom/react/helpers/posthog';
import { PostPageError } from '@gitroom/frontend/components/tadween/post-page/post.page.states';

export default function PostPreviewError({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
}) {
  useEffect(() => {
    Sentry.captureException(error);
    captureExceptionPostHog(error);
  }, [error]);
  return <PostPageError onRetry={retry} />;
}
