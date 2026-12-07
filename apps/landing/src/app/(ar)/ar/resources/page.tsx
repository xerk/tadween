import { GuidesIndexPage } from '@/components/pages';
import { ar } from '@/content/ar';
import { guidesAr } from '@/content/guides.ar';
import { GUIDE_LANGS, PATHS } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

// Guides are written in one language each; this index lists the Arabic ones.
export const metadata = pageMetadata(ar, { path: PATHS.resources, ...guidesAr.meta, og: 'resources', langs: GUIDE_LANGS });

export default function ArabicGuides() {
  return <GuidesIndexPage t={ar} g={guidesAr} />;
}
