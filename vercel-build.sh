#!/bin/bash

# Exit on error
set -e

echo "Installing root dependencies..."
npm ci

echo "Installing Vite app dependencies..."
cd MyHalalToken
rm -rf node_modules package-lock.json
npm install

echo "Building Vite app..."
npm run build

echo "Build completed successfully!"