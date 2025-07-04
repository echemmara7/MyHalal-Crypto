import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '../ui/button';
import { ThemeToggle } from '../ui/theme-toggle';
import { Logo } from '../ui/logo';
import { Menu, X, Bell } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';
import { MobileNav } from './MobileNav';
import { UserProfile } from '../auth/UserProfile';
import { useDemoWalletContext } from '../../contexts/DemoWalletContext';

export function Navbar() {
  const pathname = usePathname();
  const { isConnected } = useDemoWalletContext();
  const [isScrolled, setIsScrolled] = React.useState(false);

  // Update scroll state
  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Navigation items
  const navItems = [
    { name: 'Dashboard', href: '/dashboard' },
    { name: 'Staking', href: '/staking' },
    { name: 'Swap', href: '/swap' },
    { name: 'NFTs', href: '/nft' },
    { name: 'Zakat', href: '/zakat' },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-40 transition-all ${
        isScrolled ? 'bg-background/95 backdrop-blur-sm border-b' : 'bg-background'
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-6 md:gap-8">
          <Link href="/" className="hidden md:block">
            <Logo />
          </Link>
          
          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="pr-0">
              <MobileNav />
            </SheetContent>
          </Sheet>
          
          {/* Desktop navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-primary ${
                  pathname === item.href
                    ? 'text-primary'
                    : 'text-muted-foreground'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>
        </div>
        
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary" />
          </Button>
          <ThemeToggle />
          <UserProfile />
        </div>
      </div>
    </header>
  );
}