#!/usr/bin/env bash
# Writes OpenSpec's /opsx:* commands and skills for Claude Code and Cursor.
# OpenSpec reads which workflows to install from its global config. This runs it with a config
# home inside the repository (.openspec-home/, gitignored) that holds the profile below, so every
# machine gets the same commands and nothing is written to the person's home directory.
set -Eeuo pipefail
cd "$(dirname "$0")/.."

home="$PWD/.openspec-home"
mkdir -p "$home/openspec"
cat > "$home/openspec/config.json" <<'JSON'
{
  "profile": "custom",
  "delivery": "both",
  "workflows": ["propose", "explore", "new", "continue", "apply", "ff", "sync", "verify", "archive"]
}
JSON

XDG_CONFIG_HOME="$home" XDG_DATA_HOME="$home" XDG_CACHE_HOME="$home" OPENSPEC_TELEMETRY=0 \
  openspec init --tools cursor,claude --force --profile custom >/dev/null

if [[ ! -f .claude/commands/opsx/verify.md ]]; then
  printf 'sync-openspec: /opsx:verify was not installed (.claude/commands/opsx/verify.md)\n' >&2
  exit 1
fi
