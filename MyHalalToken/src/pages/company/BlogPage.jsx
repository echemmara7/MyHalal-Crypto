import React from 'react';
import { motion } from 'framer-motion';
import { Feather, Calendar, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { useToast } from '@/components/ui/use-toast';

const MotionCard = motion(Card);

const BlogPage = () => {
  const { toast } = useToast();
  const blogPosts = [
    {
      title: "Understanding Halal Investing in the Digital Age",
      date: "2025-06-01",
      author: "Dr. Amina Rashid",
      excerpt: "Explore the core principles of Halal investing and how they apply to modern digital assets like cryptocurrencies and NFTs.",
      category: "Islamic Finance",
      slug: "understanding-halal-investing",
      imageName: "islamic-finance-discussion"
    },
    {
      title: "Top 5 Sharia-Compliant Cryptocurrencies to Watch in 2025",
      date: "2025-05-20",
      author: "Yusuf Ahmed",
      excerpt: "A deep dive into promising cryptocurrencies that have passed rigorous Sharia compliance screening.",
      category: "Crypto Analysis",
      slug: "top-5-sharia-crypto-2025",
      imageName: "cryptocurrency-charts-analysis"
    },
    {
      title: "The Role of Zakat in a Digital Asset Portfolio",
      date: "2025-05-05",
      author: "Sheikh Ibrahim Musa",
      excerpt: "Learn how to calculate and fulfill Zakat obligations on your digital asset holdings according to Islamic guidelines.",
      category: "Fiqh & Practice",
      slug: "zakat-digital-assets",
      imageName: "charity-giving-hands"
    },
    {
      title: "Avoiding Gharar and Maysir in Crypto Trading",
      date: "2025-04-15",
      author: "Layla Bakri",
      excerpt: "Navigating the complexities of cryptocurrency trading while adhering to Islamic prohibitions against excessive uncertainty (Gharar) and gambling (Maysir).",
      category: "Ethical Trading",
      slug: "avoiding-gharar-maysir-crypto",
      imageName: "balanced-scales-justice"
    }
  ];

  const handleSubscribe = () => {
    toast({
      title: "Subscribed! (Demo)",
      description: "Thank you for subscribing to MyHalal Insights! Full newsletter functionality coming soon.",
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
        className="text-center mb-16"
      >
        <Feather className="h-20 w-20 text-primary mx-auto mb-6" />
        <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">MyHalal Insights</h1>
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          Explore articles, analysis, and discussions on Islamic finance, ethical investing, and the world of Halal digital assets.
        </p>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-8">
        <main className="lg:col-span-2 space-y-10">
          {blogPosts.map((post, index) => (
            <MotionCard
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1, duration: 0.4 }}
              className="w-full overflow-hidden glassmorphic flex flex-col md:flex-row group"
            >
              <div className="md:w-1/3 h-48 md:h-auto overflow-hidden">
                <img  
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  alt={`Blog post image for ${post.title}`}
                 src={`https://source.unsplash.com/random/400x300/?${post.imageName}`} />
              </div>
              <div className="md:w-2/3 flex flex-col">
                <CardHeader>
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">{post.category}</span>
                  <CardTitle className="text-2xl text-foreground group-hover:text-primary transition-colors">
                    <Link to={`/company/blog/${post.slug}`}>{post.title}</Link>
                  </CardTitle>
                  <CardDescription className="text-sm text-muted-foreground flex items-center pt-1">
                    <Calendar className="h-4 w-4 mr-2" /> {post.date} <span className="mx-2">•</span> By {post.author}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-muted-foreground leading-relaxed">{post.excerpt}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="link" asChild className="text-primary hover:text-primary/80 px-0">
                    <Link to={`/company/blog/${post.slug}`}>
                      Read More <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardFooter>
              </div>
            </MotionCard>
          ))}
        </main>

        <aside className="lg:col-span-1 space-y-8">
          <motion.div initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.4, duration:0.4 }} className="p-6 bg-card rounded-lg shadow-lg glassmorphic">
            <h3 className="text-xl font-semibold text-foreground mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><Link to="#" className="text-muted-foreground hover:text-primary">Islamic Finance (3)</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary">Crypto Analysis (1)</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary">Fiqh & Practice (1)</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary">Ethical Trading (1)</Link></li>
              <li><Link to="#" className="text-muted-foreground hover:text-primary">Platform Updates (0)</Link></li>
            </ul>
          </motion.div>
          <motion.div initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.5, duration:0.4 }} className="p-6 bg-card rounded-lg shadow-lg glassmorphic">
            <h3 className="text-xl font-semibold text-foreground mb-4">Recent Posts</h3>
            <ul className="space-y-3">
              {blogPosts.slice(0,3).map(post => (
                 <li key={`recent-${post.slug}`}>
                   <Link to={`/company/blog/${post.slug}`} className="text-muted-foreground hover:text-primary text-sm font-medium block">{post.title}</Link>
                 </li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity:0, x:20 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.6, duration:0.4 }} className="p-6 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-lg shadow-lg text-center glassmorphic">
            <h3 className="text-xl font-semibold text-foreground mb-3">Subscribe to Our Newsletter</h3>
            <p className="text-muted-foreground mb-4 text-sm">Get the latest insights and updates delivered to your inbox.</p>
            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90" onClick={handleSubscribe}>Subscribe</Button>
          </motion.div>
        </aside>
      </div>
    </motion.div>
  );
};

export default BlogPage;