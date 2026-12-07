import { CompareIndexPage } from '@/components/pages';
import { ar } from '@/content/ar';
import { PATHS } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(ar, { path: PATHS.compare, ...ar.compare.meta, og: 'compare' });

export default function ArabicCompare() {
  return <CompareIndexPage t={ar} />;
}
