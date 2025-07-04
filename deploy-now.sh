#!/bin/bash
# Ultra-minimal deployment script
set -e

# Build
npm run build

# Commit and push
git add .
git commit -m "Deploy: $(date +%Y-%m-%d)" || true
git push origin main || true

# Auto-increment tag
TAG=$(git describe --tags --abbrev=0 2>/dev/null || echo "v1.0.0")
V=($(echo ${TAG#v} | tr '.' ' '))
NEW_TAG="v${V[0]}.${V[1]}.$((V[2] + 1))"
git tag -a $NEW_TAG -m "Release $NEW_TAG" 2>/dev/null || true
git push origin --tags || true

# Deploy
npx vercel --prod

echo "✅ Deployed to https://myhalal-crypto.vercel.app"