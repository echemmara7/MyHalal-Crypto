// Governance proposal
export interface Proposal {
  id: string;
  proposer: string;
  title: string;
  description: string;
  startTime: number;
  endTime: number;
  forVotes: string;
  againstVotes: string;
  abstainVotes: string;
  executed: boolean;
  cancelled: boolean;
  proposalType: ProposalType;
  executionData?: string;
  status: ProposalStatus;
  votes?: Vote[];
}

// Proposal type
export enum ProposalType {
  PARAMETER_CHANGE = 'parameter_change',
  TREASURY = 'treasury',
  CONTRACT_UPGRADE = 'contract_upgrade',
  TEXT = 'text',
  OTHER = 'other',
}

// Proposal status
export enum ProposalStatus {
  PENDING = 'pending',
  ACTIVE = 'active',
  SUCCEEDED = 'succeeded',
  DEFEATED = 'defeated',
  EXECUTED = 'executed',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
}

// Vote type
export enum VoteType {
  FOR = 0,
  AGAINST = 1,
  ABSTAIN = 2,
}

// Vote
export interface Vote {
  voter: string;
  voteType: VoteType;
  weight: string;
  reason?: string;
  timestamp: number;
}

// Governance stats
export interface GovernanceStats {
  totalProposals: number;
  activeProposals: number;
  totalVotes: number;
  participationRate: number; // 0-100 percentage
  topVoters: {
    address: string;
    votingPower: string;
  }[];
}

// Voting power
export interface VotingPower {
  address: string;
  power: string;
  delegatedFrom: string[];
  delegatedTo?: string;
  percentage: number; // of total supply
}