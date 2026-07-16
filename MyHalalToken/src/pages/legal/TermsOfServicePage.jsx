import React from 'react';
import { motion } from 'framer-motion';
import { FileCheck2, Users, AlertTriangle } from 'lucide-react';

const TermsOfServicePage = () => {
  const effectiveDate = "June 1, 2025";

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
        <FileCheck2 className="h-20 w-20 text-primary mx-auto mb-6" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Terms of Service</h1>
        <p className="text-muted-foreground">Effective Date: {effectiveDate}</p>
      </motion.div>

      <motion.div 
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2, duration:0.5 }}
        className="max-w-3xl mx-auto bg-card p-8 md:p-12 rounded-xl shadow-2xl glassmorphic space-y-8 text-muted-foreground leading-relaxed"
      >
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3 flex items-center">
            <Users className="h-6 w-6 mr-3 text-secondary" /> 1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using the MyHalal Finance website and services (collectively, the "Service"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to all of these Terms, do not use the Service. We may revise these Terms from time to time, and the most current version will always be posted on our website.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">2. Eligibility</h2>
          <p>
            You must be at least 18 years old and have the legal capacity to enter into these Terms. By using the Service, you represent and warrant that you meet these requirements. Certain services may have additional eligibility criteria.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">3. Account Registration and Security</h2>
          <p>
            You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You agree to notify us immediately of any unauthorized use of your account. We are not liable for any loss or damage arising from your failure to comply with this section.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">4. Sharia Compliance</h2>
          <p>
            MyHalal Finance strives to offer services and list assets that are compliant with Sharia principles. We employ a Sharia advisory board to vet assets. However, the interpretation and application of Sharia principles can vary. It is your responsibility to ensure that your use of the Service aligns with your personal understanding and adherence to Islamic law. We do not provide religious advice.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3 flex items-center">
             <AlertTriangle className="h-6 w-6 mr-3 text-destructive" /> 5. Risk Disclosure
          </h2>
          <p>
            Investing in cryptocurrencies and digital assets involves significant risk of loss. Prices can be volatile, and you could lose your entire investment. The Service is not a FUDI (Financial User Data Intermediary) and does not provide financial, investment, or trading advice. You should carefully consider your financial situation and risk tolerance before investing. Past performance is not indicative of future results.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">6. Prohibited Activities</h2>
          <p>
            You agree not to engage in any unlawful activities, fraudulent behavior, market manipulation, or any activity that disrupts or harms the Service or its users. We reserve the right to suspend or terminate accounts engaging in prohibited activities.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">7. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, MyHalal Finance shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from your use of the Service.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">8. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with the laws of [Specify Jurisdiction, e.g., Dubai International Financial Centre (DIFC), UAE], without regard to its conflict of law principles.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">9. Contact Information</h2>
          <p>
            If you have any questions about these Terms, please contact us at <a href="mailto:legal@myhalal.finance" className="text-primary hover:underline">legal@myhalal.finance</a>.
          </p>
        </section>
      </motion.div>
    </motion.div>
  );
};

export default TermsOfServicePage;