# MyHalal Crypto Deployment Options

This document outlines all available deployment options for the MyHalal Crypto platform.

## 1. Unified Deployment Script

The recommended way to deploy using our unified deployment script:

```bash
# Standard deployment with default settings
npm run deploy

# Quick deployment with minimal output
npm run deploy:quick

# With custom commit message
node deploy.js --message "Your commit message"

# With specific version tag
node deploy.js --version "v2.1.0"

# Skip specific steps
node deploy.js --skip-build --skip-tag

# Show all options
node deploy.js --help
```

This script handles:
- Building the application
- Committing changes
- Creating and incrementing version tags
- Pushing to the repository
- Deploying to Vercel

Configuration options can be set in `.env.deploy` file.

## 2. Legacy Standard Deployment

The legacy deployment process using our original deployment script:

```bash
# With default commit message and auto-incremented tag
npm run deploy:legacy

# With custom commit message
./deploy-to-vercel.sh "Your commit message"

# With custom commit message and specific tag
./deploy-to-vercel.sh "Your commit message" "v2.1.0"
```

## 3. Quick Deployment

For rapid deployments with minimal configuration:

```bash
./quick-deploy.sh "Optional commit message"
```

This script:
- Builds the application
- Commits all changes
- Auto-increments the patch version
- Pushes changes and tags
- Deploys to Vercel

## 4. CI/CD Deployment

For use in continuous integration pipelines:

```bash
npm run ci-deploy
# or
node ci-deploy.js "v2.1.0"
# or with options
node ci-deploy.js --skip-build --skip-tag
```

This script:
- Creates and pushes version tags
- Deploys to Vercel
- Can be integrated with GitHub Actions, Jenkins, etc.

## 4. GitHub Actions Deployment

Automatic deployment via GitHub Actions when pushing to the main branch.
Configuration is in `.github/workflows/deploy-vercel.yml`.

## 5. Manual Deployment

Step-by-step manual deployment process:

1. Build the application: `npm run build`
2. Commit changes: `git add . && git commit -m "Your message"`
3. Create tag: `git tag -a v2.1.0 -m "Version 2.1.0"`
4. Push changes: `git push origin main && git push origin --tags`
5. Deploy to Vercel: `npx vercel --prod`

## Deployment URL

All deployment methods will deploy to:
https://myhalal-crypto.vercel.app

## Environment Variables

Ensure these environment variables are set in your Vercel project:
- `NEXT_PUBLIC_WALLET_CONNECT_ID`
- `NEXT_PUBLIC_ALCHEMY_API_KEY`
- `NEXT_PUBLIC_CONTRACT_ADDRESS`
- `NEXT_PUBLIC_STAKING_ADDRESS`
- `NEXT_PUBLIC_ZAKAT_ADDRESS`

## Troubleshooting

If deployment fails:
1. Check Vercel build logs
2. Verify environment variables
3. Ensure all dependencies are installed
4. Check for build errors in the console

For detailed deployment instructions, see [DEPLOYMENT_INSTRUCTIONS.md](./DEPLOYMENT_INSTRUCTIONS.md).