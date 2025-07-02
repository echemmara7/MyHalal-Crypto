import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '../ui/logo';
import {
  LayoutDashboard,
  Wallet,
  Repeat,
  Image,
  BarChart3,
  Calculator,
  Vote,
  FileText,
  Settings,
  HelpCircle,
  Shield,
} from 'lucide-react';
import { cn } from '../../lib/utils';

export function Sidebar() {
  const pathname = usePathname();

  const mainNavItems = [
    {
      name: 'Dashboard',
      href: '/dashboard',
      icon: <LayoutDashboard className="h-5 w-5" />,
    },
    {
      name: 'Wallet',
      href: '/wallet',
      icon: <Wallet className="h-5 w-5" />,
    },
    {
      name: 'Swap',
      href: '/swap',
      icon: <Repeat className="h-5 w-5" />,
    },
    {
      name: 'Staking',
      href: '/staking',
      icon: <BarChart3 className="h-5 w-5" />,
    },
    {
      name: 'NFT Marketplace',
      href: '/nft',
      icon: <Image className="h-5 w-5" />,
    },
    {
      name: 'Zakat Calculator',
      href: '/zakat',
      icon: <Calculator className="h-5 w-5" />,
    },
  ];

  const secondaryNavItems = [
    {
      name: 'Governance',
      href: '/governance',
      icon: <Vote className="h-5 w-5" />,
    },
    {
      name: 'Compliance',
      href: '/compliance',
      icon: <Shield className="h-5 w-5" />,
    },
    {
      name: 'Documentation',
      href: '/docs',
      icon: <FileText className="h-5 w-5" />,
    },
    {
      name: 'Settings',
      href: '/settings',
      icon: <Settings className="h-5 w-5" />,
    },
    {
      name: 'Help',
      href: '/help',
      icon: <HelpCircle className="h-5 w-5" />,
    },
  ];

  return (
    <aside className="fixed left-0 top-0 z-30 hidden h-screen w-64 border-r bg-background pt-16 md:block">
      <div className="flex h-full flex-col gap-4 px-4 py-6">
        <div className="flex items-center px-2">
          <Logo />
        </div>
        
        <div className="space-y-6">
          <nav className="flex flex-col gap-1">
            <p className="px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Main
            </p>
            {mainNavItems.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                isActive={pathname === item.href}
              />
            ))}
          </nav>
          
          <nav className="flex flex-col gap-1">
            <p className="px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Other
            </p>
            {secondaryNavItems.map((item) => (
              <NavItem
                key={item.href}
                item={item}
                isActive={pathname === item.href}
              />
            ))}
          </nav>
        </div>
        
        <div className="mt-auto">
          <div className="rounded-lg bg-primary/10 p-4">
            <p className="text-sm font-medium">Need help?</p>
            <p className="text-xs text-muted-foreground mt-1">
              Check our documentation or contact support
            </p>
            <Link
              href="/support"
              className="mt-3 inline-flex text-xs font-medium text-primary"
            >
              Get Support
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}

interface NavItemProps {
  item: {
    name: string;
    href: string;
    icon: React.ReactNode;
  };
  isActive: boolean;
}

function NavItem({ item, isActive }: NavItemProps) {
  return (
    <Link
      href={item.href}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
        isActive
          ? 'bg-primary/10 text-primary'
          : 'text-muted-foreground hover:bg-primary/5 hover:text-foreground'
      )}
    >
      {item.icon}
      {item.name}
    </Link>
  );
}