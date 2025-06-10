import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Briefcase, Zap, Users } from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';

const CareersPage = () => {
  const { toast } = useToast();
  const jobOpenings = [
    { title: 'Senior Blockchain Developer', location: 'Remote', department: 'Engineering', type: 'Full-time' },
    { title: 'Islamic Finance Analyst', location: 'Dubai, UAE', department: 'Finance & Compliance', type: 'Full-time' },
    { title: 'Marketing Manager - Digital Assets', location: 'Remote / London, UK', department: 'Marketing', type: 'Full-time' },
    { title: 'Customer Support Specialist (Crypto)', location: 'Remote', department: 'Support', type: 'Part-time' },
  ];

  const handleApplyNow = (jobTitle) => {
    toast({
      title: "Application Submitted (Demo)",
      description: `Your application for ${jobTitle} will be reviewed. We will implement full application functionality soon!`,
      variant: "default",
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
        className="text-center mb-16"
      >
        <Briefcase className="h-20 w-20 text-primary mx-auto mb-6" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Join Our Mission</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          We're building the future of ethical finance. If you're passionate about innovation, integrity, and making a positive impact, explore our open positions.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8 mb-16">
        <motion.div initial={{ opacity:0, x:-20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.3, duration:0.4 }} className="p-6 bg-card rounded-lg shadow-lg glassmorphic text-center">
          <Zap className="h-12 w-12 text-secondary mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">Innovate With Us</h2>
          <p className="text-muted-foreground">Work on cutting-edge solutions in blockchain and finance.</p>
        </motion.div>
        <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4, duration:0.4 }} className="p-6 bg-card rounded-lg shadow-lg glassmorphic text-center">
          <Users className="h-12 w-12 text-accent mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">Grow Together</h2>
          <p className="text-muted-foreground">Be part of a supportive and diverse global team.</p>
        </motion.div>
        <motion.div initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.5, duration:0.4 }} className="p-6 bg-card rounded-lg shadow-lg glassmorphic text-center">
          <Briefcase className="h-12 w-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">Make an Impact</h2>
          <p className="text-muted-foreground">Contribute to a more ethical and inclusive financial world.</p>
        </motion.div>
      </div>

      <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.6, duration:0.5 }}>
        <h2 className="text-3xl font-bold text-foreground mb-8 text-center md:text-left">Current Openings</h2>
        {jobOpenings.length > 0 ? (
          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <motion.div 
                key={index}
                initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.7 + index * 0.1, duration:0.4 }}
                className="p-6 bg-card rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 glassmorphic flex flex-col md:flex-row justify-between items-start md:items-center"
              >
                <div>
                  <h3 className="text-xl font-semibold text-primary mb-1">{job.title}</h3>
                  <p className="text-sm text-muted-foreground mb-1">{job.department} • {job.location}</p>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-0.5 rounded-full">{job.type}</span>
                </div>
                <Button 
                  variant="outline" 
                  className="mt-4 md:mt-0 border-primary text-primary hover:bg-primary/10"
                  onClick={() => handleApplyNow(job.title)}
                >
                  Apply Now
                </Button>
              </motion.div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center">No current openings. Please check back later!</p>
        )}
      </motion.div>
       <motion.div 
        initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay: jobOpenings.length * 0.1 + 0.8, duration:0.5}}
        className="mt-12 text-center bg-card/50 p-8 rounded-lg glassmorphic"
      >
        <h3 className="text-2xl font-semibold text-foreground mb-3">Don't see a role for you?</h3>
        <p className="text-muted-foreground mb-6">We're always looking for talented individuals. Send us your resume and tell us how you can contribute.</p>
        <Button asChild className="bg-gradient-to-r from-primary to-green-400 text-primary-foreground shadow-lg hover:shadow-xl">
          <a href="mailto:hr@myhalal.finance">Contact HR</a>
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default CareersPage;