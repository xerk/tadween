import { AboutPage } from '@/components/pages';
import { ar } from '@/content/ar';
import { PATHS } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(ar, { path: PATHS.about, title: ar.about.metaTitle, description: ar.about.metaDescription, og: 'about' });

export default function ArabicAbout() {
  return <AboutPage t={ar} />;
}
