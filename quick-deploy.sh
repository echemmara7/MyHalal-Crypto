#!/bin/bash

# Quick deployment script for MyHalal Crypto
set -e

# Configuration
COMMIT_MSG=${1:-"Update: Quick deployment"}
DEPLOY_URL="https://myhalal-crypto.vercel.app"

echo "🚀 Deploying..."

# Build
npm run build || { echo "❌ Build failed"; exit 1; }

# Commit if changes exist
if [ -n "$(git status --porcelain)" ]; then
  git add .
  git commit -m "$COMMIT_MSG" || { echo "❌ Commit failed"; exit 1; }
  git push origin main || { echo "❌ Push failed"; exit 1; }
fi

# Tag with auto-incremented version
LATEST_TAG=$(git describe --tags --abbrev=0 2>/dev/null || echo "v1.0.0")
VERSION=($(echo ${LATEST_TAG#v} | tr '.' ' '))
NEW_TAG="v${VERSION[0]}.${VERSION[1]}.$((VERSION[2] + 1))"

# Create and push tag
git tag -a $NEW_TAG -m "Release $NEW_TAG" 2>/dev/null || true
git push origin --tags || { echo "❌ Tag push failed"; exit 1; }

# Deploy
npx vercel --prod || { echo "❌ Vercel deployment failed"; exit 1; }

echo "✅ Deployed to $DEPLOY_URL"