# Fix npm "Exit prior to config file resolving" Error

This error indicates npm's configuration is corrupted.

## Quick Fix Options

### Option 1: Reinstall npm

```bash
# Using Node.js installer
# Download and reinstall Node.js from nodejs.org
# This will reinstall npm cleanly
```

### Option 2: Use npx instead

```bash
# npx often works when npm doesn't
npx npm install
npx npm run dev
```

### Option 3: Use yarn instead

```bash
# Install yarn globally
npm install -g yarn

# Or use corepack (comes with Node.js 16+)
corepack enable
corepack prepare yarn@stable --activate

# Then use yarn
yarn install
yarn dev
```

### Option 4: Manual npm fix

```bash
# Delete npm cache and config
rm -rf ~/.npm
rm -rf ~/AppData/Roaming/npm
rm -rf ~/AppData/Roaming/npm-cache

# Reinstall npm
npm install -g npm@latest
```

## Recommended: Use yarn

Since npm is having issues, yarn is a good alternative:

```bash
# Enable corepack (built into Node.js)
corepack enable

# Install dependencies
yarn install

# Run dev server
yarn dev

# Run tests
yarn test
```

All npm commands work with yarn:
- `npm install` → `yarn install` or just `yarn`
- `npm run dev` → `yarn dev`
- `npm test` → `yarn test`
- `npm run build` → `yarn build`
