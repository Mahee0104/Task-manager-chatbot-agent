#!/usr/bin/env bash
# ────────────────────────────────────────────────────────────
# setup-frontend-branch.sh
#
# Run this from your BACKEND project root (where .git lives).
# It will:
#   1. Create a new git branch called "frontend"
#   2. Copy the taskbot-frontend/ folder into your repo
#   3. Make an initial commit on that branch
# ────────────────────────────────────────────────────────────

set -e

FRONTEND_DIR="taskbot-frontend"
BRANCH="frontend"

echo "🔀 Creating branch: $BRANCH"
git checkout -b $BRANCH

echo "📁 Copying frontend files..."
# If you placed taskbot-frontend/ next to your backend root, adjust path below
cp -r ../taskbot-frontend ./ 2>/dev/null || echo "(already in place)"

echo "📝 Staging files..."
git add $FRONTEND_DIR/

echo "✅ Committing..."
git commit -m "feat: add React + Vite frontend (TaskBot AI)"

echo ""
echo "Done! You are now on branch: $BRANCH"
echo "To start dev server:"
echo "  cd $FRONTEND_DIR && npm install && npm run dev"
echo ""
echo "To push branch to remote:"
echo "  git push -u origin $BRANCH"
