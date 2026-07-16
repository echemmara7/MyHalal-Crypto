import Link from 'next/link';
import { SignOutButton } from "@clerk/nextjs";

export default function SignOutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-center">
        <div className="mb-6">
          {/* Logo */}
          <div className="h-20 w-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-green-600 dark:text-green-400 text-2xl font-bold">MH</span>
          </div>
          <h1 className="text-3xl font-bold mb-2">Sign Out</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">Are you sure you want to sign out?</p>
        </div>
        
        <div className="flex flex-col space-y-4">
          <SignOutButton>
            <button className="w-full py-3 px-4 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors">
              Sign Out
            </button>
          </SignOutButton>
          
          <Link href="/">
            <button className="w-full py-3 px-4 bg-gray-100 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white font-medium rounded-lg transition-colors">
              Cancel
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
