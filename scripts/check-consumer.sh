#!/usr/bin/env bash
# Builds the package, then typechecks and builds each consuming app against it.
# Neither app needs a running MALLDOT API, so API_URL defaults to a closed port.
set -euo pipefail
cd "$(dirname "$0")/.."
APPS="${MALLDOT_APPS:-../zdot/apps/MALLDOT_WEB ../zdot/apps/MALLDOT_ADMIN}"
npm run build
for APP in $APPS; do
  (cd "$APP" && npx tsc --noEmit && API_URL="${API_URL:-http://127.0.0.1:9}" PROXY_SECRET="${PROXY_SECRET:-dev-only-secret-change-me}" npx next build)
done
