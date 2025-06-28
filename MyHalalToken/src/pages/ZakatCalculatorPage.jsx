import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Calculator, 
  DollarSign, 
  Calendar, 
  CheckCircle, 
  AlertTriangle,
  TrendingUp,
  Coins,
  Heart,
  Info
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import web3Service from '@/services/web3Service';

const MotionCard = motion(Card);

const ZakatCalculatorPage = () => {
  const [portfolioValue, setPortfolioValue] = useState('0');
  const [zakatDue, setZakatDue] = useState('0');
  const [isEligible, setIsEligible] = useState(false);
  const [meetsNisab, setMeetsNisab] = useState(false);
  const [zakatHistory, setZakatHistory] = useState(null);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const [manualAmount, setManualAmount] = useState('');
  const { toast } = useToast();

  // Zakat constants
  const ZAKAT_RATE = 2.5; // 2.5%
  const NISAB_THRESHOLD_USD = 5000; // Approximately 85 grams of gold
  const LUNAR_YEAR_DAYS = 354;

  useEffect(() => {
    checkConnection();
    if (web3Service.isConnected) {
      loadZakatData();
    }
  }, []);

  const checkConnection = async () => {
    setConnected(web3Service.isConnected);
    if (web3Service.isConnected) {
      loadZakatData();
    }
  };

  const loadZakatData = async () => {
    setLoading(true);
    try {
      const [portfolio, nisab, history, calculation] = await Promise.all([
        web3Service.getPortfolioValueUSD(),
        web3Service.checkNisabThreshold(),
        web3Service.getZakatHistory(),
        web3Service.calculateZakat()
      ]);

      setPortfolioValue(portfolio);
      setMeetsNisab(nisab);
      setZakatHistory(history);
      setZakatDue(calculation.zakatDue);
      setIsEligible(calculation.isEligible);
    } catch (error) {
      console.error('Error loading zakat data:', error);
      toast({
        title: "Error",
        description: "Failed to load zakat data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const calculateManualZakat = () => {
    const amount = parseFloat(manualAmount);
    if (amount >= NISAB_THRESHOLD_USD) {
      const zakat = (amount * ZAKAT_RATE) / 100;
      return {
        zakatDue: zakat.toFixed(2),
        isEligible: true
      };
    }
    return {
      zakatDue: '0',
      isEligible: false
    };
  };

  const handlePayZakat = async () => {
    if (!connected) {
      toast({
        title: "Not Connected",
        description: "Please connect your wallet first.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      await web3Service.payZakat();
      toast({
        title: "Zakat Paid Successfully! 🎉",
        description: `You have fulfilled your zakat obligation of ${zakatDue} tokens.`,
        action: <CheckCircle className="text-green-500" />,
      });
      loadZakatData(); // Refresh data
    } catch (error) {
      console.error('Error paying zakat:', error);
      toast({
        title: "Payment Failed",
        description: error.message || "Failed to pay zakat. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterHoldings = async () => {
    if (!connected) {
      toast({
        title: "Not Connected",
        description: "Please connect your wallet first.",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    try {
      const balance = await web3Service.getTokenBalance();
      await web3Service.registerHoldings(
        process.env.REACT_APP_TOKEN_ADDRESS,
        balance
      );
      toast({
        title: "Holdings Registered",
        description: "Your token holdings have been registered for zakat calculation.",
      });
      loadZakatData();
    } catch (error) {
      console.error('Error registering holdings:', error);
      toast({
        title: "Registration Failed",
        description: error.message || "Failed to register holdings.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp || timestamp === '0') return 'Never';
    return new Date(parseInt(timestamp) * 1000).toLocaleDateString();
  };

  const getDaysUntilNextZakat = () => {
    if (!zakatHistory || !zakatHistory.nextDue || zakatHistory.nextDue === '0') return 0;
    const nextDue = parseInt(zakatHistory.nextDue) * 1000;
    const now = Date.now();
    const diffMs = nextDue - now;
    return Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  };

  const manualCalculation = calculateManualZakat();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      className="container mx-auto px-4 py-8 space-y-8"
    >
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5 }}
        className="text-center space-y-4"
      >
        <h1 className="text-4xl font-bold text-primary flex items-center justify-center gap-3">
          <Calculator className="h-10 w-10" />
          Zakat Calculator
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Calculate and pay your zakat obligations in accordance with Islamic principles. 
          Zakat is one of the Five Pillars of Islam and a fundamental act of worship.
        </p>
      </motion.div>

      {/* Zakat Information Banner */}
      <MotionCard
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="glassmorphic border-primary/20"
      >
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="space-y-2">
              <div className="flex items-center justify-center">
                <Heart className="h-8 w-8 text-red-500 mr-2" />
                <span className="text-2xl font-bold text-primary">2.5%</span>
              </div>
              <p className="text-sm text-muted-foreground">Zakat Rate</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center">
                <DollarSign className="h-8 w-8 text-green-500 mr-2" />
                <span className="text-2xl font-bold text-primary">${NISAB_THRESHOLD_USD.toLocaleString()}</span>
              </div>
              <p className="text-sm text-muted-foreground">Nisab Threshold (USD)</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center">
                <Calendar className="h-8 w-8 text-blue-500 mr-2" />
                <span className="text-2xl font-bold text-primary">{LUNAR_YEAR_DAYS}</span>
              </div>
              <p className="text-sm text-muted-foreground">Days (Lunar Year)</p>
            </div>
          </div>
        </CardContent>
      </MotionCard>

      <Tabs defaultValue="auto" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="auto">Automatic Calculation</TabsTrigger>
          <TabsTrigger value="manual">Manual Calculation</TabsTrigger>
        </TabsList>

        {/* Automatic Calculation Tab */}
        <TabsContent value="auto" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Portfolio Overview */}
            <MotionCard
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="glassmorphic"
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Portfolio Overview
                </CardTitle>
                <CardDescription>
                  Your current crypto holdings and zakat eligibility
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Total Portfolio Value</span>
                    <span className="text-2xl font-bold text-primary">
                      ${web3Service.formatNumber(portfolioValue)}
                    </span>
                  </div>
                  <Progress 
                    value={Math.min((parseFloat(portfolioValue) / NISAB_THRESHOLD_USD) * 100, 100)} 
                    className="h-2"
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>$0</span>
                    <span>Nisab: ${NISAB_THRESHOLD_USD.toLocaleString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-center mb-1">
                      {meetsNisab ? (
                        <CheckCircle className="h-5 w-5 text-green-500" />
                      ) : (
                        <AlertTriangle className="h-5 w-5 text-yellow-500" />
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground">Nisab Status</p>
                    <p className="font-semibold">
                      {meetsNisab ? 'Eligible' : 'Not Eligible'}
                    </p>
                  </div>
                  <div className="text-center p-3 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-center mb-1">
                      <Coins className="h-5 w-5 text-primary" />
                    </div>
                    <p className="text-xs text-muted-foreground">Zakat Due</p>
                    <p className="font-semibold">{web3Service.formatNumber(zakatDue)} MHT</p>
                  </div>
                </div>

                {!connected && (
                  <Alert>
                    <Info className="h-4 w-4" />
                    <AlertDescription>
                      Connect your wallet to view your actual portfolio and calculate zakat automatically.
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </MotionCard>

            {/* Zakat Payment */}
            <MotionCard
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="glassmorphic"
            >
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="h-5 w-5 text-red-500" />
                  Zakat Payment
                </CardTitle>
                <CardDescription>
                  Fulfill your zakat obligation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEligible && parseFloat(zakatDue) > 0 ? (
                  <div className="space-y-4">
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-200 dark:border-green-800">
                      <div className="flex items-center gap-2 mb-2">
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="font-semibold text-green-700 dark:text-green-300">
                          Zakat Due
                        </span>
                      </div>
                      <p className="text-2xl font-bold text-green-700 dark:text-green-300">
                        {zakatDue} MHT
                      </p>
                      <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                        ≈ ${(parseFloat(zakatDue) * 1.25).toFixed(2)} USD
                      </p>
                    </div>

                    <Button 
                      onClick={handlePayZakat}
                      disabled={loading || !connected}
                      className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
                      size="lg"
                    >
                      {loading ? 'Processing...' : 'Pay Zakat'}
                    </Button>
                  </div>
                ) : (
                  <div className="text-center space-y-4">
                    <div className="p-4 bg-muted/50 rounded-lg">
                      <AlertTriangle className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                      <p className="font-semibold">No Zakat Due</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {!meetsNisab 
                          ? 'Your holdings are below the nisab threshold'
                          : 'You have already paid zakat for this period'
                        }
                      </p>
                    </div>
                    
                    {connected && (
                      <Button 
                        onClick={handleRegisterHoldings}
                        disabled={loading}
                        variant="outline"
                        className="w-full"
                      >
                        {loading ? 'Registering...' : 'Register Holdings'}
                      </Button>
                    )}
                  </div>
                )}

                {zakatHistory && (
                  <div className="space-y-3 pt-4 border-t">
                    <h4 className="font-semibold">Zakat History</h4>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-muted-foreground">Last Payment</p>
                        <p className="font-medium">{formatDate(zakatHistory.lastPayment)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Total Paid</p>
                        <p className="font-medium">{zakatHistory.totalPaid} MHT</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Next Due</p>
                        <p className="font-medium">{formatDate(zakatHistory.nextDue)}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Days Until Due</p>
                        <p className="font-medium">{getDaysUntilNextZakat()} days</p>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </MotionCard>
          </div>
        </TabsContent>

        {/* Manual Calculation Tab */}
        <TabsContent value="manual" className="space-y-6">
          <MotionCard
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="glassmorphic max-w-2xl mx-auto"
          >
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5" />
                Manual Zakat Calculator
              </CardTitle>
              <CardDescription>
                Calculate zakat for any amount manually
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="manual-amount">Total Wealth (USD)</Label>
                <Input
                  id="manual-amount"
                  type="number"
                  placeholder="Enter your total wealth in USD"
                  value={manualAmount}
                  onChange={(e) => setManualAmount(e.target.value)}
                  className="text-lg"
                />
              </div>

              {manualAmount && (
                <div className="space-y-4">
                  <div className="p-4 bg-muted/50 rounded-lg space-y-3">
                    <div className="flex justify-between">
                      <span>Total Wealth:</span>
                      <span className="font-semibold">${parseFloat(manualAmount).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Nisab Threshold:</span>
                      <span className="font-semibold">${NISAB_THRESHOLD_USD.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Eligible for Zakat:</span>
                      <Badge variant={manualCalculation.isEligible ? "default" : "secondary"}>
                        {manualCalculation.isEligible ? "Yes" : "No"}
                      </Badge>
                    </div>
                    {manualCalculation.isEligible && (
                      <div className="flex justify-between text-lg font-bold text-primary">
                        <span>Zakat Due (2.5%):</span>
                        <span>${manualCalculation.zakatDue}</span>
                      </div>
                    )}
                  </div>

                  {!manualCalculation.isEligible && (
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription>
                        Your wealth is below the nisab threshold. Zakat is not obligatory, but voluntary charity (sadaqah) is always encouraged.
                      </AlertDescription>
                    </Alert>
                  )}
                </div>
              )}
            </CardContent>
          </MotionCard>
        </TabsContent>
      </Tabs>

      {/* Educational Information */}
      <MotionCard
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="glassmorphic"
      >
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="h-5 w-5" />
            About Zakat
          </CardTitle>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">What is Zakat?</h4>
              <p className="text-sm text-muted-foreground">
                Zakat is one of the Five Pillars of Islam and represents a mandatory charitable contribution. 
                It purifies wealth and helps redistribute resources to those in need.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Nisab Threshold</h4>
              <p className="text-sm text-muted-foreground">
                The nisab is the minimum amount of wealth a Muslim must have before being obligated to pay zakat. 
                It's equivalent to 85 grams of gold or approximately $5,000 USD.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Calculation Period</h4>
              <p className="text-sm text-muted-foreground">
                Zakat is calculated annually based on the Islamic lunar calendar (354 days). 
                You must hold wealth above the nisab for a full lunar year.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Rate & Distribution</h4>
              <p className="text-sm text-muted-foreground">
                The standard zakat rate is 2.5% of eligible wealth. 
                It should be distributed to the eight categories mentioned in the Quran.
              </p>
            </div>
          </div>
        </CardContent>
      </MotionCard>
    </motion.div>
  );
};

export default ZakatCalculatorPage;
