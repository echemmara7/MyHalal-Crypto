
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ShieldCheck, AlertTriangle, FileText, ExternalLink, MessageSquare, Users, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const MotionCard = motion(Card);

const complianceData = {
  overallStatus: "Excellent",
  lastAudit: "2025-06-01",
  scholars: [
    { name: "Sheikh Dr. Yusuf Al-Qaradawi (Conceptual)", expertise: "Fiqh al-Muamalat", affiliation: "International Union of Muslim Scholars (Conceptual)" },
    { name: "Dr. Amina Hasan (Conceptual)", expertise: "Islamic Finance & Fintech", affiliation: "Global Ethical Finance Institute (Conceptual)" },
  ],
  assetScreening: [
    { asset: "HalalCoin (HLC)", status: "Certified", lastReview: "2025-05-15", notes: "Fully compliant with all criteria." },
    { asset: "ZakatToken (ZKT)", status: "Certified", lastReview: "2025-05-20", notes: "Approved for Zakat distribution." },
    { asset: "EthicalFund (ETF)", status: "Pending Review", lastReview: "N/A", notes: "Currently under assessment for Sharia compliance." },
    { asset: "RibaLend (RLN) - Hypothetical", status: "Rejected", lastReview: "2025-04-10", notes: "Involves interest-based lending (Riba)." },
  ],
  transactionMonitoring: {
    totalScreened: 125670,
    flagged: 15,
    resolved: 12,
    pending: 3,
    details: "AI-based system actively monitors transactions for potential Haram associations (e.g., gambling, alcohol). Flagged transactions are reviewed manually."
  },
  fatwas: [
    { id: 1, title: "Fatwa on Staking Rewards", date: "2025-03-01", summary: "Permissibility of staking rewards under specific profit-sharing models.", link: "#" },
    { id: 2, title: "Fatwa on NFT Ownership", date: "2025-04-15", summary: "Guidelines for Halal NFT creation, ownership, and trading.", link: "#" },
  ]
};

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  in: { opacity: 1, y: 0 },
  out: { opacity: 0, y: -20 }
};

const ComplianceDashboardPage = () => {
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
          <ShieldCheck className="h-16 w-16 text-primary" />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="text-5xl font-extrabold mb-3 text-foreground"
        >
          Sharia Compliance Dashboard
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-xl text-muted-foreground max-w-3xl mx-auto"
        >
          Transparency in our commitment to Islamic finance principles. View real-time (conceptual) oversight by our Sharia scholars and audit logs.
        </motion.p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }} className="glassmorphic">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Overall Compliance Status</CardTitle>
            <CheckCircle className="h-6 w-6 text-green-500" />
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-500">{complianceData.overallStatus}</p>
            <p className="text-xs text-muted-foreground">Last Audit: {complianceData.lastAudit}</p>
          </CardContent>
        </MotionCard>
        <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.4 }} className="lg:col-span-2 glassmorphic">
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center"><Users className="mr-2 h-5 w-5 text-primary" /> Our Sharia Advisory Board (Conceptual)</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {complianceData.scholars.map(scholar => (
              <div key={scholar.name} className="text-sm p-2 bg-muted/30 rounded">
                <p className="font-semibold text-foreground">{scholar.name}</p>
                <p className="text-xs text-muted-foreground">{scholar.expertise} - {scholar.affiliation}</p>
              </div>
            ))}
          </CardContent>
        </MotionCard>
      </div>

      <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.5 }} className="mb-8 glassmorphic">
        <CardHeader>
          <CardTitle className="text-xl font-semibold text-foreground">Asset Halal Screening</CardTitle>
          <CardDescription className="text-muted-foreground">Status of assets reviewed for Sharia compliance.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Asset</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Review</TableHead>
                <TableHead>Notes</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {complianceData.assetScreening.map((asset, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium text-foreground">{asset.asset}</TableCell>
                  <TableCell>
                    <Badge variant={asset.status === "Certified" ? "default" : asset.status === "Pending Review" ? "secondary" : "destructive"}
                           className={
                             asset.status === "Certified" ? "bg-green-500/80 hover:bg-green-500" :
                             asset.status === "Pending Review" ? "bg-yellow-500/80 hover:bg-yellow-500 text-black" :
                             "bg-red-500/80 hover:bg-red-500"
                           }>
                      {asset.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{asset.lastReview}</TableCell>
                  <TableCell className="text-muted-foreground text-xs">{asset.notes}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </MotionCard>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.6 }} className="glassmorphic">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground">Transaction Monitoring (AI-Based Conceptual)</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">{complianceData.transactionMonitoring.details}</p>
            <div className="grid grid-cols-2 gap-2 text-sm">
              <p><strong>Total Screened:</strong> {complianceData.transactionMonitoring.totalScreened.toLocaleString()}</p>
              <p className="text-yellow-400"><strong>Flagged:</strong> {complianceData.transactionMonitoring.flagged}</p>
              <p className="text-green-400"><strong>Resolved:</strong> {complianceData.transactionMonitoring.resolved}</p>
              <p className="text-orange-400"><strong>Pending Manual Review:</strong> {complianceData.transactionMonitoring.pending}</p>
            </div>
            <p className="text-xs text-muted-foreground mt-3">Note: This system aims to filter Haram-associated transactions but is not foolproof. User discretion is advised.</p>
          </CardContent>
        </MotionCard>

        <MotionCard initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.7 }} className="glassmorphic">
          <CardHeader>
            <CardTitle className="text-xl font-semibold text-foreground">Fatwa & Compliance Documents</CardTitle>
            <CardDescription className="text-muted-foreground">Guidance from our Sharia board.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {complianceData.fatwas.map(fatwa => (
              <div key={fatwa.id} className="p-3 bg-muted/50 rounded-md hover:bg-muted/70 transition-colors">
                <a href={fatwa.link} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline flex justify-between items-center">
                  {fatwa.title} <ExternalLink className="h-4 w-4 ml-2" />
                </a>
                <p className="text-xs text-muted-foreground mt-1">Date: {fatwa.date}</p>
                <p className="text-sm text-muted-foreground mt-1">{fatwa.summary}</p>
              </div>
            ))}
            <Button variant="outline" className="w-full mt-2">View All Documents</Button>
          </CardContent>
        </MotionCard>
      </div>

      <motion.div 
        className="mt-16 text-center p-6 bg-card/30 rounded-lg glassmorphic"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <MessageSquare className="h-8 w-8 text-primary mx-auto mb-3"/>
        <h2 className="text-2xl font-semibold text-foreground mb-2">Questions about Compliance?</h2>
        <p className="text-muted-foreground max-w-xl mx-auto mb-4">
          We encourage you to reach out to our Sharia compliance team or consult with your trusted religious advisor for any specific queries.
        </p>
        <Button asChild>
            <Link to="/support/contact-us?subject=ComplianceInquiry">Contact Compliance Team</Link>
        </Button>
      </motion.div>
    </motion.div>
  );
};

export default ComplianceDashboardPage;
