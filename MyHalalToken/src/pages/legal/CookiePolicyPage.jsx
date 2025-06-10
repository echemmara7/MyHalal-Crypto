import React from 'react';
import { motion } from 'framer-motion';
import { Cookie, Settings, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const CookiePolicyPage = () => {
  const { toast } = useToast();
  const lastUpdated = "June 1, 2025";

  const handleManagePreferences = () => {
    toast({
      title: "Cookie Preferences (Demo)",
      description: "Cookie preference management functionality will be implemented here soon!",
      variant: "default"
    });
  };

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
        <Cookie className="h-20 w-20 text-primary mx-auto mb-6" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Cookie Policy</h1>
        <p className="text-muted-foreground">Last Updated: {lastUpdated}</p>
      </motion.div>

      <motion.div 
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.2, duration:0.5 }}
        className="max-w-3xl mx-auto bg-card p-8 md:p-12 rounded-xl shadow-2xl glassmorphic space-y-8 text-muted-foreground leading-relaxed"
      >
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3 flex items-center">
            <Info className="h-6 w-6 mr-3 text-secondary" /> What Are Cookies?
          </h2>
          <p>
            Cookies are small text files that are stored on your computer or mobile device when you visit a website. They are widely used to make websites work, or work more efficiently, as well as to provide information to the owners of the site.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">How We Use Cookies</h2>
          <p>MyHalal Finance uses cookies for several purposes, including:</p>
          <ul className="list-disc list-inside space-y-1 mt-2 pl-4">
            <li><strong>Essential Cookies:</strong> These are necessary for the website to function properly, such as maintaining your session and ensuring security.</li>
            <li><strong>Performance Cookies:</strong> These cookies collect information about how you use our website, like which pages you visit most often. This data helps us improve website performance.</li>
            <li><strong>Functionality Cookies:</strong> These enable us to remember choices you make (e.g., your username, language, or region) and provide enhanced, more personal features.</li>
            <li><strong>Analytics Cookies:</strong> We use third-party analytics services (like Google Analytics) that use cookies to help us analyze user traffic and usage patterns.</li>
            <li><strong>Marketing Cookies (if applicable):</strong> These cookies may be used to deliver advertisements more relevant to you and your interests. We will seek your consent before deploying these.</li>
          </ul>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3 flex items-center">
             <Settings className="h-6 w-6 mr-3 text-accent" /> Your Choices Regarding Cookies
          </h2>
          <p>
            You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences by:
          </p>
           <ul className="list-disc list-inside space-y-1 mt-2 pl-4">
            <li><strong>Cookie Consent Banner:</strong> When you first visit our site, you will be presented with a cookie consent banner where you can customize your preferences.</li>
            <li><strong>Browser Settings:</strong> Most web browsers allow some control of most cookies through the browser settings. You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.</li>
          </ul>
          <p className="mt-2">
            Please note that blocking essential cookies may impact the functionality of our website.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Third-Party Cookies</h2>
          <p>
            Some cookies on our website may be set by third-party services we use, such as analytics providers or embedded content (e.g., videos). We do not control these third-party cookies. For more information about these cookies, please refer to the privacy policies of the respective third parties.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Changes to This Cookie Policy</h2>
          <p>
            We may update this Cookie Policy from time to time to reflect changes in our practices or for other operational, legal, or regulatory reasons. Any changes will be posted on this page with an updated "Last Updated" date.
          </p>
        </section>
        
        <section>
          <h2 className="text-2xl font-semibold text-foreground mb-3">Contact Us</h2>
          <p>
            If you have any questions about our use of cookies, please contact us at <a href="mailto:privacy@myhalal.finance" className="text-primary hover:underline">privacy@myhalal.finance</a>.
          </p>
           <div className="mt-6 text-center">
             <Button 
                variant="outline" 
                className="border-primary text-primary hover:bg-primary/10"
                onClick={handleManagePreferences}
              >
                Manage Cookie Preferences
              </Button>
           </div>
        </section>
      </motion.div>
    </motion.div>
  );
};

export default CookiePolicyPage;