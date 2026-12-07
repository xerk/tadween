import type { Lang } from '@/content/types';

// The guides under /resources. Each is written in one language (its copy lives in that
// language's dictionary, under `guides`). Facts about other products come from `sources`, read
// on the date given; re-read them before changing a guide, and move `updated` when it changes.

export interface GuideFacts {
  slug: string;
  lang: Lang;
  published: string;
  updated: string;
  /** The channel pages the guide explains; each links to it, and it links back to each. */
  channels?: string[];
  /** English words for the Open Graph card (the card renderer can't shape Arabic). */
  og: { eyebrow: string; title: string };
  sources: { label: string; url: string; checked: string }[];
}

export const GUIDES: GuideFacts[] = [
  {
    slug: 'schedule-instagram-posts',
    lang: 'ar',
    published: '2026-12-07',
    updated: '2026-12-07',
    channels: ['instagram'],
    og: { eyebrow: 'Guide', title: 'How to schedule Instagram posts' },
    sources: [
      { label: 'Instagram Help Center: How to create and manage scheduled posts and Reels on Instagram', url: 'https://help.instagram.com/iphone-app/439971288310029', checked: '2026-12-07' },
      { label: 'Meta Help Centre: How to schedule posts and reels further in advance on Instagram with Meta One', url: 'https://www.meta.com/help/subscriptions/1931535524918664/', checked: '2026-12-07' },
      { label: 'Meta Business Help Center: How to schedule content in the Meta Business Suite mobile app', url: 'https://www.facebook.com/business/help/609176706604372', checked: '2026-12-07' },
    ],
  },
  {
    slug: 'schedule-facebook-posts',
    lang: 'ar',
    published: '2026-12-07',
    updated: '2026-12-07',
    channels: ['facebook'],
    og: { eyebrow: 'Guide', title: 'How to schedule Facebook posts' },
    sources: [
      { label: 'Facebook Help Center: How to schedule and manage posts for your Facebook Page', url: 'https://www.facebook.com/help/389849807718635', checked: '2026-12-07' },
      { label: 'Meta Business Help Center: How to save, schedule or reschedule posts in Meta Business Suite', url: 'https://www.facebook.com/business/help/2223502627919449', checked: '2026-12-07' },
      { label: 'Meta Business Help Center: How to schedule content in the Meta Business Suite mobile app', url: 'https://www.facebook.com/business/help/609176706604372', checked: '2026-12-07' },
      { label: 'Meta Help Centre: How to create and schedule Facebook posts with Meta One', url: 'https://www.meta.com/help/subscriptions/1978812524283985/', checked: '2026-12-07' },
    ],
  },
  {
    slug: 'schedule-linkedin-posts',
    lang: 'ar',
    published: '2026-12-07',
    updated: '2026-12-07',
    channels: ['linkedin', 'linkedin-page'],
    og: { eyebrow: 'Guide', title: 'How to schedule LinkedIn posts' },
    sources: [
      { label: 'LinkedIn Help: Schedule posts', url: 'https://www.linkedin.com/help/linkedin/answer/a1347212', checked: '2026-12-07' },
      { label: 'LinkedIn Help: Schedule a LinkedIn Page post', url: 'https://www.linkedin.com/help/linkedin/answer/a1419179', checked: '2026-12-07' },
      { label: 'LinkedIn Help: Scheduled posts for LinkedIn Pages', url: 'https://www.linkedin.com/help/linkedin/answer/a548192', checked: '2026-12-07' },
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const guidesIn = (lang: Lang) => GUIDES.filter((g) => g.lang === lang);
