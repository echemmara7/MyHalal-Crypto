"use client";

import React from 'react';
import { useUser } from '@clerk/nextjs';
import { UserProfile } from '@clerk/nextjs';

export default function ProfilePage() {
  const { isSignedIn, user } = useUser();

  if (!isSignedIn) {
    return (
      <div className="p-8">
        <h1 className="text-2xl font-bold mb-4">Profile</h1>
        <p>Please sign in to view your profile.</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">My Profile</h1>
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
        <UserProfile 
          appearance={{
            elements: {
              rootBox: "mx-auto max-w-3xl",
              card: "shadow-none p-0",
              navbar: "hidden",
              navbarMobileMenuButton: "hidden",
              headerTitle: "text-2xl font-bold",
              headerSubtitle: "text-gray-500 dark:text-gray-400",
              formButtonPrimary: "bg-green-600 hover:bg-green-700 text-white",
              formButtonReset: "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300",
              profileSectionPrimaryButton: "bg-green-600 hover:bg-green-700 text-white",
              profileSectionSecondaryButton: "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300",
            }
          }}
        />
      </div>
    </div>
  );
}