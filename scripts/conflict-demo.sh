#!/usr/bin/env bash
# Builds a throwaway repo with a real merge conflict for a live demo. No network.
set -euo pipefail

dir=$(mktemp -d)
cd "$dir"
git init -q
git symbolic-ref HEAD refs/heads/main
git config user.name "Demo"
git config user.email "demo@example.com"
git config commit.gpgsign false

echo "Commit early, commit often." > motto.txt
git add motto.txt
git commit -qm "Add motto"

git switch -qc add/asha
echo "Ship small, ship daily." > motto.txt
git commit -qam "Change motto (asha)"

git switch -qc add/ravi main
echo "Read the error message." > motto.txt
git commit -qam "Change motto (ravi)"

git switch -q main
git merge -q --no-ff add/asha -m "Merge add/asha"
git switch -q add/ravi

if git merge main >/dev/null 2>&1 || ! grep -q '^<<<<<<< ' motto.txt; then
  echo "Expected a merge conflict, but did not get one." >&2
  exit 1
fi

cat <<MSG
Conflict ready in: $dir

Run:
  cd "$dir"
  git status
  cat motto.txt
Edit motto.txt, delete the marker lines, then:
  git add motto.txt
  git commit --no-edit
  git log --oneline --graph --all
MSG
