import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Users, Target } from 'lucide-react';

const AboutUsPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="container mx-auto px-4 py-12"
    >
      <motion.h1 
        initial={{ opacity:0, y: -20}} animate={{ opacity:1, y: 0}} transition={{ delay:0.1, duration:0.5}}
        className="text-4xl md:text-5xl font-extrabold text-primary mb-6 text-center"
      >
        About MyHalal Finance
      </motion.h1>
      <motion.p 
        initial={{ opacity:0, y: -20}} animate={{ opacity:1, y: 0}} transition={{ delay:0.2, duration:0.5}}
        className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto text-center leading-relaxed"
      >
        MyHalal Finance is dedicated to providing a trusted and transparent platform for individuals seeking to engage with the digital economy in a manner that aligns with Islamic principles. We believe in financial empowerment through ethical innovation.
      </motion.p>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} transition={{ delay:0.3, duration:0.4 }} className="p-8 bg-card rounded-xl shadow-xl glassmorphic text-center">
          <ShieldCheck className="h-16 w-16 text-primary mx-auto mb-6" />
          <h2 className="text-2xl font-semibold text-foreground mb-3">Our Mission</h2>
          <p className="text-muted-foreground">To be the leading global platform for Sharia-compliant digital assets, fostering financial inclusion and ethical investment opportunities for everyone.</p>
        </motion.div>
        <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} transition={{ delay:0.4, duration:0.4 }} className="p-8 bg-card rounded-xl shadow-xl glassmorphic text-center">
          <Target className="h-16 w-16 text-secondary mx-auto mb-6" />
          <h2 className="text-2xl font-semibold text-foreground mb-3">Our Vision</h2>
          <p className="text-muted-foreground">A world where finance is ethical, accessible, and empowering, driven by technology that upholds timeless values.</p>
        </motion.div>
        <motion.div initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} transition={{ delay:0.5, duration:0.4 }} className="p-8 bg-card rounded-xl shadow-xl glassmorphic text-center">
          <Users className="h-16 w-16 text-accent mx-auto mb-6" />
          <h2 className="text-2xl font-semibold text-foreground mb-3">Our Values</h2>
          <p className="text-muted-foreground">Integrity, Transparency, Ethical Compliance, Innovation, and Community focus guide all our endeavors.</p>
        </motion.div>
      </div>
      
      <motion.div 
        initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.6, duration:0.5 }}
        className="text-center"
      >
        <h2 className="text-3xl font-bold text-foreground mb-6">Meet Our Team</h2>
        <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">We are a passionate team of finance professionals, technology experts, and Sharia scholars committed to building a better financial future.</p>
        <div className="flex flex-wrap justify-center gap-8">
          {/* Placeholder for team members */}
          <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-4">
            <img  className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg border-2 border-primary" alt="Team member placeholder 1" src="https://images.unsplash.com/photo-1575383596664-30f4489f9786" />
            <h3 className="text-xl font-semibold text-foreground">Aisha Khan</h3>
            <p className="text-primary">CEO & Co-Founder</p>
          </div>
          <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-4">
            <img  className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg border-2 border-primary" alt="Team member placeholder 2" src="https://images.unsplash.com/photo-1618927376995-a721da8c11db" />
            <h3 className="text-xl font-semibold text-foreground">Omar Hassan</h3>
            <p className="text-primary">CTO & Co-Founder</p>
          </div>
           <div className="w-full sm:w-1/2 md:w-1/3 lg:w-1/4 p-4">
            <img  className="w-32 h-32 rounded-full mx-auto mb-4 shadow-lg border-2 border-primary" alt="Team member placeholder 3" src="https://images.unsplash.com/photo-1683710921029-0ed4c30d6bd0" />
            <h3 className="text-xl font-semibold text-foreground">Dr. Fatima Ahmed</h3>
            <p className="text-primary">Head of Sharia Compliance</p>
          </div>
        </div>
      </motion.div>

    </motion.div>
  );
};

export default AboutUsPage;