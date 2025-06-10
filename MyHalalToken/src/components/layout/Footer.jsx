
import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Facebook, Twitter, Linkedin, Instagram, BookOpen, Users } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: <Facebook className="h-5 w-5" />, href: '#', label: 'Facebook' },
    { icon: <Twitter className="h-5 w-5" />, href: '#', label: 'Twitter' },
    { icon: <Linkedin className="h-5 w-5" />, href: '#', label: 'LinkedIn' },
    { icon: <Instagram className="h-5 w-5" />, href: '#', label: 'Instagram' },
  ];

  const footerSections = [
    { 
      title: 'Platform', 
      links: [
        { label: 'Halal Assets', path: '/halal-assets' }, 
        { label: 'Staking', path: '/staking' }, 
        { label: 'NFT Marketplace', path: '/nft-marketplace' }, 
        { label: 'Trade', path: '/trade' }
      ] 
    },
    { 
      title: 'Company', 
      links: [
        { label: 'About Us', path: '/company/about-us' }, 
        { label: 'Careers', path: '/company/careers' }, 
        { label: 'Press', path: '/company/press' }, 
        { label: 'Blog', path: '/company/blog' },
        { label: 'Partnerships', path: '/partnerships' }
      ] 
    },
    { 
      title: 'Resources', 
      links: [
        { label: 'Educational Hub', path: '/education' },
        { label: 'Help Center', path: '/support/help-center' }, 
        { label: 'FAQ', path: '/support/faq' }, 
        { label: 'API Status', path: '/support/api-status' },
        { label: 'Compliance', path: '/compliance-dashboard'}
      ] 
    },
    { 
      title: 'Legal', 
      links: [
        { label: 'Privacy Policy', path: '/legal/privacy-policy' }, 
        { label: 'Terms of Service', path: '/legal/terms-of-service' }, 
        { label: 'Cookie Policy', path: '/legal/cookie-policy' }, 
        { label: 'Disclaimer', path: '/legal/disclaimer' }
      ] 
    },
  ];

  return (
    <motion.footer 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="border-t border-border/40 bg-background/80 backdrop-blur-sm"
    >
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 mb-8">
          <div className="space-y-4 md:col-span-3 lg:col-span-1">
            <Link to="/" className="flex items-center space-x-2">
              <ShieldCheck className="h-10 w-10 text-primary" />
              <span className="text-2xl font-bold text-foreground">MyHalal</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Your trusted platform for Sharia-compliant financial services and investments. Pioneering ethical fintech solutions.
            </p>
            <div className="flex space-x-3 pt-2">
              {socialLinks.map(social => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {footerSections.map(section => (
            <div key={section.title}>
              <p className="font-semibold text-foreground mb-3">{section.title}</p>
              <ul className="space-y-2">
                {section.links.map(link => (
                  <li key={link.label}>
                    <Link to={link.path} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-border/40 pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} MyHalal Finance. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Investing in crypto assets is subject to market risk. Please consult your financial advisor before investing. MyHalal Finance provides information and a platform for Halal-compliant assets but does not offer financial advice.
          </p>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
