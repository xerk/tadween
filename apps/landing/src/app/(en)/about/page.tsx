import { AboutPage } from '@/components/pages';
import { en } from '@/content/en';
import { PATHS } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(en, { path: PATHS.about, title: en.about.metaTitle, description: en.about.metaDescription, og: 'about' });

export default function About() {
  return <AboutPage t={en} />;
}
