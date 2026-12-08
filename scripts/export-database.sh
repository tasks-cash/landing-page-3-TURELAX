#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# TURELAX — database export (mongodump).
#
# Dumps the authorized TURELAX content collections from the independent
# `turelax` database into a timestamped backup folder OUTSIDE Git, preserving
# document IDs, indexes and relationships.
#
# Included by default: categories, collections, products, readymadestores
# (approved catalogue / business content). Extra authorized collections can be
# requested explicitly with EXTRA_COLLECTIONS="coll1 coll2".
#
# ALWAYS excluded (never dumped, even if requested): sessions, login sessions,
# API keys, credentials, user accounts, legacy customer data and simulated
# financial records (payments, invoices, wallets, orders, quotes, contracts…).
#
# The legacy `icard` / MIRAAJ databases are never accessed: the resolved
# database name is verified before anything is read.
#
# Usage:
#   scripts/export-database.sh
#   MONGODB_URI=mongodb://127.0.0.1:27017/turelax scripts/export-database.sh
#   EXTRA_COLLECTIONS="chatsettings" scripts/export-database.sh
#   RUN_MODE=docker scripts/export-database.sh          # run mongodump in Docker
#
# Variables:
#   MONGODB_URI   connection string (default: mongodb://127.0.0.1:27017/turelax)
#   BACKUP_DIR    destination root (default: $HOME/turelax-backups — outside Git)
#   RUN_MODE      auto | host | docker   (auto: use host tools when available)
#   MONGO_CONTAINER  docker container running MongoDB (default: turelax-mongo)
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

MONGODB_URI="${MONGODB_URI:-mongodb://127.0.0.1:27017/turelax}"
BACKUP_DIR="${BACKUP_DIR:-$HOME/turelax-backups}"
RUN_MODE="${RUN_MODE:-auto}"
MONGO_CONTAINER="${MONGO_CONTAINER:-turelax-mongo}"
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# Authorized TURELAX content collections (approved catalogue & business content)
DEFAULT_COLLECTIONS="categories collections products readymadestores"
# Hard denylist — never dumped under any circumstance.
DENIED_COLLECTIONS="users user loginsessions login_sessions sessions apikeys api_keys
  clientprofiles client_profiles clientfiles client_files contacts payments invoices
  wallets balancetransactions balance_transactions orders quotes contracts
  activitylogs activity_logs notifications messages messageattachments conversations
  supporttickets support_tickets meetings projects projectmilestones reviews referrals
  employees teammembers ready-made-store-inquiries readymadestoreinquiries"

# ── Resolve and verify the database identity BEFORE reading anything ──
DB_NAME="$(printf '%s' "$MONGODB_URI" | sed -E 's#^[^:]+://[^/]+/?##' | sed -E 's#\?.*$##' | sed -E 's#/$##')"
DB_NAME="${DB_NAME:-turelax}"
echo "[export] resolved database: \"${DB_NAME}\""
if [ "$DB_NAME" != "turelax" ] && [ "$DB_NAME" != "turelax_test" ]; then
  echo "[export] REFUSED — only the TURELAX databases \"turelax\" / \"turelax_test\" may be read (got \"${DB_NAME}\")." >&2
  exit 1
fi

# ── Build the collection list ──
COLLECTIONS="$DEFAULT_COLLECTIONS ${EXTRA_COLLECTIONS:-}"
# Strip anything that appears on the denylist.
SAFE_COLLECTIONS=""
for c in $COLLECTIONS; do
  denied=0
  for d in $DENIED_COLLECTIONS; do
    if [ "$c" = "$d" ]; then denied=1; break; fi
  done
  if [ "$denied" -eq 0 ]; then
    SAFE_COLLECTIONS="$SAFE_COLLECTIONS $c"
  else
    echo "[export] skipping excluded collection: $c"
  fi
done
SAFE_COLLECTIONS="$(echo "$SAFE_COLLECTIONS" | xargs)"
if [ -z "$SAFE_COLLECTIONS" ]; then
  echo "[export] REFUSED — no authorized collections to export." >&2
  exit 1
fi

STAMP="$(date +%Y%m%d-%H%M%S)"
DEST="${BACKUP_DIR}/${DB_NAME}-${STAMP}"
mkdir -p "$DEST"
echo "[export] target folder: ${DEST}"
echo "[export] collections: ${SAFE_COLLECTIONS}"

# ── Choose execution mode ──
if [ "$RUN_MODE" = "auto" ]; then
  if command -v mongodump >/dev/null 2>&1; then RUN_MODE=host; else RUN_MODE=docker; fi
fi
echo "[export] run mode: ${RUN_MODE}"

if [ "$RUN_MODE" = "host" ]; then
  for c in $SAFE_COLLECTIONS; do
    echo "[export] dumping ${DB_NAME}.${c}"
    mongodump --uri="$MONGODB_URI" --db="$DB_NAME" --collection="$c" --out="$DEST/dump"
  done
else
  # Run mongodump inside the MongoDB container and copy the result out.
  docker exec "$MONGO_CONTAINER" sh -c "rm -rf /tmp/turelax-export && mkdir -p /tmp/turelax-export"
  for c in $SAFE_COLLECTIONS; do
    echo "[export] dumping ${DB_NAME}.${c} (docker)"
    docker exec "$MONGO_CONTAINER" mongodump --uri="mongodb://127.0.0.1:27017/${DB_NAME}" --db="$DB_NAME" --collection="$c" --out=/tmp/turelax-export/dump
  done
  docker cp "$MONGO_CONTAINER:/tmp/turelax-export/dump" "$DEST/dump"
  docker exec "$MONGO_CONTAINER" sh -c "rm -rf /tmp/turelax-export"
fi

# ── Archive the product image library alongside the dump (read-only copy) ──
if [ -d "$PROJECT_ROOT/public/images/turelax" ]; then
  tar -czf "$DEST/images-urelax.tgz" -C "$PROJECT_ROOT/public" images/turelax
  echo "[export] product images archived: images-urelax.tgz"
fi

# ── Record provenance (readable summary) ──
{
  echo "TURELAX database export"
  echo "date: $(date -u +%Y-%m-%dT%H:%M:%SZ)"
  echo "database: ${DB_NAME}"
  echo "source_uri_host: $(printf '%s' "$MONGODB_URI" | sed -E 's#^[^:]+://([^/]+)/.*#\1#')"
  echo "collections:${SAFE_COLLECTIONS}"
  echo "note: IDs, indexes and relationships preserved (mongodump)."
  echo "note: sessions, credentials, legacy customer and simulated financial data are never exported."
} > "$DEST/export-manifest.txt"

echo "[export] done."
echo "BACKUP_PATH: ${DEST}"
ls -la "$DEST"