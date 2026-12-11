import { SITE_URL } from '@/lib/config';
import { sitemapIds } from '@/lib/routes';

// /sitemap.xml: the index of the sitemaps app/sitemaps/sitemap.ts builds, one per kind of page
// and language, so Search Console reports how each is indexed. robots.txt points here.
export const dynamic = 'force-static';

export function GET() {
  const body = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapIds().map((id) => `<sitemap><loc>${SITE_URL}/sitemaps/sitemap/${id}.xml</loc></sitemap>`),
    '</sitemapindex>',
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
