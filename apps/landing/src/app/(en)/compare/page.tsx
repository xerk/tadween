import { CompareIndexPage } from '@/components/pages';
import { en } from '@/content/en';
import { PATHS } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(en, { path: PATHS.compare, ...en.compare.meta, og: 'compare' });

export default function Compare() {
  return <CompareIndexPage t={en} />;
}
