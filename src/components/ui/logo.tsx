import React from 'react';
import Link from 'next/link';
import { cn } from '../../lib/utils';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className, variant = 'default', size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  const variantClasses = {
    default: 'text-primary',
    light: 'text-white',
    dark: 'text-gray-900'
  };

  return (
    <Link href="/" className={cn('font-bold flex items-center', variantClasses[variant], sizeClasses[size], className)}>
      <span className="mr-1">🌙</span>
      <span>MyHalal</span>
      <span className="text-green-600">Crypto</span>
    </Link>
  );
}