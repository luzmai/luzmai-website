#!/usr/bin/env bash
# Fails when the Main Reference App's name, path, or issue keys appear in the
# repository, or in text piped on stdin. The forbidden pattern is never
# committed: it comes from MAIN_REFERENCE_APP_FORBIDDEN, or from the
# `forbidden:` line of the uncommitted CLAUDE.local.md. Output names files and
# line numbers only, never the matched text.
#
# Usage:
#   scripts/check-reference-leak.sh            scan tracked and new files
#   scripts/check-reference-leak.sh --stdin    scan a PR body, review, or issue text
#   scripts/check-reference-leak.sh --file F   scan the text in file F (same as --stdin)
set -Eeuo pipefail

repo_root="$(git rev-parse --show-toplevel)"

read_pattern() {
  if [[ -n "${MAIN_REFERENCE_APP_FORBIDDEN:-}" ]]; then
    printf '%s' "$MAIN_REFERENCE_APP_FORBIDDEN"
    return
  fi
  local local_file="$repo_root/CLAUDE.local.md"
  # A worktree under .worktrees/ has no copy of the uncommitted file; read the
  # main checkout's.
  if [[ ! -f "$local_file" ]]; then
    local common_dir
    common_dir="$(git rev-parse --path-format=absolute --git-common-dir)"
    local_file="$(dirname "$common_dir")/CLAUDE.local.md"
  fi
  if [[ -f "$local_file" ]]; then
    sed -n 's/^forbidden:[[:space:]]*//p' "$local_file" | head -n 1
  fi
}

# Runs the search in "$@" into $hits. grep exits 1 for no match and 2 or more
# for an error, which must not pass as clean.
hits=""
search() {
  local status=0
  hits="$("$@")" || status=$?
  case "$status" in
    0) return 0 ;;
    1) return 1 ;;
    *)
      printf 'check-reference-leak: the search failed (exit %s)\n' "$status" >&2
      exit 2
      ;;
  esac
}

pattern="$(read_pattern)"
if [[ -z "$pattern" ]]; then
  printf 'check-reference-leak: no pattern. Add the `forbidden:` line to CLAUDE.local.md, or set MAIN_REFERENCE_APP_FORBIDDEN.\n' >&2
  exit 2
fi

case "${1:-}" in
  --stdin)
    if search grep -n -i -E -e "$pattern"; then
      lines="$(printf '%s\n' "$hits" | cut -d: -f1 | paste -sd ' ' -)"
      printf 'check-reference-leak: the text names the Main Reference App on line(s) %s\n' "$lines" >&2
      exit 1
    fi
    ;;
  --file)
    file="${2:-}"
    if [[ -z "$file" || ! -f "$file" ]]; then
      printf 'check-reference-leak: --file needs a readable file\n' >&2
      exit 2
    fi
    if search grep -n -i -E -e "$pattern" -- "$file"; then
      lines="$(printf '%s\n' "$hits" | cut -d: -f1 | paste -sd ' ' -)"
      printf 'check-reference-leak: %s names the Main Reference App on line(s) %s\n' "$file" "$lines" >&2
      exit 1
    fi
    ;;
  "")
    if search git -C "$repo_root" grep -I -i -c -E --untracked -e "$pattern"; then
      printf 'check-reference-leak: these files name the Main Reference App (file:count):\n%s\n' "$hits" >&2
      exit 1
    fi
    ;;
  *)
    printf 'usage: %s [--stdin | --file <path>]\n' "$0" >&2
    exit 2
    ;;
esac

printf 'check-reference-leak: clean\n'
