#!/bin/bash

# Build the application
echo "Building the application..."
npm run build

# Commit changes
echo "Committing changes..."
git add .
git commit -m "Refactor: Upgrade project structure to production-ready DeFi architecture"

# Create a new tag
echo "Creating new tag v2.0.0..."
git tag -a v2.0.0 -m "Version 2.0.0 - Modern DeFi Architecture"

# Push changes and tags
echo "Pushing to repository..."
git push origin main
git push origin --tags

# Deploy to Vercel
echo "Deploying to Vercel..."
npx vercel --prod

echo "Deployment complete! The application should now be available at https://myhalal-crypto.vercel.app"