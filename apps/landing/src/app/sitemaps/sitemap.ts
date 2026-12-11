import type { MetadataRoute } from 'next';
import type { Lang } from '@/content/types';
import { SITE_URL } from '@/lib/config';
import { LANGS, type SitemapKind, localePath, sitemapIds, sitemapPages } from '@/lib/routes';

// One sitemap per kind of page and language, at /sitemaps/sitemap/<lang>-<kind>.xml (sitemapIds
// in lib/routes.ts); app/sitemap.xml/route.ts lists them in the index at /sitemap.xml (an
// app/sitemap.ts would claim that URL). Most pages exist in English and Arabic; every entry
// lists the page's languages (and x-default) as alternates, wherever the other language's
// sitemap lists the twin.
export function generateSitemaps() {
  return sitemapIds().map((id) => ({ id }));
}

export default async function sitemap({ id }: { id: Promise<string> }): Promise<MetadataRoute.Sitemap> {
  const [lang, kind] = (await id).split('-') as [Lang, SitemapKind];
  return sitemapPages(lang, kind).map(({ path, priority, langs = LANGS, updated }) => {
    // the same form as the canonical link
    const urls = langs.map((l) => (l === 'en' && !path ? SITE_URL : `${SITE_URL}${localePath(l, path)}`));
    const languages = { ...Object.fromEntries(langs.map((l, i) => [l, urls[i]])), 'x-default': urls[langs.indexOf('en')] ?? urls[0] };
    return { url: urls[langs.indexOf(lang)], ...(updated ? { lastModified: updated } : {}), changeFrequency: 'monthly' as const, priority, alternates: { languages } };
  });
}
