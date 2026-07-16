#!/usr/bin/env node

/**
 * Direct deployment script using Vercel API
 * Usage: VERCEL_TOKEN=your_token node direct-deploy.js
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// Configuration
const projectName = 'myhalal-crypto';
const teamId = process.env.VERCEL_TEAM_ID || '';
const token = process.env.VERCEL_TOKEN;

if (!token) {
  console.error('Error: VERCEL_TOKEN environment variable is required');
  process.exit(1);
}

// Create deployment payload
const payload = JSON.stringify({
  name: projectName,
  gitSource: {
    type: 'github',
    repo: 'echemmara7/MyHalal-Crypto',
    ref: 'main'
  },
  target: 'production'
});

// API request options
const options = {
  hostname: 'api.vercel.com',
  path: teamId ? `/v13/deployments?teamId=${teamId}` : '/v13/deployments',
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`,
    'Content-Length': Buffer.byteLength(payload)
  }
};

// Make the request
const req = https.request(options, (res) => {
  let data = '';
  
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    if (res.statusCode >= 200 && res.statusCode < 300) {
      const response = JSON.parse(data);
      console.log('Deployment initiated successfully!');
      console.log(`Deployment URL: ${response.url}`);
    } else {
      console.error(`Error: ${res.statusCode}`);
      console.error(data);
    }
  });
});

req.on('error', (e) => {
  console.error(`Request error: ${e.message}`);
});

// Send the request
req.write(payload);
req.end();

console.log('Deployment request sent. Please wait...');