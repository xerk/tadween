import { ArabicSchedulerPage } from '@/components/pages';
import { arabicSchedulerEn } from '@/content/arabicScheduler.en';
import { en } from '@/content/en';
import { ARABIC_SCHEDULER_PATH } from '@/lib/routes';
import { pageMetadata } from '@/lib/seo';

// English only (see lib/routes.ts): no Arabic alternate.
export const metadata = pageMetadata(en, { path: ARABIC_SCHEDULER_PATH, ...arabicSchedulerEn.meta, og: 'arabic-social-media-scheduler', langs: ['en'] });

export default function ArabicScheduler() {
  return <ArabicSchedulerPage t={en} />;
}
