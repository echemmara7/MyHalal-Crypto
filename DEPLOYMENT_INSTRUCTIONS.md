# Deployment Instructions for MyHalal Crypto

This document provides detailed instructions for deploying the MyHalal Crypto platform to Vercel.

## Prerequisites

1. Git repository access with push permissions
2. Vercel CLI installed (`npm install -g vercel`)
3. Vercel account linked to your CLI (`vercel login`)
4. Project configured on Vercel

## Automated Deployment

The easiest way to deploy is using our automated deployment script:

```bash
# Deploy with default commit message and auto-incremented tag
npm run deploy

# Deploy with custom commit message
./deploy-to-vercel.sh "Your custom commit message"

# Deploy with custom commit message and specific tag
./deploy-to-vercel.sh "Your custom commit message" "v2.1.0"
```

## Manual Deployment Steps

If you prefer to deploy manually, follow these steps:

### 1. Build the Application

```bash
npm run build
```

### 2. Commit Changes

```bash
git add .
git commit -m "Your commit message"
```

### 3. Create a New Tag

```bash
# Replace X.Y.Z with your version number
git tag -a vX.Y.Z -m "Version X.Y.Z"
```

### 4. Push Changes and Tags

```bash
git push origin main
git push origin --tags
```

### 5. Deploy to Vercel

```bash
npx vercel --prod
```

## GitHub Actions Deployment

The repository is also configured with GitHub Actions for automated deployments when pushing to the main branch. The workflow is defined in `.github/workflows/deploy-vercel.yml`.

## Vercel Configuration

The project uses the following Vercel configuration (defined in `vercel.json`):

```json
{
  "version": 2,
  "buildCommand": "npm run build",
  "devCommand": "npm run dev",
  "installCommand": "npm install",
  "framework": "nextjs",
  "outputDirectory": ".next"
}
```

## Environment Variables

Ensure the following environment variables are configured in your Vercel project:

- `NEXT_PUBLIC_WALLET_CONNECT_ID` - WalletConnect Project ID
- `NEXT_PUBLIC_ALCHEMY_API_KEY` - Alchemy API Key
- `NEXT_PUBLIC_CONTRACT_ADDRESS` - MyHalal Token contract address
- `NEXT_PUBLIC_STAKING_ADDRESS` - Staking contract address
- `NEXT_PUBLIC_ZAKAT_ADDRESS` - Zakat calculator contract address

## Troubleshooting

### Deployment Failures

If deployment fails, check:

1. Vercel build logs for errors
2. Environment variables are correctly set
3. Build dependencies are properly installed

### Rollback Procedure

To rollback to a previous version:

```bash
# Identify the tag to rollback to
git tag

# Checkout that tag
git checkout v2.0.0

# Deploy from this tag
npx vercel --prod
```

## Post-Deployment Verification

After deployment, verify:

1. The application is accessible at https://myhalal-crypto.vercel.app
2. All features are working correctly
3. Wallet connections are functioning
4. Smart contract interactions are successful

## Contact

For deployment issues, contact the DevOps team.