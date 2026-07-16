import React from 'react';
import { motion } from 'framer-motion';
import { FileText, Shield, UserCheck } from 'lucide-react';

const PrivacyPolicyPage = () => {
  const lastUpdated = "June 1, 2025";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="container mx-auto px-4 py-12"
    >
      <motion.div 
        initial={{ opacity:0, y: -30}} animate={{ opacity:1, y: 0}} transition={{ delay:0.1, duration:0.5}}
        className="text-center mb-12"
      >
        <FileText className="h-20 w-20 text-primary mx-auto mb-6" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Privacy Policy</h1>
        <p className="text-muted-foreground">Last Updated: {lastUpdated}</p>
      </motion.div>

      <motion.div 
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2, duration:0.5 }}
        className="max-w-3xl mx-auto bg-card p-8 md:p-12 rounded-xl shadow-2xl glassmorphic space-y-8"
      >
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3 flex items-center">
            <Shield className="h-6 w-6 mr-3 text-secondary" /> Introduction
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Welcome to MyHalal Finance ("we," "our," or "us"). We are committed to protecting your privacy and handling your personal data in an open and transparent manner. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website and use our services.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3 flex items-center">
            <UserCheck className="h-6 w-6 mr-3 text-accent" /> Information We Collect
          </h2>
          <p className="text-muted-foreground leading-relaxed mb-2">
            We may collect personal information that you voluntarily provide to us when you register on the platform, express an interest in obtaining information about us or our products and services, when you participate in activities on the platform or otherwise when you contact us.
          </p>
          <p className="text-muted-foreground leading-relaxed">The personal information that we collect depends on the context of your interactions with us and the platform, the choices you make, and the products and features you use. The personal information we collect may include the following:</p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-2 pl-4">
            <li>Personal Identification Information: Name, email address, phone number, date of birth, government-issued ID.</li>
            <li>Financial Information: Bank account details, transaction history, crypto wallet addresses (for deposits/withdrawals).</li>
            <li>Technical Data: IP address, browser type, operating system, login data.</li>
            <li>Usage Data: Information about how you use our website and services.</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">How We Use Your Information</h2>
           <p className="text-muted-foreground leading-relaxed">
            We use personal information collected via our platform for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations. We indicate the specific processing grounds we rely on next to each purpose listed below:
          </p>
          <ul className="list-disc list-inside text-muted-foreground space-y-1 mt-2 pl-4">
            <li>To facilitate account creation and logon process.</li>
            <li>To manage user accounts and provide customer support.</li>
            <li>To process transactions and send transaction-related communications.</li>
            <li>To comply with legal and regulatory obligations (e.g., AML/KYC requirements).</li>
            <li>To improve our website, products, and services.</li>
            <li>To send you marketing and promotional communications (with your consent).</li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Data Security</h2>
           <p className="text-muted-foreground leading-relaxed">
            We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Your Privacy Rights</h2>
          <p className="text-muted-foreground leading-relaxed">
            Depending on your location, you may have certain rights regarding your personal information, such as the right to access, correct, or delete your data. Please contact us to exercise these rights.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Changes to This Policy</h2>
          <p className="text-muted-foreground leading-relaxed">
            We may update this Privacy Policy from time to time. The updated version will be indicated by an updated "Last Updated" date and the updated version will be effective as soon as it is accessible.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Contact Us</h2>
          <p className="text-muted-foreground leading-relaxed">
            If you have questions or comments about this policy, you may email us at <a href="mailto:privacy@myhalal.finance" className="text-primary hover:underline">privacy@myhalal.finance</a>.
          </p>
        </section>
      </motion.div>
    </motion.div>
  );
};

export default PrivacyPolicyPage;