
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { 
  SignInButton, 
  SignUpButton, 
  SignedIn, 
  SignedOut, 
  useAuth 
} from '@clerk/nextjs';
import Link from 'next/link';

export default function Home() {
  const router = useRouter();
  const { isSignedIn, isLoaded } = useAuth();

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      router.push('/dashboard');
    }
  }, [isSignedIn, isLoaded, router]);

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-green-50 to-white dark:from-gray-900 dark:to-gray-800">
      <header className="flex justify-between items-center p-4 h-16 border-b">
        <div className="text-2xl font-bold text-green-600">MyHalal Crypto</div>
        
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
            <Link href="/dashboard" className="text-sm font-medium hover:text-green-600 transition-colors">
              Dashboard
            </Link>
          </SignedIn>
        </div>
      </header>
      
      <main className="flex-1 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 text-center">
          <h1 className="text-3xl font-bold mb-4">Welcome to MyHalal Crypto</h1>
          <p className="text-gray-500 dark:text-gray-400 mb-8">
            The world&apos;s first fully Shariah-compliant cryptocurrency platform.
          </p>
          
          <SignedOut>
            <div className="flex flex-col space-y-4">
              <SignInButton mode="modal">
                <button className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors">
                  Sign In
                </button>
              </SignInButton>
              
              <SignUpButton mode="modal">
                <button className="w-full py-3 px-4 bg-white hover:bg-gray-50 dark:bg-gray-700 dark:hover:bg-gray-600 text-gray-800 dark:text-white border border-gray-300 dark:border-gray-600 font-medium rounded-lg transition-colors">
                  Create Account
                </button>
              </SignUpButton>
            </div>
          </SignedOut>
          
          <SignedIn>
            <Link href="/dashboard">
              <button className="w-full py-3 px-4 bg-green-600 hover:bg-green-700 text-white font-medium rounded-lg transition-colors">
                Go to Dashboard
              </button>
            </Link>
          </SignedIn>
        </div>
      </main>
    </div>
  );
}
