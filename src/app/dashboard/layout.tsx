"use client";

import React from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';
import { useDemoWalletContext } from '../../contexts/DemoWalletContext';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { WelcomeModal } from '../../components/shared/WelcomeModal';

export default function DashboardLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useAuth();
  const { isConnected } = useDemoWalletContext();

  React.useEffect(() => {
    // If Clerk is loaded and user is not signed in, and wallet is not connected,
    // redirect to home page
    if (isLoaded && !isSignedIn && !isConnected) {
      router.push('/');
    }
  }, [isSignedIn, isConnected, isLoaded, router]);

  // Show nothing while checking authentication
  if (!isLoaded) {
    return null;
  }

  // If not authenticated with either Clerk or wallet, show nothing
  if (!isSignedIn && !isConnected) {
    return null;
  }

  return (
    <DashboardLayout>
      {children}
      <WelcomeModal />
    </DashboardLayout>
  );
}