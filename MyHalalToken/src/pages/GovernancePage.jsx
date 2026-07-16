import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Vote, 
  Users, 
  FileText, 
  CheckCircle, 
  XCircle,
  Clock,
  TrendingUp,
  Shield,
  Info,
  Plus
} from 'lucide-react';
import { useToast } from '@/components/ui/use-toast';
import web3Service from '@/services/web3Service';

const MotionCard = motion(Card);

const ProposalType = {
  GENERAL: 0,
  COMPLIANCE_UPDATE: 1,
  FEE_CHANGE: 2,
  TOKEN_LISTING: 3,
  EMERGENCY: 4
};

const VoteType = {
  FOR: 0,
  AGAINST: 1,
  ABSTAIN: 2
};

const GovernancePage = () => {
  const [votingPower, setVotingPower] = useState('0');
  const [proposals, setProposals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [connected, setConnected] = useState(false);
  const [showNewProposal, setShowNewProposal] = useState(false);
  const [newProposal, setNewProposal] = useState({
    title: '',
    description: '',
    type: ProposalType.GENERAL,
    executionData: '0x'
  });
  const { toast } = useToast();

  useEffect(() => {
    checkConnection();
    if (web3Service.isConnected) {
      loadGovernanceData();
    }
  }, []);

  const checkConnection = async () => {
    setConnected(web3Service.isConnected);
    if (web3Service.isConnected) {
      loadGovernanceData();
    }
  };

  const loadGovernanceData = async () => {
    setLoading(true);
    try {
      const power = await web3Service.getVotingPower();
      setVotingPower(power);
      
      // Load active proposals (this is a mock - you'll need to implement proposal listing)
      const activeProposals = [];
      for (let i = 1; i <= 5; i++) {
        const proposal = await web3Service.getProposal(i);
        if (proposal && !proposal.executed && !proposal.cancelled) {
          activeProposals.push(proposal);
        }
      }
      setProposals(activeProposals);
    } catch (error) {
      console.error('Error loading governance data:', error);
      toast({
        title: "Error",
        description: "Failed to load governance data. Please try again.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProposal = async () => {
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
      await web3Service.createProposal(
        newProposal.title,
        newProposal.description,
        newProposal.type,
        newProposal.executionData
      );
      
      toast({
        title: "Proposal Created",
        description: "Your proposal has been created successfully.",
        action: <CheckCircle className="text-green-500" />,
      });
      
      setShowNewProposal(false);
      setNewProposal({
        title: '',
        description: '',
        type: ProposalType.GENERAL,
        executionData: '0x'
      });
      loadGovernanceData();
    } catch (error) {
      console.error('Error creating proposal:', error);
      toast({
        title: "Creation Failed",
        description: error.message || "Failed to create proposal.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (proposalId, voteType) => {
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
      await web3Service.castVote(proposalId, voteType);
      toast({
        title: "Vote Cast Successfully",
        description: "Your vote has been recorded.",
        action: <CheckCircle className="text-green-500" />,
      });
      loadGovernanceData();
    } catch (error) {
      console.error('Error casting vote:', error);
      toast({
        title: "Vote Failed",
        description: error.message || "Failed to cast vote.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleExecuteProposal = async (proposalId) => {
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
      await web3Service.executeProposal(proposalId);
      toast({
        title: "Proposal Executed",
        description: "The proposal has been executed successfully.",
        action: <CheckCircle className="text-green-500" />,
      });
      loadGovernanceData();
    } catch (error) {
      console.error('Error executing proposal:', error);
      toast({
        title: "Execution Failed",
        description: error.message || "Failed to execute proposal.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const getProposalTypeLabel = (type) => {
    switch (type) {
      case ProposalType.GENERAL:
        return { label: 'General', color: 'bg-blue-500' };
      case ProposalType.COMPLIANCE_UPDATE:
        return { label: 'Compliance', color: 'bg-green-500' };
      case ProposalType.FEE_CHANGE:
        return { label: 'Fee Change', color: 'bg-yellow-500' };
      case ProposalType.TOKEN_LISTING:
        return { label: 'Token Listing', color: 'bg-purple-500' };
      case ProposalType.EMERGENCY:
        return { label: 'Emergency', color: 'bg-red-500' };
      default:
        return { label: 'Unknown', color: 'bg-gray-500' };
    }
  };

  const formatTimeLeft = (endTime) => {
    const now = Math.floor(Date.now() / 1000);
    const timeLeft = parseInt(endTime) - now;
    if (timeLeft <= 0) return 'Ended';
    
    const days = Math.floor(timeLeft / 86400);
    const hours = Math.floor((timeLeft % 86400) / 3600);
    
    if (days > 0) return `${days}d ${hours}h left`;
    return `${hours}h left`;
  };

  const calculateProgress = (forVotes, againstVotes, abstainVotes) => {
    const total = parseFloat(forVotes) + parseFloat(againstVotes) + parseFloat(abstainVotes);
    if (total === 0) return 0;
    return (parseFloat(forVotes) / total) * 100;
  };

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
          <Vote className="h-10 w-10" />
          Platform Governance
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Participate in the decentralized governance of MyHalal platform. 
          Vote on proposals and help shape the future of halal DeFi.
        </p>
      </motion.div>

      {/* Governance Overview */}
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
                <TrendingUp className="h-8 w-8 text-primary mr-2" />
                <span className="text-2xl font-bold text-primary">
                  {web3Service.formatNumber(votingPower)} MHG
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Your Voting Power</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center">
                <FileText className="h-8 w-8 text-blue-500 mr-2" />
                <span className="text-2xl font-bold text-primary">
                  {proposals.length}
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Active Proposals</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-center">
                <Users className="h-8 w-8 text-green-500 mr-2" />
                <span className="text-2xl font-bold text-primary">
                  {web3Service.formatNumber(100000)} MHG
                </span>
              </div>
              <p className="text-sm text-muted-foreground">Proposal Threshold</p>
            </div>
          </div>
        </CardContent>
      </MotionCard>

      {/* Create Proposal Button */}
      <div className="flex justify-end">
        <Dialog open={showNewProposal} onOpenChange={setShowNewProposal}>
          <DialogTrigger asChild>
            <Button 
              className="bg-gradient-to-r from-primary to-primary/80"
              size="lg"
              disabled={!connected || loading}
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Proposal
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle>Create New Proposal</DialogTitle>
            </DialogHeader>
            <div className="space-y-6 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  value={newProposal.title}
                  onChange={(e) => setNewProposal({ ...newProposal, title: e.target.value })}
                  placeholder="Enter proposal title"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={newProposal.description}
                  onChange={(e) => setNewProposal({ ...newProposal, description: e.target.value })}
                  placeholder="Describe your proposal"
                  rows={5}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Proposal Type</Label>
                <Select
                  value={newProposal.type.toString()}
                  onValueChange={(value) => setNewProposal({ ...newProposal, type: parseInt(value) })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select proposal type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">General</SelectItem>
                    <SelectItem value="1">Compliance Update</SelectItem>
                    <SelectItem value="2">Fee Change</SelectItem>
                    <SelectItem value="3">Token Listing</SelectItem>
                    <SelectItem value="4">Emergency</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button 
                onClick={handleCreateProposal}
                disabled={loading || !newProposal.title || !newProposal.description}
                className="w-full"
              >
                {loading ? 'Creating...' : 'Create Proposal'}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Active Proposals */}
      <div className="grid grid-cols-1 gap-6">
        {proposals.map((proposal) => (
          <MotionCard
            key={proposal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="glassmorphic"
          >
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-xl mb-1">{proposal.title}</CardTitle>
                  <CardDescription className="flex items-center gap-2">
                    <Badge className={getProposalTypeLabel(proposal.proposalType).color}>
                      {getProposalTypeLabel(proposal.proposalType).label}
                    </Badge>
                    <span>•</span>
                    <span>ID: {proposal.id}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {formatTimeLeft(proposal.endTime)}
                    </span>
                  </CardDescription>
                </div>
                <Badge variant={parseInt(proposal.endTime) * 1000 > Date.now() ? "outline" : "secondary"}>
                  {parseInt(proposal.endTime) * 1000 > Date.now() ? "Active" : "Ended"}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground">{proposal.description}</p>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>For: {web3Service.formatNumber(proposal.forVotes)} MHG</span>
                  <span>Against: {web3Service.formatNumber(proposal.againstVotes)} MHG</span>
                </div>
                <Progress 
                  value={calculateProgress(
                    proposal.forVotes,
                    proposal.againstVotes,
                    proposal.abstainVotes
                  )}
                  className="h-2"
                />
                <div className="text-xs text-muted-foreground text-right">
                  Abstain: {web3Service.formatNumber(proposal.abstainVotes)} MHG
                </div>
              </div>

              {parseInt(proposal.endTime) * 1000 > Date.now() ? (
                <div className="flex gap-3">
                  <Button
                    onClick={() => handleVote(proposal.id, VoteType.FOR)}
                    variant="outline"
                    className="flex-1"
                    disabled={loading || !connected}
                  >
                    <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                    For
                  </Button>
                  <Button
                    onClick={() => handleVote(proposal.id, VoteType.AGAINST)}
                    variant="outline"
                    className="flex-1"
                    disabled={loading || !connected}
                  >
                    <XCircle className="h-4 w-4 mr-2 text-red-500" />
                    Against
                  </Button>
                  <Button
                    onClick={() => handleVote(proposal.id, VoteType.ABSTAIN)}
                    variant="outline"
                    className="flex-1"
                    disabled={loading || !connected}
                  >
                    <Shield className="h-4 w-4 mr-2 text-yellow-500" />
                    Abstain
                  </Button>
                </div>
              ) : (
                <Button
                  onClick={() => handleExecuteProposal(proposal.id)}
                  className="w-full"
                  disabled={loading || !connected || proposal.executed}
                >
                  {proposal.executed ? 'Executed' : 'Execute Proposal'}
                </Button>
              )}
            </CardContent>
          </MotionCard>
        ))}

        {proposals.length === 0 && (
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              No active proposals at the moment. Create a new proposal to get started!
            </AlertDescription>
          </Alert>
        )}
      </div>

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
            About Governance
          </CardTitle>
        </CardHeader>
        <CardContent className="prose dark:prose-invert max-w-none">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2">Voting Power</h4>
              <p className="text-sm text-muted-foreground">
                Your voting power is determined by the number of MHG tokens you hold. 
                The more tokens you have, the more influence you have in governance decisions.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Proposal Types</h4>
              <p className="text-sm text-muted-foreground">
                Different types of proposals require different levels of consensus. 
                Emergency proposals have shorter voting periods, while compliance updates require Sharia board approval.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Voting Period</h4>
              <p className="text-sm text-muted-foreground">
                Standard proposals have a 7-day voting period. 
                After voting ends, there's a 2-day timelock before execution to ensure transparency and security.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2">Execution</h4>
              <p className="text-sm text-muted-foreground">
                Proposals that reach quorum and have majority support can be executed after the voting period. 
                Anyone can trigger execution of a passed proposal.
              </p>
            </div>
          </div>
        </CardContent>
      </MotionCard>
    </motion.div>
  );
};

export default GovernancePage;
