import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/config';
import { ALL_PAGES, LANGS, localePath } from '@/lib/routes';

// Most pages exist in English and Arabic; every entry lists the page's languages (and
// x-default) as alternates.
export default function sitemap(): MetadataRoute.Sitemap {
  return ALL_PAGES.flatMap(({ path, priority, langs = LANGS, updated }) => {
    // the same form as the canonical link
    const urls = langs.map((lang) => (lang === 'en' && !path ? SITE_URL : `${SITE_URL}${localePath(lang, path)}`));
    const languages = { ...Object.fromEntries(langs.map((lang, i) => [lang, urls[i]])), 'x-default': urls[langs.indexOf('en')] ?? urls[0] };
    return urls.map((url) => ({ url, ...(updated ? { lastModified: updated } : {}), changeFrequency: 'monthly' as const, priority, alternates: { languages } }));
  });
}
