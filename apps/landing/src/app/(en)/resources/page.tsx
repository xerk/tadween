import { GuidesIndexPage } from '@/components/pages';
import { en } from '@/content/en';
import { guidesEn } from '@/content/guides.en';
import { GUIDE_LANGS, PATHS } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

// Guides are written in one language each; this index lists the English ones.
export const metadata = pageMetadata(en, { path: PATHS.resources, ...guidesEn.meta, og: 'resources', langs: GUIDE_LANGS });

export default function Guides() {
  return <GuidesIndexPage t={en} g={guidesEn} />;
}
