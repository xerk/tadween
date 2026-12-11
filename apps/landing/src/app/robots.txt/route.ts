import { SITE_URL } from '@/lib/config';

// /robots.txt: every crawler may read the whole site. Content-Signal (contentsignals.org) and
// Content-Usage (IETF aipref) say search, AI answers and AI training may use it, the same as the
// Allow line already lets every AI crawler in. A route rather than app/robots.ts, which can't
// write those two lines.
export const dynamic = 'force-static';

export function GET() {
  const body = [
    'User-Agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
    'Content-Usage: search=y, ai-use=y, train-ai=y',
    'Allow: /',
    '',
    `Host: ${SITE_URL}`,
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
