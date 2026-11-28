#!/usr/bin/env bash
# Creates a GitHub repo on YOUR account and pushes this project.
# Requires: git and GitHub CLI (https://cli.github.com), then run `gh auth login` once.
set -e
cd "$(dirname "$0")/.."
REPO="${1:-personal-portfolio}"
git init -b main
git add .
git commit -m "Initial commit: full-stack personal portfolio"
gh repo create "$REPO" --public --source=. --remote=origin --push \
  --description "Full-stack personal portfolio (Express, MongoDB, vanilla JS)"
echo "Done: $(gh repo view --json url -q .url)"
