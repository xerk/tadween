import { readdirSync } from 'node:fs';
import path from 'node:path';
import { aiClientsAr } from '@/content/aiClients.ar';
import { aiClientsEn } from '@/content/aiClients.en';
import { AI_CLIENTS, MORE_AI_CLIENTS } from './aiClients';
import { retiredRedirects } from './redirects';

// Build-time checks for the top-level [client] routes. Server only: it reads the app and
// public folders, so keep it out of anything a client component imports.

/** First path segments the folder scan below can't see: generated files and paths Next or a
    proxy may answer. */
const RESERVED_SEGMENTS = ['sitemap.xml', 'robots.txt', 'ar', 'en', 'api', '_next'];

/** First path segments the redirects in lib/redirects.ts answer (a redirect would hide a page). */
const redirectSegments = () => retiredRedirects().map((r) => r.source.split('/')[1]);

/** Every top-level name the app and public/ serve, in both languages. */
const takenSegments = () => {
  const top = (dir: string) => readdirSync(path.join(process.cwd(), dir)).map((name) => name.replace(/\.(tsx?|jsx?)$/, ''));
  return [...top('src/app/(en)'), ...top('src/app/(ar)/ar'), ...top('src/app'), ...top('public')].filter((name) => !name.startsWith('[') && !name.startsWith('('));
};

/** The static params of the [client] routes: the clients with a page. Fails the build when a
    client slug would take over another route, when two clients share a slug, when a client
    with a page has no copy in a language (or one without a page has some), or when a
    language's copy doesn't have one line per step for every method in lib/aiClients.ts. */
export function clientStaticParams() {
  const taken = new Set([...RESERVED_SEGMENTS, ...takenSegments()]);
  const redirected = new Set(redirectSegments());
  const dicts = [['en', aiClientsEn], ['ar', aiClientsAr]] as const;
  const seen = new Set<string>();
  for (const { slug } of [...AI_CLIENTS, ...MORE_AI_CLIENTS]) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) throw new Error(`AI client slug "${slug}" must be lowercase words joined by hyphens.`);
    if (taken.has(slug)) throw new Error(`AI client slug "${slug}" collides with an existing route at /${slug}.`);
    if (seen.has(slug)) throw new Error(`AI client slug "${slug}" is listed twice.`);
    seen.add(slug);
  }
  // A client without a page has a redirect and no copy; its copy arrives with its page.
  for (const { slug } of MORE_AI_CLIENTS) {
    for (const [lang, dict] of dicts) {
      if (dict.items[slug] || dict.status[slug]) throw new Error(`${slug} has ${lang} copy but no page; move it to AI_CLIENTS.`);
    }
  }
  for (const { slug, tier, methods } of AI_CLIENTS) {
    if (redirected.has(slug)) throw new Error(`AI client slug "${slug}" collides with a redirect at /${slug}.`);
    for (const [lang, dict] of dicts) {
      // A documented client has the full page's copy, the others a status page's.
      const [copy, other] = tier === 'documented' ? [dict.items[slug], dict.status[slug]] : [dict.status[slug], dict.items[slug]];
      if (!copy || other) throw new Error(`${slug} is "${tier}", so its ${lang} copy belongs in ${tier === 'documented' ? 'items' : 'status'} only.`);
      for (const m of methods) {
        if (copy.methods[m.auth]?.steps.length !== m.steps.length) throw new Error(`The ${lang} copy for ${slug} (${m.auth}) needs ${m.steps.length} steps.`);
      }
    }
  }
  return AI_CLIENTS.map((c) => ({ client: c.slug }));
}
