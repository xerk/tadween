// The tools the /compare pages set Tadween against. Every number here was read on the tool's
// own pricing page on `source.checked`; re-read the page and update the date before changing
// one. Only what the page states goes in: a fact we couldn't confirm stays out of the copy too.

export interface CompetitorPlan {
  name: string;
  /** US dollars per channel a month, billed monthly, at the standard rate (up to `discountAbove`). */
  perChannelMonthly: number;
  /** US dollars per channel a month, billed yearly, at the standard rate (up to `discountAbove`). */
  perChannelYearly: number;
  /** People who can use it; -1 = unlimited. */
  users: number;
  /** The monthly total, billed monthly, the pricing page shows for this plan at each channel count
      the price table compares. Read the totals off the page: a tool's price per channel can drop
      as channels are added, so the table never multiplies. */
  monthlyTotals: Partial<Record<CompareChannels, number>>;
}

export interface CompetitorFacts {
  slug: string;
  name: string;
  source: { url: string; checked: string };
  trialDays: number;
  free: { channels: number; scheduledPerChannel: number } | null;
  /** Channels above this count cost less per channel, as the pricing page says; null if it says
      nothing of the kind. */
  discountAbove: number | null;
  /** Cheapest first. */
  plans: CompetitorPlan[];
}

export const COMPETITORS: CompetitorFacts[] = [
  {
    slug: 'buffer',
    name: 'Buffer',
    source: { url: 'https://buffer.com/pricing', checked: '2026-12-08' },
    trialDays: 14,
    free: { channels: 3, scheduledPerChannel: 10 },
    discountAbove: 10,
    // The totals are the ones Buffer's channel selector shows, billed monthly.
    plans: [
      { name: 'Essentials', perChannelMonthly: 6, perChannelYearly: 5, users: 1, monthlyTotals: { 5: 30 } },
      { name: 'Team', perChannelMonthly: 12, perChannelYearly: 10, users: -1, monthlyTotals: { 15: 140, 40: 225 } },
    ],
  },
];

export const competitorBySlug = (slug: string) => COMPETITORS.find((c) => c.slug === slug);

/** The sizes the price table compares: channels and people. One row each, labelled by the
    page's `pricing.sizes`; -1 people = as many as the plan allows. */
export const COMPARE_SIZES = [
  { channels: 5, people: 1 },
  { channels: 15, people: 5 },
  { channels: 40, people: -1 },
] as const;
type CompareChannels = (typeof COMPARE_SIZES)[number]['channels'];
