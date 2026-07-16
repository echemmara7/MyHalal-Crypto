
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { BookOpen, PlayCircle, Users, Mic, Calendar, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const MotionCard = motion(Card);

const educationalContent = [
  {
    type: "Tutorial",
    title: "Beginner's Guide to Halal Crypto Investing",
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    description: "Learn the basics of cryptocurrencies, blockchain, and how to invest in a Sharia-compliant manner. Covers key Halal screening criteria.",
    duration: "45 min read",
    link: "#",
    imageName: "person-studying-laptop"
  },
  {
    type: "Webinar Recording",
    title: "Understanding Riba, Gharar, and Maysir in Digital Assets",
    icon: <PlayCircle className="h-8 w-8 text-secondary" />,
    description: "Expert discussion with Sheikh Dr. Conceptual on identifying and avoiding prohibited elements in crypto trading and DeFi.",
    speaker: "Sheikh Dr. Conceptual",
    date: "2025-05-20",
    link: "#",
    imageName: "webinar-online-meeting"
  },
  {
    type: "Article Series",
    title: "Zakat on Cryptocurrencies: A Comprehensive Guide",
    icon: <BookOpen className="h-8 w-8 text-primary" />,
    description: "Detailed articles covering Nisab, Haul, and calculation methods for Zakat on various types of digital assets.",
    parts: "3 Parts",
    link: "#",
    imageName: "calculator-coins-desk"
  },
  {
    type: "Expert Q&A",
    title: "Live Q&A: Halal DeFi and Staking",
    icon: <Mic className="h-8 w-8 text-accent" />,
    description: "Join our upcoming live session with Islamic finance experts to ask your questions about decentralized finance and ethical staking.",
    date: "2025-07-10 (Upcoming)",
    link: "#", // Link to registration or event page
    imageName: "microphone-stage-audience"
  }
];

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const EducationalHubPage = () => {
  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ type: 'tween', ease: 'anticipate', duration: 0.5 }}
      className="container mx-auto px-4 py-8"
    >
      <header className="mb-12 text-center">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5, type: "spring", stiffness: 120 }}
          className="inline-block p-4 bg-primary/10 rounded-full mb-4"
        >
          <BookOpen className="h-16 w-16 text-primary" />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-5xl font-extrabold mb-3 text-foreground"
        >
          Educational Hub
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-xl text-muted-foreground max-w-3xl mx-auto"
        >
          Empower your financial journey with knowledge. Explore tutorials, webinars, and articles on Halal crypto investing and Islamic finance principles.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3}} className="glassmorphic text-center p-6">
            <Users className="h-12 w-12 text-primary mx-auto mb-3"/>
            <CardTitle className="text-xl text-foreground">For Beginners</CardTitle>
            <CardDescription className="text-muted-foreground">New to crypto? Start here.</CardDescription>
        </MotionCard>
        <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4}} className="glassmorphic text-center p-6">
            <PlayCircle className="h-12 w-12 text-secondary mx-auto mb-3"/>
            <CardTitle className="text-xl text-foreground">Advanced Topics</CardTitle>
            <CardDescription className="text-muted-foreground">Deep dives into DeFi, NFTs, and more.</CardDescription>
        </MotionCard>
        <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.5}} className="glassmorphic text-center p-6">
            <Mic className="h-12 w-12 text-accent mx-auto mb-3"/>
            <CardTitle className="text-xl text-foreground">Expert Insights</CardTitle>
            <CardDescription className="text-muted-foreground">Webinars & Q&As with scholars.</CardDescription>
        </MotionCard>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {educationalContent.map((content, index) => (
          <MotionCard
            key={index}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
            className="flex flex-col overflow-hidden shadow-xl hover:shadow-primary/20 transition-all duration-300 glassmorphic group"
          >
            <div className="h-48 w-full overflow-hidden">
              <img  
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" 
                alt={content.title}
               src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
            </div>
            <CardHeader className="pt-4">
              <div className="flex items-center mb-2">
                {content.icon}
                <span className="ml-2 text-sm font-semibold text-primary uppercase">{content.type}</span>
              </div>
              <CardTitle className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors">{content.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription className="text-muted-foreground mb-2">{content.description}</CardDescription>
              <div className="text-xs text-muted-foreground flex items-center space-x-4">
                {content.duration && <span>{content.duration}</span>}
                {content.speaker && <span>Speaker: {content.speaker}</span>}
                {content.parts && <span>{content.parts}</span>}
                {content.date && <span className="flex items-center"><Calendar className="h-3 w-3 mr-1"/> {content.date}</span>}
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild variant="default" className="w-full bg-gradient-to-r from-primary to-green-400 text-primary-foreground hover:from-primary/90 hover:to-green-400/90">
                <Link to={content.link}>
                  {content.type.includes("Q&A") ? "Register / View Details" : "Learn More"} <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </MotionCard>
        ))}
      </div>
       <motion.div 
        className="mt-16 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 + educationalContent.length * 0.1, duration: 0.5 }}
      >
        <h2 className="text-2xl font-semibold text-foreground mb-3">Can't find what you're looking for?</h2>
        <p className="text-muted-foreground mb-4 max-w-xl mx-auto">
          Suggest a topic or visit our <Link to="/support/faq" className="text-primary hover:underline">FAQ page</Link> for more common questions.
        </p>
        <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10">
          <Link to="/support/contact-us?subject=EducationTopicSuggestion">Suggest a Topic</Link>
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default EducationalHubPage;
