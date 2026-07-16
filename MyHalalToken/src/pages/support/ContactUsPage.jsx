import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Mail, MapPin, MessageSquare, HelpCircle, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const contactMethods = [
  {
    icon: <Mail className="h-8 w-8 text-primary" />,
    title: "Email Support",
    description: "Send us an email and we'll get back to you within 24 hours.",
    contact: "support@myhalal.finance",
    cta: "Send Email",
    type: "email"
  },
  {
    icon: <HelpCircle className="h-8 w-8 text-primary" />,
    title: "Help Center & FAQ",
    description: "Find answers to common questions in our comprehensive Help Center.",
    contact: "/support/help-center",
    cta: "Visit Help Center",
    type: "link"
  },
  {
    icon: <MessageSquare className="h-8 w-8 text-primary" />,
    title: "Community Forum",
    description: "Join discussions, ask questions, and connect with other MyHalal users.",
    contact: "/community", // Placeholder link
    cta: "Join Forum",
    type: "link"
  }
];

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const ContactUsPage = () => {
  const { toast } = useToast();
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    toast({
      title: "Message Sent! (Demo)",
      description: "Thank you for contacting us. We'll get back to you soon.",
      variant: "default",
    });
    e.target.reset(); // Reset form fields
  };

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ type: 'tween', ease: 'anticipate', duration: 0.5 }}
      className="container mx-auto px-4 py-12"
    >
      <header className="mb-16 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-5xl font-extrabold mb-4 text-primary"
        >
          Get in Touch
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto"
        >
          We're here to help! Whether you have a question about our platform, features, or anything else, our team is ready to answer all your questions.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
        {/* Contact Form */}
        <motion.custom
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            component={Card}
            className="w-full shadow-xl glassmorphic"
        >
          <CardHeader>
            <CardTitle className="text-3xl font-semibold text-foreground">Send Us a Message</CardTitle>
            <CardDescription className="text-muted-foreground">Fill out the form below and we'll respond as soon as possible.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="name" className="text-foreground">Full Name</Label>
                  <Input id="name" type="text" placeholder="Aisha Khan" required className="mt-1 bg-background/70 border-border focus:border-primary" />
                </div>
                <div>
                  <Label htmlFor="email" className="text-foreground">Email Address</Label>
                  <Input id="email" type="email" placeholder="aisha@example.com" required className="mt-1 bg-background/70 border-border focus:border-primary" />
                </div>
              </div>
              <div>
                <Label htmlFor="subject" className="text-foreground">Subject</Label>
                <Input id="subject" type="text" placeholder="Question about ZakatToken" required className="mt-1 bg-background/70 border-border focus:border-primary" />
              </div>
              <div>
                <Label htmlFor="message" className="text-foreground">Message</Label>
                <Textarea id="message" placeholder="Assalamu Alaikum, I have a question regarding..." rows={5} required className="mt-1 bg-background/70 border-border focus:border-primary" />
              </div>
              <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-primary to-green-400 hover:from-primary/90 hover:to-green-400/90 text-primary-foreground text-lg">
                <Send className="mr-2 h-5 w-5" /> Send Message
              </Button>
            </form>
          </CardContent>
        </motion.custom>

        {/* Contact Methods */}
        <div className="space-y-8">
          {contactMethods.map((method, index) => (
            <motion.custom
              key={method.title}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + index * 0.1, duration: 0.6 }}
              component={Card}
              className="shadow-lg hover:shadow-primary/20 transition-shadow duration-300 glassmorphic"
            >
              <CardContent className="p-6 flex items-start space-x-6">
                <div className="flex-shrink-0 mt-1">{method.icon}</div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-1">{method.title}</h3>
                  <p className="text-muted-foreground mb-3">{method.description}</p>
                  {method.type === 'email' ? (
                    <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
                      <a href={`mailto:${method.contact}`}>{method.cta}</a>
                    </Button>
                  ) : (
                     method.contact === "/community" ? (
                      <Button variant="outline" className="border-primary text-primary hover:bg-primary/10" onClick={() => toast({title: "Community Forum (Demo)", description: "This will link to the community forum."})}>
                        {method.cta}
                      </Button>
                    ) : (
                    <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
                      <Link to={method.contact}>{method.cta}</Link>
                    </Button>
                    )
                  )}
                </div>
              </CardContent>
            </motion.custom>
          ))}
           <motion.custom
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 + contactMethods.length * 0.1, duration: 0.6 }}
              component={Card}
              className="shadow-lg hover:shadow-primary/20 transition-shadow duration-300 glassmorphic"
            >
              <CardContent className="p-6">
                 <div className="flex items-start space-x-6">
                    <div className="flex-shrink-0 mt-1"><MapPin className="h-8 w-8 text-primary" /></div>
                    <div>
                        <h3 className="text-xl font-semibold text-foreground mb-1">Our Office</h3>
                        <p className="text-muted-foreground">
                            MyHalal Finance HQ<br />
                            123 Ethical Tech Park, Innovation City, 10100
                        </p>
                        <p className="text-sm text-muted-foreground mt-1">(Visits by appointment only)</p>
                    </div>
                 </div>
                <div className="mt-4 h-48 rounded-lg overflow-hidden">
                    <img  className="w-full h-full object-cover" alt="Map showing office location" src="https://images.unsplash.com/photo-1518487346609-25352f3e0c8c" />
                </div>
              </CardContent>
            </motion.custom>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactUsPage;