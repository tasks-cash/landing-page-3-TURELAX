#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────────────
# TURELAX — database import/restore (mongorestore).
#
# Restores an export created by scripts/export-database.sh into the independent
# `turelax` database (server or local), preserving document IDs and
# relationships.
#
# Safety rules:
# - The resolved database name is verified first — the legacy `icard` /
#   MIRAAJ databases are NEVER written to.
# - Nothing is deleted or overwritten automatically: default mode is "insert"
#   (documents matched by _id; existing documents are kept, duplicates are
#   impossible). RESTORE_MODE=replace is an explicit opt-in that only affects
#   the collections contained in the dump.
# - No write happens unless CONFIRM_IMPORT=yes is set.
# - A safety snapshot of the affected collections is taken automatically
#   before the restore, into the same backup root.
# - Sessions, credentials, legacy customer data and simulated financial records
#   are not part of the export format and are never imported.
#
# Usage:
#   CONFIRM_IMPORT=yes scripts/import-database.sh /path/to/backup-folder
#   MONGODB_URI=mongodb://127.0.0.1:27017/turelax CONFIRM_IMPORT=yes \
#     scripts/import-database.sh $HOME/turelax-backups/turelax-20260101-120000
#   RUN_MODE=docker CONFIRM_IMPORT=yes scripts/import-database.sh <folder>
#   RESTORE_IMAGES=yes CONFIRM_IMPORT=yes scripts/import-database.sh <folder>
#
# Variables:
#   MONGODB_URI      connection string (default: mongodb://127.0.0.1:27017/turelax)
#   CONFIRM_IMPORT   must be "yes" to perform the restore
#   BACKUP_DIR       backup root for the safety snapshot (default: $HOME/turelax-backups)
#   RUN_MODE         auto | host | docker
#   MONGO_CONTAINER  docker container running MongoDB (default: turelax-mongo)
#   RESTORE_IMAGES   "yes" copies missing product images to public/images/turelax
# ─────────────────────────────────────────────────────────────────────────────
set -euo pipefail

MONGODB_URI="${MONGODB_URI:-mongodb://127.0.0.1:27017/turelax}"
CONFIRM_IMPORT="${CONFIRM_IMPORT:-no}"
BACKUP_DIR="${BACKUP_DIR:-$HOME/turelax-backups}"
RUN_MODE="${RUN_MODE:-auto}"
MONGO_CONTAINER="${MONGO_CONTAINER:-turelax-mongo}"
RESTORE_IMAGES="${RESTORE_IMAGES:-no}"
PROJECT_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

SRC="${1:-}"
if [ -z "$SRC" ] || [ ! -d "$SRC" ]; then
  echo "usage: CONFIRM_IMPORT=yes $0 /path/to/backup-folder" >&2
  echo "  (the folder must contain the 'dump' directory created by export-database.sh)" >&2
  exit 1
fi
if [ ! -d "$SRC/dump" ]; then
  echo "[import] REFUSED — no 'dump' directory inside ${SRC}" >&2
  exit 1
fi

# ── Verify the database identity BEFORE any write ──
DB_NAME="$(printf '%s' "$MONGODB_URI" | sed -E 's#^[^:]+://[^/]+/?##' | sed -E 's#\?.*$##' | sed -E 's#/$##')"
DB_NAME="${DB_NAME:-turelax}"
echo "[import] resolved database: \"${DB_NAME}\""
if [ "$DB_NAME" != "turelax" ] && [ "$DB_NAME" != "turelax_test" ]; then
  echo "[import] REFUSED — only \"turelax\" / \"turelax_test\" may be written (got \"${DB_NAME}\")." >&2
  exit 1
fi

# mongorestore writes into the database named INSIDE the dump — the target
# folder name must therefore match the resolved database exactly.
DUMP_DB=""
for d in "$SRC/dump"/*/; do
  [ -d "$d" ] || continue
  DUMP_DB="$(basename "$d")"
  break
done
if [ "$DUMP_DB" != "$DB_NAME" ]; then
  echo "[import] REFUSED — this dump belongs to database \"${DUMP_DB}\" but the target is \"${DB_NAME}\"." >&2
  echo "  Nothing was written." >&2
  exit 1
fi

if [ "$CONFIRM_IMPORT" != "yes" ]; then
  echo "[import] REFUSED — nothing was written."
  echo "  This command modifies the \"${DB_NAME}\" database."
  echo "  Re-run with CONFIRM_IMPORT=yes to proceed."
  exit 1
fi

if [ "$RUN_MODE" = "auto" ]; then
  if command -v mongorestore >/dev/null 2>&1; then RUN_MODE=host; else RUN_MODE=docker; fi
fi
echo "[import] run mode: ${RUN_MODE}"

# ── Safety snapshot of the collections that are about to be restored ──
# (only the authorized content collections in the dump — never users,
#  sessions, credentials or financial collections)
STAMP="$(date +%Y%m%d-%H%M%S)"
SNAPSHOT="${BACKUP_DIR}/pre-import-${DB_NAME}-${STAMP}"
mkdir -p "$SNAPSHOT"
echo "[import] safety snapshot: ${SNAPSHOT}"
RESTORE_LIST=""
if [ -d "$SRC/dump/$DB_NAME" ]; then
  for f in "$SRC/dump/$DB_NAME"/*.bson; do
    [ -e "$f" ] || continue
    RESTORE_LIST="$RESTORE_LIST $(basename "$f" .bson)"
  done
fi
if [ -n "$RESTORE_LIST" ]; then
  if [ "$RUN_MODE" = "host" ]; then
    for c in $RESTORE_LIST; do
      mongodump --uri="$MONGODB_URI" --db="$DB_NAME" --collection="$c" --out="$SNAPSHOT/dump" >/dev/null 2>&1 || true
    done
  else
    docker exec "$MONGO_CONTAINER" sh -c "rm -rf /tmp/turelax-pre && mkdir -p /tmp/turelax-pre"
    for c in $RESTORE_LIST; do
      docker exec "$MONGO_CONTAINER" mongodump --uri="mongodb://127.0.0.1:27017/${DB_NAME}" --db="$DB_NAME" --collection="$c" --out=/tmp/turelax-pre/dump >/dev/null 2>&1 || true
    done
    docker cp "$MONGO_CONTAINER:/tmp/turelax-pre/dump" "$SNAPSHOT/dump" >/dev/null
    docker exec "$MONGO_CONTAINER" sh -c "rm -rf /tmp/turelax-pre"
  fi
fi

# ── Restore ────────────────────────────────────────────────────────────────
# Default mode "insert": documents are matched by _id; existing documents are
# NEVER overwritten or deleted, and duplicates are impossible (_id unique).
# RESTORE_MODE=replace (explicit opt-in) drops and recreates ONLY the
# collections contained in the dump — nothing else is touched.
RESTORE_MODE="${RESTORE_MODE:-insert}"
if [ "$RESTORE_MODE" != "insert" ] && [ "$RESTORE_MODE" != "replace" ]; then
  echo "[import] REFUSED — RESTORE_MODE must be 'insert' or 'replace' (got \"${RESTORE_MODE}\")." >&2
  exit 1
fi
DROP_ARG=""
if [ "$RESTORE_MODE" = "replace" ]; then
  DROP_ARG="--drop"
  echo "[import] mode: replace (the dumped collections will be dropped and recreated)"
else
  echo "[import] mode: insert (existing documents are kept — no overwrite, no deletion)"
fi

echo "[import] restoring from ${SRC}/dump into \"${DB_NAME}\"…"
if [ "$RUN_MODE" = "host" ]; then
  # shellcheck disable=SC2086
  mongorestore --uri="$MONGODB_URI" $DROP_ARG "$SRC/dump"
else
  docker exec "$MONGO_CONTAINER" sh -c "rm -rf /tmp/turelax-import && mkdir -p /tmp/turelax-import"
  docker cp "$SRC/dump" "$MONGO_CONTAINER:/tmp/turelax-import/dump"
  # shellcheck disable=SC2086
  docker exec "$MONGO_CONTAINER" mongorestore --uri="mongodb://127.0.0.1:27017/${DB_NAME}" $DROP_ARG /tmp/turelax-import/dump
  docker exec "$MONGO_CONTAINER" sh -c "rm -rf /tmp/turelax-import"
fi

# ── Optional: copy missing product images (never overwrites existing files) ──
if [ "$RESTORE_IMAGES" = "yes" ] && [ -f "$SRC/images-urelax.tgz" ]; then
  echo "[import] restoring product images (existing files are kept)…"
  TMP_IMG="$(mktemp -d)"
  tar -xzf "$SRC/images-urelax.tgz" -C "$TMP_IMG"
  mkdir -p "$PROJECT_ROOT/public/images"
  if command -v rsync >/dev/null 2>&1; then
    rsync -a --ignore-existing "$TMP_IMG/images/turelax/" "$PROJECT_ROOT/public/images/turelax/"
  else
    cp -rn "$TMP_IMG/images/turelax/." "$PROJECT_ROOT/public/images/turelax/" 2>/dev/null || true
  fi
  rm -rf "$TMP_IMG"
fi

echo "[import] done."
echo "RESTORED_DATABASE: ${DB_NAME}"
echo "SAFETY_SNAPSHOT: ${SNAPSHOT}"