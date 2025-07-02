# Migration Guide: Legacy to Modern Architecture

This guide helps developers migrate code from the legacy project structure to the new modern architecture.

## Overview of Changes

1. **Framework Upgrade**: Moving from Vite/React to Next.js App Router
2. **Directory Structure**: Reorganized from flat structure to feature-based modules
3. **TypeScript**: Added TypeScript for better type safety
4. **State Management**: Moved from direct imports to React Context
5. **Component Organization**: Reorganized UI components into a more modular structure

## Directory Mapping

| Legacy Path | New Path |
|-------------|----------|
| `/MyHalalToken/src/components/ui/*` | `/src/components/ui/*` |
| `/MyHalalToken/src/components/layout/*` | `/src/components/layout/*` |
| `/MyHalalToken/src/components/auth/*` | `/src/components/auth/*` |
| `/MyHalalToken/src/pages/*` | `/src/app/*` |
| `/MyHalalToken/src/services/web3Service.js` | `/src/services/web3Service.ts` |
| `/MyHalalToken/src/contracts/*` | `/src/abi/*` |
| `/MyHalalToken/src/lib/utils.js` | `/src/lib/utils.ts` |
| `/MyHalalToken/src/styles/*` | `/src/styles/*` |

## Step-by-Step Migration

### 1. Component Migration

When migrating a component:

```javascript
// Old: /MyHalalToken/src/components/ui/button.jsx
import React from 'react';

export function Button({ children, ...props }) {
  return <button {...props}>{children}</button>;
}
```

```typescript
// New: /src/components/ui/button.tsx
import React from 'react';
import { cn } from '../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost';
  size?: 'default' | 'sm' | 'lg';
}

export function Button({ 
  children, 
  className, 
  variant = 'default', 
  size = 'default', 
  ...props 
}: ButtonProps) {
  return (
    <button 
      className={cn(
        'button-base-styles',
        variantStyles[variant],
        sizeStyles[size],
        className
      )} 
      {...props}
    >
      {children}
    </button>
  );
}
```

### 2. Page Migration

When migrating a page:

```javascript
// Old: /MyHalalToken/src/pages/DashboardPage.jsx
import React from 'react';

export default function DashboardPage() {
  return <div>Dashboard</div>;
}
```

```typescript
// New: /src/app/dashboard/page.tsx
import React from 'react';
import { Metadata } from 'next';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { PortfolioOverview } from '../../features/dashboard/components/PortfolioOverview';

export const metadata: Metadata = {
  title: 'Dashboard | MyHalal Crypto',
  description: 'Your personal dashboard for managing halal crypto assets',
};

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <PortfolioOverview />
    </DashboardLayout>
  );
}
```

### 3. Service Migration

When migrating a service:

```javascript
// Old: /MyHalalToken/src/services/web3Service.js
import { ethers } from 'ethers';

class Web3Service {
  // ...
}

export default new Web3Service();
```

```typescript
// New: /src/services/web3Service.ts
import { ethers } from 'ethers';
import { SupportedChainId } from '../config/networks';

class Web3Service {
  provider: ethers.BrowserProvider | null = null;
  // Type all properties and methods
  // ...
}

export default new Web3Service();
```

### 4. Hook Migration

When creating a hook from service methods:

```javascript
// Old: Direct service usage in component
import web3Service from '../services/web3Service';

function Component() {
  const [balance, setBalance] = useState('0');
  
  useEffect(() => {
    async function fetchBalance() {
      const bal = await web3Service.getTokenBalance();
      setBalance(bal);
    }
    fetchBalance();
  }, []);
}
```

```typescript
// New: Custom hook
// /src/hooks/useTokenBalance.ts
import { useState, useEffect } from 'react';
import { useWallet } from './useWallet';
import { ethers } from 'ethers';

export function useTokenBalance(tokenAddress?: string) {
  const { wallet, provider } = useWallet();
  const [balance, setBalance] = useState('0');
  const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    // Implementation
  }, [wallet.address, tokenAddress]);
  
  return { balance, isLoading };
}
```

### 5. Context Migration

When migrating global state to context:

```javascript
// Old: Global variables or prop drilling
const isConnected = true;
const walletAddress = '0x...';

// Pass down through props
<Component isConnected={isConnected} walletAddress={walletAddress} />
```

```typescript
// New: Context Provider
// /src/contexts/WalletContext.tsx
import React, { createContext, useContext, useState } from 'react';

const WalletContext = createContext(undefined);

export function WalletProvider({ children }) {
  const [wallet, setWallet] = useState({
    address: '',
    isConnected: false,
  });
  
  // Methods
  
  return (
    <WalletContext.Provider value={{ wallet, connect, disconnect }}>
      {children}
    </WalletContext.Provider>
  );
}

// In component
function Component() {
  const { wallet } = useContext(WalletContext);
  // Use wallet.address, wallet.isConnected
}
```

## Testing the Migration

1. Start by migrating core utilities and services
2. Then migrate shared components
3. Create the new app structure with layout components
4. Migrate feature components one by one
5. Test each feature after migration

## Common Issues

1. **Import Paths**: Update all import paths to match the new structure
2. **TypeScript Errors**: Add proper types to all components and functions
3. **Context Usage**: Replace direct imports with context hooks
4. **Next.js Specifics**: Adapt to Next.js App Router conventions

## Recommended Migration Order

1. Core utilities (`/src/lib/utils.ts`)
2. Types (`/src/types/*`)
3. Configuration (`/src/config/*`)
4. UI components (`/src/components/ui/*`)
5. Services (`/src/services/*`)
6. Hooks (`/src/hooks/*`)
7. Contexts (`/src/contexts/*`)
8. Layout components (`/src/components/layout/*`)
9. Feature components (`/src/features/*`)
10. Pages (`/src/app/*`)