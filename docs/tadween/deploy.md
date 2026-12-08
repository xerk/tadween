# Deploying Tadween

Production is one EC2 server running the Docker Compose stack in `/opt/tadween`. Merging into `tadween` deploys it.

## What happens after a merge

1. GitHub Actions runs **Build Tadween images** (`.github/workflows/build-tadween-images.yml`).
   - It builds only the images whose files changed since the commit the current `production` image was built from. Each image records that commit in its `tadween.sha` label.
   - The app image is the whole repository except `apps/landing`, `docs` and `var/tadween`.
   - The landing image is `apps/landing` plus the root install files.
   - A merge that changes only docs builds nothing.
   - A newer merge cancels a build that is still running. The new build includes both changes.
2. The images are pushed to GHCR tagged with their version, `latest` and `production`. A GitHub release `<Postiz release>-tadween.<n>` is published.
3. On the server, `tadween-auto-deploy.timer` runs `/opt/tadween/auto-deploy.sh` every 3 minutes. When `production` points at an image that hasn't been deployed yet, the script does this:
   1. Tags the running image `rollback`.
   2. Recreates only that service. The database, Temporal, Redis and Elasticsearch are not touched.
   3. Waits up to 5 minutes for the service to answer.
      - App: `/api/instance/settings`, the frontend, and every pm2 process online.
      - Landing: its home page.
   4. On success it removes older images of that service, keeping `production` and `rollback`. On failure it switches back to `rollback` and sends an error event to the backend's Sentry project.

   Each build is tried once. A failed build is not deployed again until a newer one replaces it.

An app deploy restarts the single app container, which runs the backend, frontend and orchestrator. Expect about a minute of 502s while it starts. A container start also runs `prisma db push`.

## TikTok sandbox scopes

`PRODUCTION_BRANCH` is a repository variable (Settings → Secrets and variables → Actions → Variables). It names a branch whose own commits production needs on top of `tadween`. Today that branch is `temp/tiktok-sandbox-scopes`.

- The app build merges that branch into the merged `tadween` commit inside the build job, and never pushes the result.
- If the merge conflicts, the build fails. Merge `tadween` into the branch by hand, then re-run the build.
- Once TikTok approves the scopes, delete the variable. Builds then come straight from `tadween`.

## Day to day

| Task | How |
| --- | --- |
| See what happened | `journalctl -u tadween-auto-deploy -n 100`, and the Actions tab |
| Pause auto-deploy | `touch /opt/tadween/auto-deploy.paused` (remove the file to resume) |
| Deploy a build now | Actions → Build Tadween images → Run workflow, tick **deploy** |
| Roll back the app | Pause auto-deploy first, then `cd /opt/tadween && TADWEEN_TAG=rollback docker compose up -d --no-deps app` |
| Roll back the landing | `TADWEEN_TAG=production TADWEEN_LANDING_TAG=rollback docker compose up -d --no-deps landing` |
| Recreate a service by hand | Always pass the tags: `TADWEEN_TAG=production TADWEEN_LANDING_TAG=production docker compose up -d --no-deps <service>`. A bare `docker compose up` falls back to `latest`, which any manual build also pushes. |

Pause auto-deploy before merging anything risky, then watch that deploy yourself. That includes schema changes and upstream syncs.

**Rolling back across a schema change:** an older image starts with its own, older `schema.prisma`, and `prisma db push` may refuse to drop the newer columns. If that happens the rollback doesn't come up either.

## Installing on a new server

From the repository root:

```bash
scp var/tadween/auto-deploy.sh ubuntu@<server>:/opt/tadween/auto-deploy.sh
scp var/tadween/tadween-auto-deploy.service var/tadween/tadween-auto-deploy.timer ubuntu@<server>:/tmp/
ssh ubuntu@<server> 'chmod 750 /opt/tadween/auto-deploy.sh \
  && sudo mv /tmp/tadween-auto-deploy.* /etc/systemd/system/ \
  && sudo systemctl daemon-reload \
  && sudo systemctl enable --now tadween-auto-deploy.timer'
```

`auto-deploy.sh` isn't part of the image, so after changing it, copy it to the server again.
