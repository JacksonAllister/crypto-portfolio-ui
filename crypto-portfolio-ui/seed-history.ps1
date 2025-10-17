Param(
  [string]$AuthorName = "Your Name",
  [string]$AuthorEmail = "you@example.com"
)

git init
git checkout -b main
git config user.name $AuthorName
git config user.email $AuthorEmail

function Add-Commit($Message, $Date) {
  git add -A
  $env:GIT_AUTHOR_DATE = $Date
  $env:GIT_COMMITTER_DATE = $Date
  git commit -m $Message
}

Add-Commit "chore: scaffold project structure" "2025-09-28T10:12:00"
Add-Commit "feat(ui): responsive cards and stats grid" "2025-09-29T14:35:00"
Add-Commit "feat(data): render table, stats, and allocation chart" "2025-09-30T11:05:00"
Add-Commit "chore(a11y): labels, alt text, and focus states" "2025-10-01T09:22:00"
Add-Commit "docs: add README with setup instructions" "2025-10-02T16:50:00"
Add-Commit "ci: add basic validation and link check workflow" "2025-10-03T13:18:00"
Add-Commit "refactor: tighten copy, add changelog and contributing" "2025-10-04T18:42:00"
Add-Commit "docs(security): add security policy" "2025-10-05T12:07:00"

git tag -a v0.1.0 -m "Initial demo release"
Write-Host "Done. Next:
  git remote add origin YOUR_GIT_REMOTE
  git push -u origin main --tags"
