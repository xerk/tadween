import type { Lang } from '@/content/types';

// The guides under /resources. Each is written in one language (its copy lives in that
// language's dictionary, under `guides`). Facts about other products come from `sources`, read
// on the date given; re-read them before changing a guide, and move `updated` when it changes.

export interface GuideFacts {
  slug: string;
  lang: Lang;
  published: string;
  updated: string;
  /** The channel page the guide explains; each links to the other. */
  channel?: string;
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
    channel: 'instagram',
    og: { eyebrow: 'Guide', title: 'How to schedule Instagram posts' },
    sources: [
      { label: 'Instagram Help Center: How to create and manage scheduled posts and Reels on Instagram', url: 'https://help.instagram.com/iphone-app/439971288310029', checked: '2026-12-07' },
      { label: 'Meta Help Centre: How to schedule posts and reels further in advance on Instagram with Meta One', url: 'https://www.meta.com/help/subscriptions/1931535524918664/', checked: '2026-12-07' },
    ],
  },
];

export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const guidesIn = (lang: Lang) => GUIDES.filter((g) => g.lang === lang);
