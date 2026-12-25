#!/usr/bin/env bash
# Roll back the commit that added a course (Web, Computer Graphics, Open Source Software) without switching branches.
# Default: dry-run. Apply only after committing all intended work and running in a clean tree.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

mode="--dry-run"
if [[ "${1:-}" == "--apply" ]]; then
  mode="--apply"
  shift
fi
commit="${1:-}"
if [[ -z "$commit" ]]; then
  echo "Usage: $0 [<commit>] | $0 --apply <course-commit>" >&2
  exit 2
fi
if ! git cat-file -e "${commit}^{commit}" 2>/dev/null; then
  echo "Not a commit: $commit" >&2
  exit 2
fi
if ! git merge-base --is-ancestor "$commit" HEAD; then
  echo "The commit is not an ancestor of the current branch: $commit" >&2
  exit 2
fi
if [[ -z "$(git branch --show-current)" ]]; then
  echo "Run on a named branch, not a detached HEAD." >&2
  exit 2
fi

run_checks() {
  local directory="$1"
  (
    cd "$directory"
    node --check app.js
    node --test tests/app.test.js
    python3 -m unittest discover -s tests -p 'test_*.py'
    python3 scripts/build_question_bank.py --check
    python3 scripts/build_network_question_bank.py --check
    python3 scripts/build_os_question_bank.py --check
    if [[ -f scripts/build_db_question_bank.py ]]; then
      python3 scripts/build_db_question_bank.py --check
    fi
    if [[ -f scripts/build_web_question_bank.py ]]; then
      python3 scripts/build_web_question_bank.py --check
    fi
    if [[ -f scripts/build_cg_question_bank.py ]]; then
      python3 scripts/build_cg_question_bank.py --check
    fi
    if [[ -f scripts/build_oss_question_bank.py ]]; then
      python3 scripts/build_oss_question_bank.py --check
    fi
  )
}

if [[ "$mode" == "--dry-run" ]]; then
  echo "DRY RUN: no files changed."
  echo "Would revert $commit on $(git branch --show-current), then run the checks."
  echo "To apply after committing/stashing your work: $0 --apply $commit"
  exit 0
fi

if [[ -n "$(git status --porcelain)" ]]; then
  echo "The working tree is not clean. Commit or stash all work first; no rollback was performed." >&2
  exit 2
fi

start=$SECONDS
temporary="$(mktemp -d)"
cleanup() {
  git worktree remove --force "$temporary" >/dev/null 2>&1 || true
  rm -rf "$temporary"
}
trap cleanup EXIT

# Test the revert in a detached temporary worktree; the real branch is untouched on failure.
git worktree add --detach "$temporary" HEAD >/dev/null
git -C "$temporary" revert --no-commit "$commit" >/dev/null
run_checks "$temporary"

# The same clean HEAD is now known to pass, so stage the revert on the current branch.
git revert --no-commit "$commit" >/dev/null
printf 'Rollback staged in %s seconds; commit it to deploy. Target: <300 seconds.\n' "$((SECONDS - start))"
git diff --cached --stat
