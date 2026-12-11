import { GuidePage } from '@/components/pages';
import { en } from '@/content/en';
import { guidesEn } from '@/content/guides.en';
import { guideBySlug, guidesIn } from '@/lib/guides';
import { guidePath } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

// One page per English guide in lib/guides.ts; anything else is a 404. A guide has no twin in
// the other language.
export const dynamicParams = false;
export const generateStaticParams = () => guidesIn('en').map((g) => ({ slug: g.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const copy = guidesEn.items[slug];
  return pageMetadata(en, { path: guidePath(slug), title: copy.title, description: copy.description, og: `guide-${slug}`, langs: [guideBySlug(slug)!.lang] });
}

export default async function Guide({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <GuidePage t={en} g={guidesEn} slug={slug} />;
}
