import { PostHog } from 'posthog-node';
import { LangChainCallbackHandler } from '@posthog/ai/langchain';
import { randomUUID } from 'crypto';

// PostHog AI Observability for the app's LLM calls. Same env vars the rest of
// the backend already uses for PostHog (see track.service.ts). Without them the
// LLM calls run exactly as before and nothing is captured.
const apiKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST;

if ((!apiKey || !host) && process.env.NODE_ENV !== 'production') {
  console.warn(
    `${
      !apiKey ? 'NEXT_PUBLIC_POSTHOG_KEY' : 'NEXT_PUBLIC_POSTHOG_HOST'
    } variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${
      !apiKey ? 'NEXT_PUBLIC_POSTHOG_KEY' : 'NEXT_PUBLIC_POSTHOG_HOST'
    } is configured`
  );
}

// privacyMode false: prompts and completions are captured. Set it to true to
// keep $ai_input and $ai_output_choices out of PostHog.
export const posthogAi =
  apiKey && host ? new PostHog(apiKey, { host, privacyMode: false }) : undefined;

// Calls that have no conversation of their own share the process run as their
// session
export const aiSessionId = `tadween-${randomUUID()}`;

// Session/trace/user properties for a call made through the PostHog OpenAI
// wrapper. One trace id per turn: every call of the turn takes the same one.
// Empty when PostHog is not configured, so the plain OpenAI client never
// receives parameters it does not know.
export const aiCallParams = (turn: {
  traceId: string;
  sessionId?: string;
  distinctId?: string;
}) =>
  posthogAi
    ? {
        posthogTraceId: turn.traceId,
        ...(turn.distinctId ? { posthogDistinctId: turn.distinctId } : {}),
        posthogProperties: {
          $ai_session_id: turn.sessionId || aiSessionId,
        },
      }
    : {};

// LangChain / LangGraph callbacks for one run of a graph, to pass as
// `callbacks` in the invoke config. Empty when PostHog is not configured.
export const aiLangchainCallbacks = (turn: {
  sessionId?: string;
  distinctId?: string;
}) =>
  posthogAi
    ? [
        new LangChainCallbackHandler({
          client: posthogAi,
          ...(turn.distinctId ? { distinctId: turn.distinctId } : {}),
          properties: { $ai_session_id: turn.sessionId || aiSessionId },
        }),
      ]
    : [];
