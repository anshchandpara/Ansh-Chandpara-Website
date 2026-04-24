#!/usr/bin/env bash
# -----------------------------------------------------------------------------
# One-shot: clean, init, commit, and push the CoWork site to GitHub.
# Run from Terminal on your Mac:
#
#   cd "/Users/anshchandpara/iCloud Drive (Archive)/Documents/Documents - Ansh’s MacBook Pro/Website Master/CoWork"
#   bash SETUP-GITHUB.sh
#
# Requires: git, and either (a) GitHub CLI (`gh`) authenticated, or (b) a
# Personal Access Token / SSH key already configured for your GitHub account.
# -----------------------------------------------------------------------------

set -e

REMOTE="https://github.com/anshchandpara/Ansh-Chandpara-Website.git"

echo "→ Removing any broken .git directory from previous attempts..."
rm -rf .git

echo "→ Initializing fresh git repo (main branch)..."
git init -b main
git config user.email "anshchandpara@gmail.com"
git config user.name  "Ansh Chandpara"

echo "→ Staging files..."
git add -A
git status --short

echo "→ Committing..."
git commit -m "Initial commit: sleek portfolio site

- Cinematic dark-mode single-page site (HTML/CSS/JS, no build step)
- Hero with background video loop and typographic name treatment
- Selected Work grid with filters (Titles & CG, MVs, Product Films, Events)
- Instrument Serif + Inter typography
- Reduced-motion + aria support, responsive down to mobile
- Placeholder cards: The Railway Men, Lootere, Hunter, Mindscapes, Equals,
  Raat Khatam, and event work"

echo "→ Setting remote to $REMOTE..."
git remote add origin "$REMOTE" 2>/dev/null || git remote set-url origin "$REMOTE"

echo "→ Pushing to GitHub..."
git push -u origin main

echo ""
echo "✓ Done. View your repo at: https://github.com/anshchandpara/Ansh-Chandpara-Website"
