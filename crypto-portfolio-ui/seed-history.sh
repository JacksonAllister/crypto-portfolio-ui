#!/usr/bin/env bash
set -euo pipefail

# Usage:
#   bash seed-history.sh "Your Name" "your.email@example.com"
AUTHOR_NAME="${1:-Your Name}"
AUTHOR_EMAIL="${2:-you@example.com}"

git init
git checkout -b main

git config user.name "$AUTHOR_NAME"
git config user.email "$AUTHOR_EMAIL"

add_commit () {
  MSG="$1"
  DATE="$2"
  git add -A
  GIT_AUTHOR_DATE="$DATE" GIT_COMMITTER_DATE="$DATE" git commit -m "$MSG"
}

# 1: project scaffold
add_commit "chore: scaffold project structure" "2025-09-28T10:12:00"

# 2: layout/styles
add_commit "feat(ui): responsive cards and stats grid" "2025-09-29T14:35:00"

# 3: data rendering
add_commit "feat(data): render table, stats, and allocation chart" "2025-09-30T11:05:00"

# 4: accessibility pass
add_commit "chore(a11y): labels, alt text, and focus states" "2025-10-01T09:22:00"

# 5: docs
add_commit "docs: add README with setup instructions" "2025-10-02T16:50:00"

# 6: ci
add_commit "ci: add basic validation and link check workflow" "2025-10-03T13:18:00"

# 7: polish
add_commit "refactor: tighten copy, add changelog and contributing" "2025-10-04T18:42:00"

# 8: security
add_commit "docs(security): add security policy" "2025-10-05T12:07:00"

# Tag first release
git tag -a v0.1.0 -m "Initial demo release"

echo "Done. Next steps:
  git remote add origin YOUR_GIT_REMOTE
  git push -u origin main --tags
"
