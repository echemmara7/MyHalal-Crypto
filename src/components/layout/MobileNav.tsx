"use client"

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '../../lib/utils';

interface MobileNavProps {
  onClose?: () => void;
}

export function MobileNav({ onClose }: MobileNavProps) {
  const pathname = usePathname();
  
  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/dashboard', label: 'Dashboard' },
    { href: '/staking', label: 'Staking' },
    { href: '/trade', label: 'Trade' },
    { href: '/zakat-calculator', label: 'Zakat Calculator' },
    { href: '/governance', label: 'Governance' },
  ];

  return (
    <div className="flex flex-col space-y-4 p-4">
      {navItems.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "text-lg font-medium transition-colors hover:text-primary",
            pathname === item.href
              ? "text-primary"
              : "text-muted-foreground"
          )}
          onClick={onClose}
        >
          {item.label}
        </Link>
      ))}
    </div>
  );
}