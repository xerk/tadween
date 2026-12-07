import { GuidePage } from '@/components/pages';
import { ar } from '@/content/ar';
import { guidesAr } from '@/content/guides.ar';
import { guideBySlug, guidesIn } from '@/lib/guides';
import { guidePath } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

// One page per Arabic guide in lib/guides.ts; anything else is a 404. A guide has no twin in
// the other language.
export const dynamicParams = false;
export const generateStaticParams = () => guidesIn('ar').map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const copy = guidesAr.items[slug];
  return pageMetadata(ar, { path: guidePath(slug), title: copy.title, description: copy.description, og: `guide-${slug}`, langs: [guideBySlug(slug)!.lang] });
}

export default async function ArabicGuide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <GuidePage t={ar} g={guidesAr} slug={slug} />;
}
