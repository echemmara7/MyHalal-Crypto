#!/bin/bash

# Exit on error
set -e

# Load environment variables if .env exists
if [ -f .env ]; then
  source .env
fi

# Get commit message from user or use default
if [ -z "$1" ]; then
  COMMIT_MESSAGE="Update: Deploy latest changes to production"
else
  COMMIT_MESSAGE="$1"
fi

# Get tag version from user or use default
if [ -z "$2" ]; then
  # Auto-increment patch version
  LATEST_TAG=$(git describe --tags --abbrev=0 2>/dev/null || echo "v1.0.0")
  MAJOR=$(echo $LATEST_TAG | cut -d. -f1 | sed 's/v//')
  MINOR=$(echo $LATEST_TAG | cut -d. -f2)
  PATCH=$(echo $LATEST_TAG | cut -d. -f3)
  NEW_PATCH=$((PATCH + 1))
  NEW_TAG="v$MAJOR.$MINOR.$NEW_PATCH"
else
  NEW_TAG="$2"
fi

# Set deployment URL
DEPLOY_URL=${VERCEL_DEPLOY_URL:-"https://myhalal-crypto.vercel.app"}

echo "🚀 Starting deployment process..."

# Build the application
echo "🔨 Building application..."
npm run build || { echo "❌ Build failed"; exit 1; }

# Stage and commit changes
echo "📝 Committing changes with message: '$COMMIT_MESSAGE'"
git add .
git commit -m "$COMMIT_MESSAGE" || { echo "⚠️ No changes to commit or commit failed"; }

# Create a new tag
echo "🏷️ Creating new tag: $NEW_TAG"
git tag -a $NEW_TAG -m "Release $NEW_TAG" || { echo "⚠️ Tag creation failed, may already exist"; }

# Push changes and tags
echo "⬆️ Pushing to repository..."
git push origin main && git push origin --tags || { echo "❌ Push failed"; exit 1; }

# Deploy to Vercel
echo "🌐 Deploying to Vercel..."
npx vercel --prod || { echo "❌ Vercel deployment failed"; exit 1; }

echo "✅ Deployment complete! The application should now be available at $DEPLOY_URL"
echo "📊 View deployment status in the Vercel dashboard"