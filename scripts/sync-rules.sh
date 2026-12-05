#!/usr/bin/env bash
# Regenerates what rulesync writes from .rulesync/: CLAUDE.md, the rules, the /web-* commands
# and skills, and the MCP files. rulesync runs with delete off, because its delete also removes
# OpenSpec's /opsx:* commands, the stack-skill links, and CLAUDE.local.md. So this script first
# removes only rulesync's own output, which drops what a renamed or removed source left behind:
# the two rules folders, and the web-* commands and skills. A web-* name that is a locked stack
# skill (web-perf) belongs to the stack-skill sync and stays.
set -Eeuo pipefail
cd "$(dirname "$0")/.."

locked=" $(node -e 'process.stdout.write(Object.keys(require("./skills-lock.json").skills).join(" "))') "

rm -rf .claude/rules .cursor/rules
for dir in .claude/commands .cursor/commands .claude/skills .cursor/skills; do
  for entry in "$dir"/web-*; do
    [[ -e "$entry" || -L "$entry" ]] || continue
    name="$(basename "$entry" .md)"
    [[ "$locked" == *" $name "* ]] && continue
    rm -rf "$entry"
  done
done

exec rulesync generate --silent
