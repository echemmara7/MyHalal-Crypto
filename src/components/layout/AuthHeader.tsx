"use client";

import React from 'react';
import { 
  SignInButton, 
  SignUpButton, 
  SignedIn, 
  SignedOut, 
  UserButton 
} from '@clerk/nextjs';
import { Logo } from '../ui/logo';
import Link from 'next/link';

export function AuthHeader() {
  return (
    <header className="flex justify-between items-center p-4 h-16 border-b">
      <Link href="/" className="flex items-center">
        <Logo />
      </Link>
      
      <div className="flex items-center gap-4">
        <SignedOut>
          <SignInButton mode="modal">
            <button className="text-sm font-medium hover:text-green-600 transition-colors">
              Sign In
            </button>
          </SignInButton>
          
          <SignUpButton mode="modal">
            <button className="bg-green-600 hover:bg-green-700 text-white rounded-lg font-medium text-sm px-4 py-2 transition-colors">
              Sign Up
            </button>
          </SignUpButton>
        </SignedOut>
        
        <SignedIn>
          <UserButton 
            afterSignOutUrl="/"
            appearance={{
              elements: {
                userButtonAvatarBox: "h-8 w-8",
              }
            }}
          />
        </SignedIn>
      </div>
    </header>
  );
}