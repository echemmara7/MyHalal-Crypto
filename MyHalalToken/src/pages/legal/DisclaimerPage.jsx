import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, BarChart2, ShieldOff } from 'lucide-react';

const DisclaimerPage = () => {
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
        <AlertTriangle className="h-20 w-20 text-yellow-500 mx-auto mb-6" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-500 mb-4">Disclaimer</h1>
        <p className="text-muted-foreground">Last Updated: {lastUpdated}</p>
      </motion.div>

      <motion.div 
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2, duration:0.5 }}
        className="max-w-3xl mx-auto bg-card p-8 md:p-12 rounded-xl shadow-2xl glassmorphic space-y-8 text-muted-foreground leading-relaxed"
      >
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3 flex items-center">
            <BarChart2 className="h-6 w-6 mr-3 text-primary" /> No Financial Advice
          </h2>
          <p>
            The information provided on the MyHalal Finance website and through its services is for general informational purposes only. It is not intended as, and shall not be understood or construed as, financial, investment, trading, legal, tax, or any other professional advice. All investment decisions should be made with the consultation of a qualified professional.
          </p>
          <p className="mt-2">
            MyHalal Finance is not a registered investment advisor, broker-dealer, or financial analyst. The content provided is not a recommendation or solicitation to buy, sell, or hold any digital asset.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3 flex items-center">
            <AlertTriangle className="h-6 w-6 mr-3 text-destructive" /> Investment Risks
          </h2>
          <p>
            Investing in cryptocurrencies and other digital assets is highly speculative and carries a significant risk of loss. Prices are extremely volatile and can fluctuate widely. You could lose all or a substantial portion of your investment. You should carefully consider your own financial condition and risk tolerance before making any investment decisions. Past performance is not indicative of future results.
          </p>
           <p className="mt-2">
            MyHalal Finance does not guarantee any investment returns or the preservation of capital.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3 flex items-center">
            <ShieldOff className="h-6 w-6 mr-3 text-yellow-600" /> Sharia Compliance
          </h2>
          <p>
            MyHalal Finance endeavors to list assets and provide services that are compliant with Sharia principles based on the assessments of its Sharia advisory board. However, the interpretation and application of Sharia law can vary among scholars and individuals. 
          </p>
          <p className="mt-2">
            It is your sole responsibility to conduct your own due diligence and consult with your own religious advisors to ensure that your investments and use of our services align with your personal understanding and interpretation of Islamic law. MyHalal Finance does not provide religious rulings or guarantees of Sharia compliance that are universally accepted.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Accuracy of Information</h2>
          <p>
            While we strive to provide accurate and up-to-date information, MyHalal Finance makes no representations or warranties of any kind, express or implied, about the completeness, accuracy, reliability, suitability, or availability with respect to the website or the information, products, services, or related graphics contained on the website for any purpose. Any reliance you place on such information is therefore strictly at your own risk.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Third-Party Links</h2>
          <p>
            Our Service may contain links to third-party websites or services that are not owned or controlled by MyHalal Finance. We have no control over, and assume no responsibility for, the content, privacy policies, or practices of any third-party websites or services.
          </p>
        </section>

         <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Limitation of Liability</h2>
          <p>
            In no event will MyHalal Finance, its directors, employees, or agents be liable for any loss or damage including without limitation, indirect or consequential loss or damage, or any loss or damage whatsoever arising from loss of data or profits arising out of, or in connection with, the use of this website or our services.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Acceptance of Disclaimer</h2>
          <p>
            By using our website and services, you acknowledge that you have read, understood, and agree to be bound by this Disclaimer.
          </p>
        </section>
      </motion.div>
    </motion.div>
  );
};

export default DisclaimerPage;