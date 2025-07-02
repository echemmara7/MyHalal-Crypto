# Vercel Deployment Guide

This project is configured to deploy to Vercel at https://myhalal-crypto.vercel.app

## Deployment Configuration

- **Build Command**: `npm run vercel-build`
- **Output Directory**: `MyHalalToken/dist`
- **Framework**: Vite

## Environment Variables

The following environment variables should be set in your Vercel project settings:

- `VITE_APP_ENV` - Set to `production` for production deployments

## Deployment Methods

### GitHub Integration

The project is configured to deploy automatically when changes are pushed to the main branch using GitHub Actions.

### Manual Deployment

To deploy manually:

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` from the project root
3. For production: `vercel --prod`

## Troubleshooting

If you encounter issues with deployment:

1. Check Vercel build logs for errors
2. Verify environment variables are set correctly
3. Ensure all dependencies are properly installed