#!/usr/bin/env node

/**
 * Script to deploy to Vercel
 * Usage: node scripts/deploy-vercel.js
 */

const { execSync } = require('child_process');
const path = require('path');

// Colors for console output
const colors = {
  reset: '\x1b[0m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  red: '\x1b[31m'
};

console.log(`${colors.blue}Starting Vercel deployment...${colors.reset}`);

try {
  // Check if Vercel CLI is installed
  try {
    execSync('vercel --version', { stdio: 'ignore' });
  } catch (error) {
    console.log(`${colors.yellow}Vercel CLI not found. Installing...${colors.reset}`);
    execSync('npm install -g vercel', { stdio: 'inherit' });
  }

  // Build the project
  console.log(`${colors.blue}Building project...${colors.reset}`);
  execSync('npm run build', { stdio: 'inherit' });

  // Deploy to Vercel
  console.log(`${colors.blue}Deploying to Vercel...${colors.reset}`);
  execSync('vercel --prod', { stdio: 'inherit' });

  console.log(`${colors.green}Deployment successful!${colors.reset}`);
  console.log(`${colors.green}Visit your site at: https://myhalal-crypto.vercel.app${colors.reset}`);
} catch (error) {
  console.error(`${colors.red}Deployment failed:${colors.reset}`, error.message);
  process.exit(1);
}