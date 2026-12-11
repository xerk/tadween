import { ar } from '@/content/ar';
import { en } from '@/content/en';
import type { Dict, Lang } from '@/content/types';
import { loadActiveProviders, otherNetworks } from '@/lib/channels';
import { FEATURE_SLUGS, PATHS, localePath, siteUrl } from '@/lib/routes';

// The home page as Markdown, for AI agents that ask for text/markdown (proxy.ts sends them here
// from / and /ar): the page's own copy without its markup and navigation. Its FAQ names the
// networks customers can connect now, like the page, so it re-renders as often as the page.
export const dynamicParams = false;
export const revalidate = 300;
export const generateStaticParams = () => [{ lang: 'en' }, { lang: 'ar' }];

const DICTS: Record<Lang, Dict> = { en, ar };

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const t = DICTS[(await params).lang as Lang];
  const networks = otherNetworks(t, await loadActiveProviders());
  const url = (path: string) => siteUrl(localePath(t.lang, path));
  const body = [
    `# ${t.hero.title}`,
    '',
    t.hero.sub,
    '',
    t.hero.fine,
    '',
    `## ${t.featuresIndex.title}`,
    '',
    t.featuresIndex.sub,
    '',
    ...FEATURE_SLUGS.flatMap((slug) => {
      const f = t.features[slug];
      return [`### ${f.title}`, '', f.body, '', ...f.points.map((p) => `- ${p}`), ''];
    }),
    `### ${t.featuresIndex.agentNav.label}`,
    '',
    `${t.featuresIndex.agentNav.blurb}: ${url(PATHS.agent)}`,
    '',
    `## ${t.steps.title}`,
    '',
    ...t.steps.items.map((s, i) => `${i + 1}. ${s.title}: ${s.body}`),
    '',
    `## ${t.pricing.sectionTitle}`,
    '',
    `${t.pricing.sectionSub} ${url(PATHS.pricing)}`,
    '',
    `## ${t.homeFaq.title}`,
    '',
    ...t.homeFaq.items.flatMap((f) => [`### ${f.title}`, '', f.content.replace('{networks}', networks), '']),
  ].join('\n');
  // The page is the canonical copy; this is the same content for agents.
  return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8', Vary: 'Accept', Link: `<${url(PATHS.home)}>; rel="canonical"` } });
}
