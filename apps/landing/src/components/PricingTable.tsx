'use client';

import { useState, type ReactNode } from 'react';
import type { Dict } from '@/content/types';
import { LEGAL, SIGN_UP_URL } from '@/lib/config';
import { CARD_ROWS, CREDIT_PACK_FROM_USD, FEATURE_KEYS, FOUNDER_COUNT_AFTER, type FeatureKey, type Pricing, type PlanView } from '@/lib/plans';
import { Accordion } from './Accordion';
import { fill } from './fill';
import { Icon, cx } from './Icon';
import { Segmented } from './Segmented';

type Period = 'monthly' | 'yearly';

/** One row of the cards: a generated feature line every plan shows in the same place. */
interface Row {
  key: FeatureKey;
  /** The value per plan key: a number (-1 = unlimited), true = included without a number,
      undefined = the plan doesn't have it. */
  values: Record<string, number | true | undefined>;
  /** The plans differ on this row, so their values are emphasised. */
  differs: boolean;
}

/* The card rows (CARD_ROWS) stay in the cards, row for row, so the plans compare at a glance;
   the other lines every plan has move to the "Every plan includes" strip, and a line only some
   plans have joins the card rows (a Free plan without AI credits has no AI writing). */
function splitRows(plans: PlanView[]) {
  const rows: Row[] = FEATURE_KEYS.flatMap((key) => {
    const values: Row['values'] = {};
    for (const plan of plans) {
      const item = plan.featureItems.find((f) => f.key === key);
      values[plan.key] = item ? (item.value ?? true) : undefined;
    }
    const all = Object.values(values);
    if (all.every((v) => v === undefined)) return [];
    return [{ key, values, differs: all.some((v) => v !== all[0]) }];
  });
  const everyPlan = (r: Row) => Object.values(r.values).every((v) => v === true);
  return {
    cardRows: [...CARD_ROWS.flatMap((key) => rows.filter((r) => r.key === key)), ...rows.filter((r) => !CARD_ROWS.includes(r.key) && !everyPlan(r))],
    shared: rows.filter((r) => !CARD_ROWS.includes(r.key) && everyPlan(r)).map((r) => r.key),
  };
}

/** The pricing cards: the plans side by side (the most popular one highlighted), monthly or
    yearly in US dollars, from Admin → Plans (lib/plans.ts). While the founder offer is open
    the big price is the founder price, marked as locked while subscribed (the regular price
    that follows isn't shown for now). `compact` is the home page
    version: the cards and a link to the pricing page. */
export function PricingTable({
  p,
  numberLocale,
  pricing,
  compact = false,
  moreHref,
  agree,
}: {
  p: Dict['pricing'];
  numberLocale: string;
  pricing: Pricing;
  compact?: boolean;
  moreHref?: string;
  /** "By subscribing you agree to the Terms and the Refund Policy", with its links. */
  agree?: ReactNode;
}) {
  const { plans, yearlyDiscountPercent, founder, free } = pricing;
  // The Free card comes first, and counts for the rows and the "Every plan includes" strip.
  const cards = free ? [free, ...plans] : plans;
  // Yearly first: the lowest price a month is the one people see first.
  const [period, setPeriod] = useState<Period>(plans.some((plan) => plan.usd.yearly > 0) ? 'yearly' : 'monthly');
  const yearly = period === 'yearly';
  const fmt = new Intl.NumberFormat(numberLocale, { maximumFractionDigits: 0 });
  // A yearly price a month, to the cent when it isn't whole ($182 a year → $15.17).
  const fmtCents = new Intl.NumberFormat(numberLocale, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const plural = new Intl.PluralRules(numberLocale);
  const days = (n: number) => (p.days[plural.select(n)] ?? p.days.other).replace('{n}', fmt.format(n));
  // To the cent when a price isn't whole ($95.88 a year).
  const usd = (n: number) => (
    <bdi dir="ltr" className="pz-usd">
      ${Number.isInteger(n) ? fmt.format(n) : fmtCents.format(n)}
    </bdi>
  );
  const cents = (n: number) => Math.round(n * 100) / 100;
  const { cardRows, shared } = splitRows(cards);
  // Extra lines the admin added: on every plan → the strip, otherwise under that plan's rows.
  const sharedExtras = cards[0]?.extraFeatures.filter((f) => cards.every((plan) => plan.extraFeatures.includes(f))) ?? [];
  const founderOpen = founder.open && founder.cap > 0 && plans.some((plan) => plan.founderPrice);
  // The count shows once enough spots are taken (FOUNDER_COUNT_AFTER); until then the chip
  // names the offer.
  const countAfter = Math.min(FOUNDER_COUNT_AFTER, Math.ceil(founder.cap / 2));
  const spots = founderOpen && founder.spotsLeft !== null && founder.cap - founder.spotsLeft >= countAfter ? founder.spotsLeft : null;
  const describe = (plan: PlanView) => (plan.description ? p.descriptions[plan.description] ?? plan.description : null);
  // The team row says "Just you" for a plan for one person; the webhooks row is a yes or no,
  // not the number of webhooks.
  const value = (key: FeatureKey, v: number | true | undefined) =>
    key === 'team' && v === 0 ? (
      p.justYou
    ) : v === undefined ? (
      <Icon name="minus" className="pz-no" label={p.notIncluded} />
    ) : v === true || key === 'webhooks' ? (
      <Icon name="check" className="pz-yes" label={p.included} />
    ) : v < 0 ? (
      p.unlimited
    ) : (
      fmt.format(v)
    );
  const rows = (plan: PlanView) => (
    <dl className="pz-tier-rows">
      {cardRows.map((r) => (
        <div key={r.key} className={cx('pz-tier-row', r.differs && 'is-diff')}>
          <dt>{p.features[r.key]}</dt>
          <dd>{value(r.key, r.values[plan.key])}</dd>
        </div>
      ))}
    </dl>
  );

  return (
    <div className={cx('pz-pricing', compact && 'is-compact')}>
      <div className="pz-pricing-toggle">
        {plans.some((plan) => plan.usd.yearly > 0) ? (
          <Segmented
            label={p.periodLabel}
            value={period}
            onChange={setPeriod}
            options={[
              { value: 'monthly', label: p.monthly },
              {
                value: 'yearly',
                label: (
                  <>
                    {p.yearly}
                    {yearlyDiscountPercent > 0 ? <span className="pz-save">{p.save.replace('{pct}', fmt.format(yearlyDiscountPercent))}</span> : null}
                  </>
                ),
              },
            ]}
          />
        ) : null}
        {founderOpen ? (
          <p className="pz-founder-chip">
            <span className="pz-founder-dot" aria-hidden="true" />
            {spots !== null ? (p.spotsLeft[plural.select(spots)] ?? p.spotsLeft.other).replace('{n}', fmt.format(spots)) : p.founderOffer.replace('{cap}', fmt.format(founder.cap))}
          </p>
        ) : null}
      </div>
      <div className={cx('pz-tiers', free && 'has-free')} style={{ ['--n' as string]: cards.length }}>
        {free ? (
          <section className="pz-tier is-free" aria-labelledby={`tier-${free.key}`}>
            <div className="pz-tier-head">
              <h3 id={`tier-${free.key}`} className="pz-tier-name">
                {p.free.name}
              </h3>
            </div>
            <p className="pz-tier-for">{p.free.for}</p>
            <div className="pz-tier-pricing">
              {/* Where a paid card has its founder badge */}
              <span className="pz-tier-flag pz-tier-badge">
                <Icon name="circle-check" size={12} />
                {p.free.noCard}
              </span>
              <div className="pz-tier-price">
                <span className="pz-tier-amount" dir="ltr">
                  <span className="pz-tier-cur">$</span>
                  {fmt.format(0)}
                </span>
                <span className="pz-tier-per">{p.perMonth}</span>
              </div>
              <p className="pz-tier-bill">{p.free.price}</p>
            </div>
            <a className="pz-btn pz-tier-cta pz-btn-secondary" href={SIGN_UP_URL}>
              {p.free.cta}
            </a>
            {rows(free)}
            <ul className="pz-plan-list pz-tier-extras" />
          </section>
        ) : null}
        {plans.map((plan) => {
          // A plan without a yearly price stays monthly.
          const planYearly = yearly && plan.usd.yearly > 0;
          const perMonth = planYearly ? cents(plan.usd.yearly / 12) : plan.usd.monthly;
          const extras = plan.extraFeatures.filter((f) => !sharedExtras.includes(f));
          return (
            <section key={plan.key} className={cx('pz-tier', plan.popular && 'is-popular')} aria-labelledby={`tier-${plan.key}`}>
              <div className="pz-tier-head">
                <h3 id={`tier-${plan.key}`} className="pz-tier-name">
                  {plan.name}
                </h3>
                {plan.popular ? <span className="pz-tier-flag">{p.mostPopular}</span> : null}
              </div>
              <p className="pz-tier-for">{describe(plan)}</p>
              <div className="pz-tier-pricing">
                {plan.founderPrice && founderOpen ? (
                  // focusable so the note also shows from the keyboard
                  <span className="pz-tier-flag pz-tier-badge pz-tip-wrap" tabIndex={0}>
                    <Icon name="lock" size={12} />
                    {p.founderBadge}
                    <span className="pz-tip" role="tooltip">
                      {p.founderLocked}
                    </span>
                  </span>
                ) : null}
                <div className="pz-tier-price">
                  <span key={period} className="pz-tier-amount" dir="ltr">
                    <span className="pz-tier-cur">$</span>
                    {Number.isInteger(perMonth)
                      ? fmt.format(perMonth)
                      : fmtCents.formatToParts(perMonth).map((part, i) =>
                          part.type === 'decimal' || part.type === 'fraction' ? (
                            <span key={i} className="pz-tier-cents">
                              {part.value}
                            </span>
                          ) : (
                            part.value
                          )
                        )}
                  </span>
                  <span className="pz-tier-per">{p.perMonth}</span>
                </div>
                <p className="pz-tier-bill">{planYearly ? fill(p.billedYearly, 'amount', usd(plan.usd.yearly)) : p.billedMonthly}</p>
              </div>
              <a className={cx('pz-btn pz-tier-cta', plan.popular ? 'pz-btn-primary' : 'pz-btn-secondary')} href={`${SIGN_UP_URL}?plan=${encodeURIComponent(plan.key)}`}>
                {plan.trialDays > 0 ? p.trial.replace('{days}', days(plan.trialDays)) : p.subscribe}
              </a>
              {rows(plan)}
              <ul className="pz-plan-list pz-tier-extras">
                {extras.map((f) => (
                  <li key={f}>
                    <Icon name="check" />
                    {f}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      {!compact && plans.some((plan) => plan.featureItems.some((f) => f.key === 'ai_images')) ? (
        <p className="pz-credit-packs">
          <Icon name="sparkles" size={16} />
          <span>{fill(p.creditPacks, 'amount', usd(CREDIT_PACK_FROM_USD))}</span>
        </p>
      ) : null}
      {!compact && (shared.length || sharedExtras.length) ? (
        <section className="pz-includes" aria-labelledby="pricing-includes">
          <h3 id="pricing-includes" className="pz-includes-title">
            {p.includedTitle}
          </h3>
          <ul className="pz-includes-list">
            {shared.map((k) => (
              <li key={k}>
                <Icon name="check" />
                {p.features[k]}
              </li>
            ))}
            {sharedExtras.map((label) => (
              <li key={`x:${label}`}>
                <Icon name="check" />
                {label}
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <div className="pz-pricing-foot">
        <ul className="pz-trust">
          {p.trust.map((x) => (
            <li key={x.label}>
              <Icon name={x.icon} size={14} />
              {x.label.replace('{days}', days(Number(LEGAL.refundDays)))}
            </li>
          ))}
        </ul>
        {agree ? <p className="caption pz-muted pz-pricing-note">{agree}</p> : null}
        {compact && moreHref ? (
          <a className="pz-more-link" href={moreHref}>
            {p.seeAll}
            <Icon name="arrow-right" className="pz-flip-rtl" />
          </a>
        ) : null}
      </div>
      {!compact ? (
        <div className="pz-faq">
          <h3 className="title-2">{p.faqTitle}</h3>
          <Accordion items={p.faq.filter((f) => !f.ifFreePlan || free)} />
        </div>
      ) : null}
    </div>
  );
}
