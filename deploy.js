#!/usr/bin/env node

/**
 * Unified Deployment Script for MyHalal Crypto
 * Handles build, commit, tag, push, and deploy to Vercel
 */

const { execSync } = require('child_process');
const fs = require('fs');

// Parse arguments
const args = process.argv.slice(2);
const options = {
  message: getArgValue(['--message', '-m']),
  version: getArgValue(['--version', '-v']),
  skipBuild: args.includes('--skip-build'),
  skipCommit: args.includes('--skip-commit'),
  skipTag: args.includes('--skip-tag'),
  skipPush: args.includes('--skip-push'),
  quick: args.includes('--quick'),
  help: args.includes('--help') || args.includes('-h')
};

// Configuration
const config = {
  deployUrl: 'https://myhalal-crypto.vercel.app',
  branch: 'main',
  defaultMessage: 'Update: Deploy latest changes to production'
};

// Show help
if (options.help) {
  console.log(`
Usage: node deploy.js [options]

Options:
  --message, -m     Commit message
  --version, -v     Version tag (e.g., v2.1.0)
  --skip-build      Skip the build step
  --skip-commit     Skip the commit step
  --skip-tag        Skip the tag creation step
  --skip-push       Skip the push step
  --quick           Quick mode (minimal output)
  --help, -h        Show help
  `);
  process.exit(0);
}

// Helper functions
function getArgValue(flags) {
  for (const flag of flags) {
    const index = args.indexOf(flag);
    if (index !== -1 && index < args.length - 1) return args[index + 1];
  }
  return null;
}

function exec(command, ignoreError = false) {
  try {
    return execSync(command, { encoding: 'utf8' });
  } catch (error) {
    if (!ignoreError) {
      console.error(`❌ Command failed: ${command}`);
      process.exit(1);
    }
    return null;
  }
}

function log(message, emoji = '') {
  if (!options.quick || emoji === '❌') console.log(`${emoji} ${message}`);
}

// Get commit message
const commitMessage = options.message || config.defaultMessage;

// Get version
let newVersion;
if (!options.skipTag) {
  const latestTag = exec('git describe --tags --abbrev=0', true)?.trim() || 'v1.0.0';
  if (!options.quick) log(`Current version: ${latestTag}`, 'ℹ️');
  
  if (options.version) {
    newVersion = options.version;
  } else {
    // Auto-increment patch version
    const parts = latestTag.replace('v', '').split('.');
    newVersion = `v${parts[0]}.${parts[1]}.${parseInt(parts[2]) + 1}`;
  }
  if (!options.quick) log(`New version: ${newVersion}`, '🏷️');
}

// Main deployment process
log('Starting deployment...', '🚀');

// Build
if (!options.skipBuild) {
  log('Building...', '🔨');
  exec('npm run build');
}

// Commit - stagger commit changes
if (!options.skipCommit) {
  const statusOutput = exec('git status --porcelain', true);
  const changedFiles = statusOutput ? statusOutput.trim().split('\n').filter(line => line) : [];
  if (changedFiles.length > 0) {
    log(`Found ${changedFiles.length} changed files. Committing individually...`, '📝');
    for (const line of changedFiles) {
      // line format: XY filename, e.g. " M src/index.js"
      const filePath = line.slice(3).trim();
      log(`Committing file: ${filePath}`, '📝');
      exec(`git add "${filePath}"`);
      const commitMsg = `${commitMessage} - ${filePath}`;
      exec(`git commit -m "${commitMsg}"`);
    }
  } else {
    log('No changes to commit', '⚠️');
  }
}

// Tag
if (!options.skipTag && newVersion) {
  log(`Creating tag: ${newVersion}`, '🏷️');
  exec(`git tag -a ${newVersion} -m "Release ${newVersion}"`, true);
}

// Pull before push
log('Pulling latest changes from remote...', '⬇️');
exec(`git pull origin ${config.branch}`, true);

// Push
if (!options.skipPush) {
  log('Pushing to repository...', '⬆️');
  exec(`git push origin ${config.branch}`, true);
  if (!options.skipTag) exec('git push origin --tags', true);
}

// Deploy
log('Deploying to Vercel...', '🌐');
exec('npx vercel --prod', { stdio: 'inherit' });

log(`Deployment complete! Available at ${config.deployUrl}`, '✅');