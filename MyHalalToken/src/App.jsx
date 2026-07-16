import React from 'react';
import { BrowserRouter as Router, Route, Routes, useNavigate } from 'react-router-dom';
import { ClerkProvider, SignedIn, SignedOut } from '@clerk/clerk-react';
import AuthWrapper from '@/components/auth/AuthWrapper';

import { Toaster } from '@/components/ui/toaster';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HomePage from '@/pages/HomePage';
import DashboardPage from '@/pages/DashboardPage';
import ModernDashboardPage from '@/pages/ModernDashboardPage';
import PortfolioPage from '@/pages/PortfolioPage';
import TradePage from '@/pages/TradePage';
import TradeDetailPage from '@/pages/TradeDetailPage';
import FatwaDetailPage from '@/pages/FatwaDetailPage';
import ZakatCalculatorPage from '@/pages/ZakatCalculatorPage';
import HalalAssetsPage from '@/pages/HalalAssetsPage';
import StakingPage from '@/pages/StakingPage';
import EnhancedStakingPage from '@/pages/EnhancedStakingPage';
import NftMarketplacePage from '@/pages/NftMarketplacePage';
import EnhancedNftMarketplacePage from '@/pages/EnhancedNftMarketplacePage';
import ComplianceDashboardPage from '@/pages/ComplianceDashboardPage';
import EducationalHubPage from '@/pages/EducationalHubPage';
import PartnershipsPage from '@/pages/PartnershipsPage';

import LoginPage from '@/pages/auth/LoginPage';
import SignUpPage from '@/pages/auth/SignUpPage';

import AboutUsPage from '@/pages/company/AboutUsPage';
import CareersPage from '@/pages/company/CareersPage';
import PressPage from '@/pages/company/PressPage';
import BlogPage from '@/pages/company/BlogPage';

import HelpCenterPage from '@/pages/support/HelpCenterPage';
import ContactUsPage from '@/pages/support/ContactUsPage';
import FAQPage from '@/pages/support/FAQPage';
import ApiStatusPage from '@/pages/support/ApiStatusPage';

import PrivacyPolicyPage from '@/pages/legal/PrivacyPolicyPage';
import TermsOfServicePage from '@/pages/legal/TermsOfServicePage';
import CookiePolicyPage from '@/pages/legal/CookiePolicyPage';
import DisclaimerPage from '@/pages/legal/DisclaimerPage';
import { ThemeProvider } from '@/components/theme-provider';

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || "pk_test_cmVmaW5lZC1nbGlkZXItNi5jbGVyay5hY2NvdW50cy5kZXYk";

if (!PUBLISHABLE_KEY) {
  throw new Error("Missing Publishable Key from App.jsx");
}

// Only used for truly protected content, not navigation
const ProtectedContent = ({ children, fallback }) => {
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>{fallback || null}</SignedOut>
    </>
  );
};

function AppContent() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="myhalal-ui-theme">
      <div className="flex flex-col min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            
            <Route path="/dashboard" element={<ModernDashboardPage />} />
            <Route path="/modern-dashboard" element={<ModernDashboardPage />} />
            <Route path="/dashboard-demo" element={<ModernDashboardPage />} />
            <Route path="/portfolio" element={<ModernDashboardPage />} />
            <Route path="/trade" element={<ModernDashboardPage />} />
            <Route path="/trade/:symbol" element={<TradeDetailPage />} />
            
            <Route path="/halal-assets" element={<ModernDashboardPage />} />
            <Route path="/staking" element={<EnhancedStakingPage />} />
            <Route path="/nft-marketplace" element={<EnhancedNftMarketplacePage />} />
            <Route path="/compliance-dashboard" element={<ModernDashboardPage />} />
            <Route path="/education" element={<ModernDashboardPage />} />
            <Route path="/partnerships" element={<ModernDashboardPage />} />
            <Route path="/fatwa" element={<ModernDashboardPage />} />
            <Route path="/fatwa/:slug" element={<FatwaDetailPage />} />
            <Route path="/zakat" element={<ZakatCalculatorPage />} />
            <Route path="/settings" element={<ModernDashboardPage />} />
            
            <Route path="/company/about-us" element={<AboutUsPage />} />
            <Route path="/company/careers" element={<CareersPage />} />
            <Route path="/company/press" element={<PressPage />} />
            <Route path="/company/blog" element={<BlogPage />} />

            <Route path="/support/help-center" element={<HelpCenterPage />} />
            <Route path="/support/contact-us" element={<ContactUsPage />} />
            <Route path="/support/faq" element={<FAQPage />} />
            <Route path="/support/api-status" element={<ApiStatusPage />} />

            <Route path="/legal/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/legal/terms-of-service" element={<TermsOfServicePage />} />
            <Route path="/legal/cookie-policy" element={<CookiePolicyPage />} />
            <Route path="/legal/disclaimer" element={<DisclaimerPage />} />
          </Routes>
        </main>
        <Footer />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}

function App() {
  const ClerkWithRouter = () => {
    const navigate = useNavigate();
    return (
      <ClerkProvider
        publishableKey={PUBLISHABLE_KEY}
        navigate={(to) => navigate(to)}
        appearance={{
          layout: {
            termsUrl: "/legal/terms-of-service",
            privacyUrl: "/legal/privacy-policy"
          }
        }}
        signInUrl="/login"
        signUpUrl="/signup"
        // Disable automatic redirects
        afterSignInUrl="/dashboard"
        afterSignUpUrl="/dashboard"
      >
        <AuthWrapper>
          <AppContent />
        </AuthWrapper>
      </ClerkProvider>
    );
  };

  return (
    <Router>
      <ClerkWithRouter />
    </Router>
  );
}

export default App;