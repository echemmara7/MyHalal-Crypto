import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertTriangle, Zap, Server, RefreshCw, Activity } from 'lucide-react';

const services = [
  { id: 'website', name: 'MyHalal Website & dApp', status: 'operational', history: [99.9, 99.8, 100, 99.95, 100] },
  { id: 'api_trade', name: 'Trading API', status: 'operational', history: [100, 100, 99.9, 100, 99.98] },
  { id: 'api_wallet', name: 'Wallet Services API', status: 'maintenance', history: [99.5, 99.6, 99.0, 0, 99.7] },
  { id: 'halal_oracle', name: 'Halal Compliance Oracle', status: 'operational', history: [100, 100, 100, 100, 100] },
  { id: 'notifications', name: 'Notification Services', status: 'degraded', history: [98.0, 97.5, 99.0, 95.0, 96.5] },
];

const statusConfig = {
  operational: {
    text: 'Operational',
    icon: <CheckCircle className="h-5 w-5 text-green-500" />,
    color: 'bg-green-500/20 text-green-400',
    textColor: 'text-green-500'
  },
  maintenance: {
    text: 'Under Maintenance',
    icon: <Zap className="h-5 w-5 text-blue-500" />,
    color: 'bg-blue-500/20 text-blue-400',
    textColor: 'text-blue-500'
  },
  degraded: {
    text: 'Degraded Performance',
    icon: <AlertTriangle className="h-5 w-5 text-yellow-500" />,
    color: 'bg-yellow-500/20 text-yellow-400',
    textColor: 'text-yellow-500'
  },
  outage: {
    text: 'Major Outage',
    icon: <AlertTriangle className="h-5 w-5 text-red-500" />,
    color: 'bg-red-500/20 text-red-400',
    textColor: 'text-red-500'
  },
};

const UptimeBar = ({ percentage }) => {
  const color = percentage > 99.5 ? 'bg-green-500' : percentage > 98 ? 'bg-yellow-500' : 'bg-red-500';
  return (
    <div className="w-full bg-muted rounded-full h-2.5">
      <div
        className={`${color} h-2.5 rounded-full transition-all duration-500 ease-out`}
        style={{ width: `${percentage}%` }}
      ></div>
    </div>
  );
};

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const ApiStatusPage = () => {
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      // In a real app, you'd fetch new status data here
      setIsLoading(false);
    }, 1000);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
    }, 60000); // Auto-refresh last updated time every minute
    return () => clearInterval(interval);
  }, []);

  const overallStatus = services.some(s => s.status === 'outage') ? 'outage' :
                       services.some(s => s.status === 'degraded') ? 'degraded' :
                       services.some(s => s.status === 'maintenance') ? 'maintenance' : 'operational';

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={{ type: 'tween', ease: 'anticipate', duration: 0.5 }}
      className="container mx-auto px-4 py-12"
    >
      <header className="mb-12 text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-5xl font-extrabold mb-4 text-primary flex items-center justify-center"
        >
          <Server className="h-12 w-12 mr-4" /> API & System Status
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className={`inline-flex items-center px-4 py-2 rounded-full text-lg font-semibold ${statusConfig[overallStatus].color} mb-3`}
        >
          {statusConfig[overallStatus].icon}
          <span className="ml-2">{overallStatus === 'operational' ? "All Systems Operational" : statusConfig[overallStatus].text}</span>
        </motion.div>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="text-muted-foreground"
        >
          Last updated: {lastUpdated.toLocaleTimeString()} on {lastUpdated.toLocaleDateString()}
          <Button variant="ghost" size="sm" onClick={handleRefresh} className="ml-2" disabled={isLoading}>
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </Button>
        </motion.p>
      </header>

      <div className="space-y-6">
        {services.map((service, index) => (
          <motion.custom
            key={service.id}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
            component={Card}
            className="shadow-lg hover:shadow-primary/20 transition-shadow duration-300 glassmorphic"
          >
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-xl font-semibold text-foreground">{service.name}</CardTitle>
              <Badge className={`${statusConfig[service.status].color} px-3 py-1`}>
                {statusConfig[service.status].icon}
                <span className="ml-1.5">{statusConfig[service.status].text}</span>
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="text-sm text-muted-foreground mb-3">90-day Uptime History:</div>
              <div className="flex items-center space-x-1 mb-3">
                {service.history.map((dayUptime, i) => (
                   <motion.div 
                     key={i} 
                     className="w-1/5"
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     transition={{ delay: 0.5 + index * 0.1 + i * 0.05 }}
                   >
                     <UptimeBar percentage={dayUptime} />
                   </motion.div>
                ))}
              </div>
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>90 days ago</span>
                <span>Today</span>
              </div>
              {service.status === 'maintenance' && (
                <p className="mt-3 text-sm text-blue-400">
                  Scheduled maintenance is in progress. We expect services to be restored shortly.
                </p>
              )}
              {service.status === 'degraded' && (
                <p className="mt-3 text-sm text-yellow-400">
                  We are currently experiencing degraded performance and our team is investigating.
                </p>
              )}
            </CardContent>
          </motion.custom>
        ))}
      </div>

      <motion.section 
        className="mt-16 pt-8 border-t border-border text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 + services.length * 0.1, duration: 0.5 }}
      >
        <h2 className="text-2xl font-semibold text-foreground mb-3">Need Help?</h2>
        <p className="text-muted-foreground mb-6 max-w-md mx-auto">
          If you are experiencing issues not listed here, please contact our support team.
        </p>
        <Button asChild variant="default" className="bg-gradient-to-r from-primary to-green-400 hover:from-primary/90 hover:to-green-400/90 text-primary-foreground">
          <Link to="/support/contact-us">
            Contact Support <Activity className="ml-2 h-4 w-4"/>
          </Link>
        </Button>
      </motion.section>
    </motion.div>
  );
};

export default ApiStatusPage;