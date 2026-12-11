import { NextResponse, type NextRequest } from 'next/server';
import { SITE_URL } from '@/lib/config';

// The home page in Markdown for AI agents: a request for / or /ar that accepts text/markdown gets
// the Markdown copy (app/md/[lang]/route.ts); any other request gets the page, which names that
// copy in a Link header. The Markdown answer says Vary: Accept; Next sets the page's own Vary.
const MARKDOWN: Record<string, string> = { '/': '/md/en', '/ar': '/md/ar' };

export function proxy(request: NextRequest) {
  const md = MARKDOWN[request.nextUrl.pathname];
  if (!md) return NextResponse.next();
  if ((request.headers.get('accept') ?? '').includes('text/markdown')) {
    const url = request.nextUrl.clone();
    url.pathname = md;
    return NextResponse.rewrite(url);
  }
  const response = NextResponse.next();
  response.headers.set('Link', `<${SITE_URL}${md}>; rel="alternate"; type="text/markdown"`);
  return response;
}

export const config = { matcher: ['/', '/ar'] };
