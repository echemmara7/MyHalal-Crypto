#!/usr/bin/env node

/**
 * CI/CD Deployment Script for MyHalal Crypto
 * 
 * This script can be used in CI/CD pipelines to automate the deployment process.
 * It handles version tagging and Vercel deployment.
 * 
 * Usage:
 *   node ci-deploy.js [version] [--skip-build] [--skip-tag]
 * 
 * If version is not provided, it will auto-increment the patch version.
 */

const { execSync } = require('child_process');
const fs = require('fs');

// Parse arguments
const args = process.argv.slice(2);
const skipBuild = args.includes('--skip-build');
const skipTag = args.includes('--skip-tag');

// Get version (first non-flag argument)
let versionArg = args.find(arg => !arg.startsWith('--'));

// Configuration
const VERCEL_PROJECT = process.env.VERCEL_PROJECT || 'myhalal-crypto';
const DEPLOY_URL = process.env.VERCEL_DEPLOY_URL || 'https://myhalal-crypto.vercel.app';

// Helper function to execute commands safely
function safeExec(command, options = {}) {
  try {
    return execSync(command, { ...options, encoding: 'utf8' });
  } catch (error) {
    console.error(`Command failed: ${command}`);
    console.error(error.message);
    if (!options.ignoreError) {
      process.exit(1);
    }
    return null;
  }
}

// Get version from command line or auto-increment
let newVersion;
try {
  if (!skipTag) {
    // Try to get the latest tag
    const latestTag = safeExec('git describe --tags --abbrev=0', { ignoreError: true })?.trim() || 'v1.0.0';
    console.log(`Current version: ${latestTag}`);
    
    if (versionArg) {
      // Use provided version
      newVersion = versionArg;
    } else {
      // Auto-increment patch version
      const versionParts = latestTag.replace('v', '').split('.');
      const major = parseInt(versionParts[0]);
      const minor = parseInt(versionParts[1]);
      const patch = parseInt(versionParts[2]) + 1;
      newVersion = `v${major}.${minor}.${patch}`;
    }
    console.log(`Deploying version: ${newVersion}`);
  }
} catch (error) {
  // No tags found, start with v1.0.0
  newVersion = versionArg || 'v1.0.0';
  console.log(`Starting with version: ${newVersion}`);
}

// Main deployment process
try {
  // Build the application if not skipped
  if (!skipBuild) {
    console.log('🔨 Building application...');
    safeExec('npm run build');
  }

  // Create and push tag if not skipped
  if (!skipTag && newVersion) {
    try {
      // Create tag
      console.log(`🏷️ Creating tag: ${newVersion}`);
      safeExec(`git tag -a ${newVersion} -m "Release ${newVersion}"`);
      
      // Push tag
      console.log('⬆️ Pushing tags to repository...');
      safeExec('git push origin --tags');
    } catch (tagError) {
      console.warn(`⚠️ Warning: Tag operation failed, continuing with deployment: ${tagError.message}`);
    }
  }
  
  // Deploy to Vercel
  console.log('🌐 Deploying to Vercel...');
  safeExec('npx vercel --prod', { stdio: 'inherit' });
  
  console.log(`\n✅ Deployment successful!`);
  console.log(`🌐 Your application is now available at: ${DEPLOY_URL}`);
} catch (error) {
  console.error('❌ Deployment failed:', error.message);
  process.exit(1);
}