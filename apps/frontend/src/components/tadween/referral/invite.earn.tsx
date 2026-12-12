'use client';

// Invite & earn (ادعُ واكسب): every workspace's referral page, one program
// for everyone (docs/tadween/partners.md). On top, the referral link card
// (the link with Copy, what the partner earns and what the friend gets, the
// minimum payout and the hold, a Tadween tile on the end side), then the
// link's activity beside the earnings so far (upcoming and paid). Below,
// tabs: Quickstart, Earnings, Leaderboard, FAQ, Resources and Settings
// (payout method, and "Who invited you?" in the first days). `?tab=` opens a
// tab (the old /partners page redirects to `?tab=earnings`).
// Shown in the sidebar (/invite) and in Settings (`embedded`), while the
// `affiliate` switch is on. While payments are off (/user/self →
// paymentsEnabled) a banner says rewards start when paid plans launch, and
// the friend's side promises only skipping the waitlist.
// Styles: app/tadween/referral.scss.
import React, { FC, useState } from 'react';
import dayjs from 'dayjs';
import { useSearchParams } from 'next/navigation';
import { useT } from '@gitroom/react/translation/get.transation.service.client';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import { useToaster } from '@gitroom/react/toaster/toaster';
import { useUser } from '@gitroom/frontend/components/layout/user.context';
import {
  Banner,
  Button,
  cx,
  EmptyState,
  Icon,
  Skeleton,
  Tabs,
  TadweenScope,
  Tooltip,
} from '@gitroom/frontend/components/tadween/ui';
import { formatUsd } from '@gitroom/frontend/components/tadween/billing/pricing';
import { useBrandLinks } from '@gitroom/frontend/components/tadween/instance/instance.settings';
import { Logo } from '@gitroom/frontend/components/new-layout/logo';
import {
  PartnerMe,
  programTerms,
  usePartnerMe,
} from '@gitroom/frontend/components/tadween/referral/partners.api';
import {
  CopyButton,
  useInviteLink,
} from '@gitroom/frontend/components/tadween/referral/referral.link.card';
import { InviteActivity } from '@gitroom/frontend/components/tadween/referral/invite.earn.activity';
import { InviteQuickstart } from '@gitroom/frontend/components/tadween/referral/invite.earn.quickstart';
import { InviteEarnings } from '@gitroom/frontend/components/tadween/referral/invite.earn.earnings';
import { InviteLeaderboard } from '@gitroom/frontend/components/tadween/referral/invite.earn.leaderboard';
import {
  InviteFaq,
  InviteResources,
  useTierSteps,
} from '@gitroom/frontend/components/tadween/referral/invite.earn.faq';
import { PayoutMethodCard } from '@gitroom/frontend/components/tadween/referral/payout.preference.card';

type InviteTab = 'quickstart' | 'earnings' | 'leaderboard' | 'faq' | 'resources' | 'settings';
const TABS: InviteTab[] = ['quickstart', 'earnings', 'leaderboard', 'faq', 'resources', 'settings'];

const usd = (cents: number) => formatUsd(cents / 100);

// The referral link card: the link and Copy, the two rewards, the payout
// terms, and a Tadween tile on the end side (hidden in narrow containers)
const ReferralCard: FC<{ data: PartnerMe; link: string; prelaunch: boolean }> = ({
  data,
  link,
  prelaunch,
}) => {
  const t = useT();
  const { termsUrl } = useBrandLinks();
  const terms = programTerms(data);
  const steps = useTierSteps();
  const n = data.friendCredits.toLocaleString('en-US');
  const higher = terms.tiers.filter((x) => x.minPaying > 0);

  return (
    <section className="tdw-ref-hero" aria-labelledby="tdw-ref-hero-title">
      <div className="tdw-ref-hero-main">
        <header className="tdw-ref-hero-head">
          <h2 id="tdw-ref-hero-title" className="tdw-ref-panel-title">
            {t('tdw_ref_link_title', 'Referral link')}
          </h2>
          {termsUrl ? (
            <a
              className="tdw-ref-terms"
              href={`${termsUrl}#referral`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t('tdw_ref_view_terms', 'View terms')}
              <Icon name="arrow-up-right" size={14} className="tdw-flip" />
            </a>
          ) : null}
        </header>
        <div className="tdw-ref-linkrow">
          <span className="tdw-ref-linkfield">
            {link ? (
              <span className="tdw-ref-num">{link}</span>
            ) : (
              <Skeleton width="60%" height={14} />
            )}
          </span>
          <CopyButton value={link} size="lg" />
        </div>
        <div className="tdw-ref-perks">
          <ul>
            <li>
              <Icon name="receipt" size={18} />
              <span>
                {t('tdw_ref_perk_rate', '{{rate}}% of what each friend pays, for {{months}} months', {
                  rate: terms.tiers[0]?.rate ?? terms.rate,
                  months: terms.months,
                })}
                {higher.length ? (
                  <span className="tdw-ref-perk-sub">
                    {steps(higher)}
                  </span>
                ) : null}
              </span>
            </li>
            <li>
              <Icon name="gift" size={18} />
              <span>
                {prelaunch
                  ? t('tdw_ref_perk_friend_prelaunch', 'Friends who join now skip the waitlist')
                  : data.trialDays
                  ? t(
                      'tdw_ref_perk_friend_trial',
                      'Friends get a {{days}}-day free trial and {{n}} AI credits on their first payment',
                      { n, days: data.trialDays }
                    )
                  : t('tdw_ref_perk_friend', 'Friends get {{n}} AI credits on their first payment', { n })}
              </span>
            </li>
          </ul>
          <p className="tdw-ref-perks-foot">
            {terms.minimum ? (
              <>
                <Tooltip
                  label={t('tdw_ref_min_payout_tip', 'Cash goes out once a month from {{min}} available.', {
                    min: terms.minimum,
                  })}
                >
                  <span className="tdw-ref-term" tabIndex={0}>
                    <span className="tdw-ref-term-label">{t('tdw_ref_min_payout', 'Minimum payout')}</span>{' '}
                    <strong className="tdw-ref-num">{terms.minimum}</strong>
                  </span>
                </Tooltip>
                <span className="tdw-ref-perks-dot" aria-hidden="true">·</span>
              </>
            ) : null}
            <Tooltip
              label={t(
                'tdw_ref_hold_tip',
                'Each commission waits {{days}} days after the payment before it can be paid out.',
                { days: terms.holdDays }
              )}
            >
              <span className="tdw-ref-term" tabIndex={0}>
                <span className="tdw-ref-term-label">{t('tdw_ref_hold', 'Holding period')}</span>{' '}
                <strong>{t('tdw_ref_days', '{{n}} days', { n: terms.holdDays })}</strong>
              </span>
            </Tooltip>
          </p>
        </div>
      </div>
      <div className="tdw-ref-hero-art" aria-hidden="true">
        <span className="tdw-ref-hero-tile is-a">
          <Icon name="gift" size={18} />
        </span>
        <span className="tdw-ref-hero-tile is-b">
          <Icon name="wallet" size={18} />
        </span>
        <span className="tdw-ref-hero-badge">
          <span className="tdw-ref-logo is-lg">
            <Logo />
          </span>
        </span>
      </div>
    </section>
  );
};

// Upcoming (held or waiting for payout) and paid, the way to the payout
// settings, and the rate with the progress to the next tier
const EarningsCard: FC<{ data: PartnerMe; onSettings: () => void }> = ({ data, onSettings }) => {
  const t = useT();
  const terms = programTerms(data);
  const stats = data.affiliate?.stats;
  const paying = stats?.paying ?? 0;
  // a rate the team set by hand follows no tier
  const fixed = !!data.affiliate && !terms.tiers.some((x) => x.rate === terms.rate);
  const next = fixed ? null : terms.tiers.find((x) => x.minPaying > paying);
  return (
    <section className="tdw-ref-panel tdw-ref-earn" aria-labelledby="tdw-ref-earn-title">
      <header className="tdw-ref-earn-head">
        <h3 id="tdw-ref-earn-title" className="tdw-ref-earn-title">
          {t('tdw_ref_earnings', 'Earnings')}
          <Tooltip
            label={t(
              'tdw_ref_earnings_tip',
              'Upcoming is commission in the {{days}}-day hold or waiting for its payout. Paid is what you have received.',
              { days: terms.holdDays }
            )}
          >
            <span className="tdw-ref-help" tabIndex={0} aria-label={t('tdw_ref_earnings_help', 'About earnings')}>
              <Icon name="circle-help" size={15} />
            </span>
          </Tooltip>
        </h3>
        <Button size="sm" onClick={onSettings}>
          {t('tdw_ref_tab_settings', 'Settings')}
        </Button>
      </header>
      <dl className="tdw-ref-earn-list">
        <div>
          <dt>{t('tdw_ref_upcoming', 'Upcoming')}</dt>
          <dd className="tdw-ref-num">{usd(stats ? stats.pendingCents + stats.availableCents : 0)}</dd>
        </div>
        <div>
          <dt>{t('tdw_ref_paid', 'Paid')}</dt>
          <dd className="tdw-ref-num">{usd(stats ? stats.paidCents : 0)}</dd>
        </div>
      </dl>
      <div className="tdw-ref-rate">
        <div className="tdw-ref-rate-row">
          <span>{t('tdw_ref_rate', 'Your rate')}</span>
          <strong className="tdw-ref-num">{terms.rate}%</strong>
        </div>
        {next ? (
          <>
            <span
              className="pz-progress"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={next.minPaying}
              aria-valuenow={paying}
              aria-label={t('tdw_ref_rate', 'Your rate')}
            >
              <span style={{ width: `${Math.min(100, (paying / next.minPaying) * 100)}%` }} />
            </span>
            <span className="tdw-ref-rate-next">
              {t('tdw_ref_rate_next', '{{paying}} of {{target}} paying friends to reach {{rate}}%', {
                paying,
                target: next.minPaying,
                rate: next.rate,
              })}
            </span>
          </>
        ) : fixed ? null : (
          <span className="tdw-ref-rate-next">{t('tdw_ref_rate_top', 'You are on the top rate.')}</span>
        )}
      </div>
    </section>
  );
};

// "Who invited you?": a code, during the first days after sign-up. Folded
// into a small link until it's needed.
const ClaimCode: FC<{ until: string; onClaimed: () => void }> = ({ until, onClaimed }) => {
  const t = useT();
  const fetch = useFetch();
  const toast = useToaster();
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (!open) {
    return (
      <button type="button" className="tdw-ref-text-btn" onClick={() => setOpen(true)}>
        {t('tdw_ref_claim_open', 'Have an invite code?')}
      </button>
    );
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const res = await fetch('/partners/claim', {
      method: 'POST',
      body: JSON.stringify({ code: code.trim() }),
    });
    setBusy(false);
    if (!res.ok) {
      let message = t('tdw_ref_claim_error', "This code can't be used.");
      try {
        message = (await res.json()).message || message;
      } catch (err) {
        // keep the generic message
      }
      setError(message);
      return;
    }
    toast.show(t('tdw_ref_claim_done', 'Thanks! Your inviter will get the credit.'));
    onClaimed();
  };

  return (
    <form className="tdw-ref-claim" onSubmit={submit}>
      <p className="tdw-ref-claim-sub">
        {t(
          'tdw_ref_claim_sub_prelaunch',
          'Add their code by {{date}} so they get the credit for inviting you.',
          { date: dayjs(until).format('D MMM') }
        )}
      </p>
      <div className="tdw-ref-claim-row">
        <input
          className="tdw-ref-claim-input"
          value={code}
          maxLength={32}
          autoFocus={true}
          placeholder={t('tdw_ref_claim_placeholder', 'Code, e.g. K7M2QX9P')}
          aria-label={t('tdw_ref_claim_title', 'Who invited you?')}
          aria-invalid={!!error}
          onChange={(e) => setCode(e.target.value.toUpperCase())}
        />
        <Button type="submit" loading={busy} disabled={code.trim().length < 3}>
          {t('tdw_ref_claim_add', 'Add code')}
        </Button>
      </div>
      {error ? (
        <p className="tdw-ref-claim-error" role="alert">
          {error}
        </p>
      ) : null}
    </form>
  );
};

// Settings: the payout method, then who invited this workspace
const SettingsTab: FC<{ data: PartnerMe; prelaunch: boolean; onSaved: () => void }> = ({
  data,
  prelaunch,
  onSaved,
}) => {
  const t = useT();
  const invitedCredits = data.invited.bonus.reduce((a, b) => a + b.credits, 0);
  return (
    <div className="tdw-ref-stack">
      {data.affiliate ? (
        <PayoutMethodCard affiliate={data.affiliate} onSaved={onSaved} />
      ) : (
        <div className="tdw-ref-panel">
          <EmptyState
            size="sm"
            icon="wallet"
            title={t('tdw_ref_payout_title', 'Payout method')}
            body={t('tdw_ref_payout_unavailable', "Payout settings aren't available for this workspace yet.")}
          />
        </div>
      )}
      {data.invited.canClaim ? (
        <ClaimCode until={data.invited.claimUntil} onClaimed={onSaved} />
      ) : data.invited.by ? (
        <p className="tdw-ref-invited">
          <Icon name="badge-check" size={16} />
          <span>
            {t('tdw_ref_invited_by', 'You joined with code {{code}}.', { code: data.invited.by })}{' '}
            {prelaunch && !data.invited.bonus.length
              ? null
              : data.invited.bonus.some((b) => b.status === 'PAID')
              ? t('tdw_ref_invited_bonus_done', 'Your {{n}} bonus credits are in your balance.', {
                  n: invitedCredits.toLocaleString('en-US'),
                })
              : t('tdw_ref_invited_bonus_wait', 'You get your bonus credits with your first payment.')}
          </span>
        </p>
      ) : null}
    </div>
  );
};

const Shell: FC<{ embedded?: boolean; children: React.ReactNode }> = ({ embedded, children }) => (
  <TadweenScope className={cx('tdw-ref-page', embedded && 'is-embedded')}>{children}</TadweenScope>
);

export const InviteEarn: FC<{ embedded?: boolean }> = ({ embedded }) => {
  const t = useT();
  const user = useUser();
  const params = useSearchParams();
  // Settings has a `tab` of its own: only the /invite page reads it
  const asked = embedded ? null : (params?.get('tab') as InviteTab | null);
  const [tab, setTab] = useState<InviteTab>(asked && TABS.includes(asked) ? asked : 'quickstart');
  const { data, error, isLoading, mutate } = usePartnerMe();
  const link = useInviteLink(data?.code || '');
  // payments off: no payment yet, so no credits, trial or commission
  const prelaunch = !user?.paymentsEnabled;

  if (isLoading) {
    return (
      <Shell embedded={embedded}>
        <Skeleton height={260} radius={16} />
        <div className="tdw-ref-row">
          <Skeleton height={220} radius={16} />
          <Skeleton height={220} radius={16} />
        </div>
        <Skeleton height={40} radius={10} />
      </Shell>
    );
  }
  if (error || !data) {
    return (
      <Shell embedded={embedded}>
        <EmptyState
          icon="gift"
          title={t('tdw_ref_off_title', "Invite & earn isn't available")}
          body={t('tdw_ref_off_body', "The referral program isn't switched on for this workspace yet.")}
        />
      </Shell>
    );
  }

  const multiplier = data.affiliate ? data.affiliate.balanceMultiplier.toLocaleString('en-US') : null;
  const labels: Record<InviteTab, string> = {
    quickstart: t('tdw_ref_tab_quickstart', 'Quickstart'),
    earnings: t('tdw_ref_tab_earnings', 'Earnings'),
    leaderboard: t('tdw_ref_tab_leaderboard', 'Leaderboard'),
    faq: t('tdw_ref_tab_faq', 'FAQ'),
    resources: t('tdw_ref_tab_resources', 'Resources'),
    settings: t('tdw_ref_tab_settings', 'Settings'),
  };

  return (
    <Shell embedded={embedded}>
      {data.status === 'SUSPENDED' ? (
        <Banner tone="warning" title={t('tdw_ref_suspended', 'Your referral link is paused.')}>
          {t('tdw_ref_suspended_body', 'Contact support to reactivate it.')}
        </Banner>
      ) : null}
      {prelaunch ? (
        <Banner tone="info" icon="clock" title={t('tdw_ref_prelaunch_title', 'Rewards start when paid plans launch.')}>
          {t(
            'tdw_ref_prelaunch_body',
            'Friends who join with your link now skip the waitlist. You earn commission once they start paying.'
          )}
        </Banner>
      ) : null}

      <ReferralCard data={data} link={link} prelaunch={prelaunch} />

      <div className="tdw-ref-row">
        <InviteActivity />
        <EarningsCard data={data} onSettings={() => setTab('settings')} />
      </div>

      <div className="tdw-ref-tabs">
        <Tabs<InviteTab>
          value={tab}
          onChange={setTab}
          tabs={TABS.map((value) => ({ value, label: labels[value] }))}
        />
        <div className="pz-tabs-panel" role="tabpanel" aria-label={labels[tab]} key={tab}>
          {tab === 'quickstart' ? (
            <InviteQuickstart link={link} multiplier={multiplier} onTab={setTab} />
          ) : tab === 'earnings' ? (
            <InviteEarnings data={data} />
          ) : tab === 'leaderboard' ? (
            <InviteLeaderboard />
          ) : tab === 'faq' ? (
            <InviteFaq data={data} prelaunch={prelaunch} />
          ) : tab === 'resources' ? (
            <InviteResources />
          ) : (
            <SettingsTab data={data} prelaunch={prelaunch} onSaved={() => mutate()} />
          )}
        </div>
      </div>
    </Shell>
  );
};

// The sidebar's /invite page
export const InviteEarnPage: FC = () => (
  <div className="tdw-ref-shell">
    <InviteEarn />
  </div>
);
