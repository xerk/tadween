#!/usr/bin/env bash
# Tadween production auto-deploy. tadween-auto-deploy.timer runs it every
# 3 minutes on the server (installed at /opt/tadween/auto-deploy.sh; see
# docs/tadween/deploy.md).
#
# "Build Tadween images" tags the app and landing images `production` on
# every merge into tadween. For each of the two services this pulls that tag
# and, when it points at an image not deployed yet:
#   1. tags the running image `rollback`,
#   2. recreates only that service (--no-deps: postgres, temporal, redis and
#      elasticsearch are never touched),
#   3. waits until it answers (app: /api/instance/settings, the frontend and
#      every pm2 process online; landing: its home page),
#   4. on success removes older images of that service, keeping `production`
#      and `rollback`; on failure puts `rollback` back and reports to Sentry.
# A build is tried once: one that failed is not deployed again until a newer
# build replaces it. Only ghcr.io/xerk/tadween-* images and untagged layers
# are ever removed; volumes never are, and other images (the backup job's
# amazon/aws-cli) stay.
#
# Pause:  touch /opt/tadween/auto-deploy.paused   (rm it to resume)
# Logs:   journalctl -u tadween-auto-deploy
# Test:   ONLY=landing HEALTH_TIMEOUT=30 LANDING_URL=http://127.0.0.1:4300/nope ./auto-deploy.sh
set -uo pipefail

DIR=/opt/tadween
REGISTRY=ghcr.io/xerk
STATE="$DIR/.auto-deploy"
HEALTH_TIMEOUT="${HEALTH_TIMEOUT:-300}"
APP_URL="${APP_URL:-http://127.0.0.1:5100}"
LANDING_URL="${LANDING_URL:-http://127.0.0.1:4300/}"
ONLY="${ONLY:-}"

cd "$DIR" || exit 1
mkdir -p "$STATE"
exec 9>"$STATE/lock"
flock -n 9 || exit 0 # a run is still going
if [ -f "$DIR/auto-deploy.paused" ]; then
  exit 0
fi

log() { echo "$*"; }

# One error event in the backend's Sentry project (its DSN is in app.env);
# without a DSN the journal is the only record.
alert() {
  local dsn key host project body
  dsn=$(grep -E '^SENTRY_DSN=' "$DIR/app.env" 2>/dev/null | head -1 | cut -d= -f2- | tr -d '"'"'"'')
  log "ALERT: $1"
  [[ "$dsn" =~ ^https://([^@]+)@([^/]+)/([0-9]+)$ ]] || return 0
  key=${BASH_REMATCH[1]} host=${BASH_REMATCH[2]} project=${BASH_REMATCH[3]}
  body=$(python3 -c 'import json,sys; print(json.dumps({"message": sys.argv[1], "level": "error", "logger": "auto-deploy", "platform": "other", "environment": "production", "server_name": "tadween-prod", "tags": {"service": "auto-deploy"}}))' "$1")
  curl -fsS --max-time 10 -o /dev/null "https://$host/api/$project/store/" \
    -H 'Content-Type: application/json' \
    -H "X-Sentry-Auth: Sentry sentry_version=7, sentry_key=$key, sentry_client=tadween-auto-deploy/1.0" \
    --data "$body" || log "could not reach Sentry"
}

# Recreates one service from a tag (production or rollback)
up() { # service tag
  TADWEEN_TAG="$2" TADWEEN_LANDING_TAG="$2" docker compose up -d --no-deps "$1"
}

healthy() { # service
  local deadline=$((SECONDS + HEALTH_TIMEOUT))
  while [ "$SECONDS" -lt "$deadline" ]; do
    sleep 10
    if [ "$1" = app ]; then
      curl -fsS -o /dev/null --max-time 5 "$APP_URL/api/instance/settings" || continue
      curl -fsS -o /dev/null --max-time 5 "$APP_URL/" || continue
      docker exec tadween-app-1 pm2 jlist 2>/dev/null | python3 -c '
import json, sys
procs = json.load(sys.stdin)
sys.exit(0 if procs and all(p["pm2_env"]["status"] == "online" for p in procs) else 1)
' || continue
    else
      curl -fsS -o /dev/null --max-time 5 "$LANDING_URL" || continue
    fi
    return 0
  done
  return 1
}

# Older images of one service: every tag but production and rollback (a tag
# a container still runs only loses the tag), then untagged layers.
prune() { # image
  docker images "$1" --format '{{.Repository}}:{{.Tag}}' \
    | grep -vE ':(production|rollback|<none>)$' \
    | while read -r ref; do docker rmi "$ref" >/dev/null 2>&1 || true; done
  docker image prune -f >/dev/null 2>&1 || true
}

deploy() { # service container image
  local service=$1 container=$2 image="$REGISTRY/$3" new running tried
  if ! docker pull -q "$image:production" >/dev/null 2>&1; then
    return 0 # no production build yet, or GHCR unreachable: next run
  fi
  new=$(docker image inspect -f '{{.Id}}' "$image:production") || return 0
  running=$(docker inspect -f '{{.Image}}' "$container" 2>/dev/null || true)
  tried=$(cat "$STATE/$service" 2>/dev/null || true)
  if [ "$new" = "$running" ] || [ "$new" = "$tried" ]; then
    echo "$new" >"$STATE/$service"
    return 0
  fi
  local version
  version=$(docker image inspect -f '{{index .Config.Labels "tadween.version"}}' "$new" 2>/dev/null || true)
  log "$service: deploying ${version:-$new}"
  echo "$new" >"$STATE/$service" # tried once, whatever happens next
  if [ -n "$running" ] && ! docker tag "$running" "$image:rollback"; then
    alert "$service: could not keep the running image as rollback, ${version:-$new} not deployed"
    return 1
  fi
  if up "$service" production && healthy "$service"; then
    log "$service: ${version:-$new} is live"
    prune "$image"
    return 0
  fi
  if [ -z "$running" ]; then
    alert "$service: ${version:-$new} did not come up and there is nothing to roll back to"
    return 1
  fi
  log "$service: ${version:-$new} did not come up in ${HEALTH_TIMEOUT}s, rolling back"
  if up "$service" rollback && healthy "$service"; then
    alert "$service: ${version:-$new} did not come up, rolled back to the previous image (production is NOT on the latest merge)"
  else
    alert "$service: ${version:-$new} did not come up and the rollback did not either: $service is DOWN"
  fi
  return 1
}

status=0
if [ -z "$ONLY" ] || [ "$ONLY" = app ]; then
  deploy app tadween-app-1 tadween-app || status=1
fi
if [ -z "$ONLY" ] || [ "$ONLY" = landing ]; then
  deploy landing tadween-landing-1 tadween-landing || status=1
fi
exit "$status"
