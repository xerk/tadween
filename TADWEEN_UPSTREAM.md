# Keeping Tadween in sync with Postiz

Tadween is built on [Postiz](https://github.com/gitroomhq/postiz-app) (AGPL-3.0). The `tadween` branch shares Postiz's full git history, so upstream changes come in with a normal `git merge`, never a copy and paste of files.

This file is the rulebook for every sync, by a person or an agent. When a rule here and an upstream change disagree, Tadween wins.

## Where we are

| | |
| --- | --- |
| Upstream remote | `https://github.com/gitroomhq/postiz-app.git`, branch `main` |
| Last synced upstream commit | `46e9fdd3` (v2.26.4 plus 11 commits), branch `sync/postiz-v2.26.4` |
| Previous sync | `2a4f078e` (v2.26.2 plus 13 commits), PR #145, 2026-12-09 |
| Weekly automation | `.github/workflows/upstream-sync.yml` mirrors upstream into `upstream-main` every Monday and opens a sync PR (or an issue with a compare link) |

Update this table at the end of every sync.

## The three kinds of paths

### 1. Tadween owned: always keep ours

Never take the upstream version of these. If upstream changed the same file, keep Tadween's file and port only the behaviour you want (see "Bringing an upstream UI change in").

Design system and UI

- `apps/frontend/src/components/tadween/**` (the Tadween UI kit in `tadween/ui/` and every Tadween screen: shell, workspace, editor, composer-mobile, billing, admin, analytics, board, media, settings, post-page, referral, today, agent, auth, notifications, onboarding pieces)
- `apps/frontend/src/app/tadween/**` and `apps/frontend/src/app/tadween.scss` (screen styles, `ui-kit.scss`, `consistency.scss`)
- `apps/frontend/src/components/tadween/ui/tadween-ui.scss` (tokens; styles only apply inside `.tdw-ui`, wrap screens in `<TadweenScope>`)
- `apps/frontend/src/app/colors.scss`, `global.scss`, `fonts.ts`, `apps/frontend/tailwind.config.cjs`
- `apps/frontend/public/tadween/**`, `apps/frontend/public/icons/**` changes, logos, favicons
- Redesigned upstream screens that Tadween rewrote in place: `components/billing/**`, `components/new-launch/manage.modal.tsx`, `components/launches/information.component.tsx`, `components/layout/**`, `components/auth/login.tsx`, the calendar and the post modal
- `.claude/skills/animate-ui/**` (the only animation library allowed is Animate UI)

Product and business logic

- `libraries/nestjs-libraries/src/database/prisma/tadween/**` (plans, access modes, platform settings, provider credentials, admin console, brand defaults)
- `apps/backend/src/api/routes/tadween/**`, `partners.controller.ts`, `services/auth/platform.admin.guard.ts`
- Billing and permissions: `apps/backend/src/services/auth/permissions/**` (Tadween's `access.mode` early / free / paid / waitlisted logic), `billing.controller.ts`, `stripe.service.ts`, anything that reads `plans.service.ts`
- `libraries/nestjs-libraries/src/integrations/social/x.provider.ts` and `refresh.integration.service.ts`: Tadween's X OAuth 2.0 (switches on when `X_CLIENT_ID` and `X_CLIENT_SECRET` are set; tokens stored as `oauth2:<bearer>`). Upstream has its own flag `X_OAUTH_VERSION`; don't bring it back
- `libraries/nestjs-libraries/src/integrations/social/website.provider.ts` (the Website channel)
- Emails: `libraries/nestjs-libraries/src/emails/**` (Tadween templates, translated by the user's `language`)
- `libraries/nestjs-libraries/src/chat/tools/integration.schedule.post.ts`: Tadween's shared `schedule()` (posts a month limit, billing exempt super admins, ChatGPT directory variant)
- Analytics, consent and pixels: `libraries/react-shared-libraries/src/helpers/posthog.tsx`, `libraries/helpers/src/utils/tracking.consent.ts`, Meta pixel code

Branding and text

- Every customer facing "Postiz" is "Tadween" (PR #126). After a sync, run `git grep -n Postiz -- libraries/react-shared-libraries/src/translation apps/frontend/src apps/landing` and fix new hits. Internal ids (`ui://postiz/...`, package names, `@gitroom/*` imports) stay as they are
- Translations: `libraries/react-shared-libraries/src/translation/locales/*/translation.json` keep Tadween's keys (`tdw_*`, `today_*` …). Take only the new upstream keys (3 way JSON merge), never the whole upstream file. Hebrew (`he`) was removed on purpose
- `i18n.lock`: keep ours, add checksums only for keys that exist in our `en` file

Infrastructure

- `apps/landing/**` (marketing site, English and Arabic)
- `var/tadween/**` (auto-deploy), `.github/workflows/build-tadween-images.yml`, `upstream-sync.yml`, `Dockerfile.dev` build args, `docs/tadween/**`, `patches/**`
- `.env.example` sections Tadween wrote (registration modes, X OAuth 2.0, Sentry, pixels, mail)

### 2. Removed on purpose: keep them deleted

When a merge shows `deleted in HEAD and modified in upstream`, keep the delete (`git rm`) unless the feature is being brought back on purpose:

- Automations (controller, frontend `components/automations/**`, orchestrator workflows and activity, `Sections.AUTOMATIONS`)
- Connect link pages (`integrations/connect/**`, `connect.link.tsx`, `integration.connect.tool.ts`)
- Search posts modal, post attachments tool, platform-analytics components, attribution service, upstream pixel providers (`libraries/nestjs-libraries/src/track/**`), LinkedIn and X pixel components
- Upstream admin errors and stats pages (Tadween has its own admin console)
- Plus Jakarta Sans font, Postiz logos, `CCLA.md`, `ICLA.md`, Hebrew translation

### 3. Safe to take from upstream

Take these as they come, then check they still compile against Tadween's code:

- Social providers in `libraries/nestjs-libraries/src/integrations/social/*` (except `x.provider.ts` and `website.provider.ts`), provider DTOs
- Orchestrator workflows and activities (remember: a workflow already in production is never edited; upstream adds versioned ones)
- Public API, MCP tools and widgets (`libraries/nestjs-libraries/src/chat/**`) except the schedule tool above
- Security fixes (OAuth, organization isolation, admin only billing data). Always take these, merging them into Tadween's version of the file where needed
- Prisma schema additions (new columns or models). Keep both sides when both added fields

## Conflict playbook

| Conflict | Resolution |
| --- | --- |
| Translation JSON | 3 way merge: ours, plus keys upstream added, plus values upstream changed where ours still equals the merge base. Then rebrand new strings |
| `i18n.lock` | Ours, plus checksums for the new keys only |
| UI component, both sides edited | Keep ours. Port the new state, prop or behaviour into our component in our style (e.g. `stripLinks` in the post modal was added to our store selector and memo deps, nothing else) |
| Backend file Tadween refactored | Keep ours, then re-apply the upstream fix by hand (e.g. upstream's MCP widget output fields went into our shared `schedule()`) |
| Permissions or billing | Ours, plus upstream's security guards (admin only checks) |
| `schema.prisma` | Both. New columns need `prisma db push` on deploy, so pause auto-deploy first (see `docs/tadween/deploy.md`) |
| Delete vs modify | Keep the delete unless listed in section 3 |

## Bringing an upstream UI change in

Upstream UI never lands as is. To adopt an upstream feature that has UI:

1. Read the upstream diff for what it does: new store state, API calls, props.
2. Build the UI with Tadween's components from `components/tadween/ui` (`primitives`, `forms`, `pickers`, `overlays`, `layout`, `feedback`, `drawer`, `data.table`) inside `<TadweenScope>`, using the tokens in `tadween-ui.scss` and `colors.scss`. No `--color-custom*`, no new npm UI packages, no other animation libraries.
3. Put new strings in `translation.json` for every locale, Tadween branded, with Arabic checked for right to left layout.
4. Match an existing Tadween screen of the same kind before inventing a pattern.

## Sync procedure

```bash
git remote add upstream https://github.com/gitroomhq/postiz-app.git   # once
git fetch origin tadween
git fetch upstream main --tags
git rev-list --count origin/tadween..upstream/main                   # how far behind
git describe --tags upstream/main                                     # newest release
git log --no-merges --oneline origin/tadween..upstream/main           # what's new
git checkout -b sync/postiz-<version> origin/tadween
git merge --no-ff --no-commit upstream/main
git diff --name-only --diff-filter=U                                  # conflicts
```

Then resolve with the playbook above, run `git grep -n -E '^(<<<<<<<|>>>>>>>)'` to be sure nothing is left, commit with a message that lists every conflict and its resolution, push and open a PR against `tadween` using `.github/PULL_REQUEST_TEMPLATE.md` (with a real `# QA` section). The PR build (`build.yml`) compiles everything. Merge only after a smoke test of the calendar, the post modal, preview, billing and one real post per changed provider, with auto-deploy paused if the schema changed.

Finally update "Where we are" at the top of this file.
