// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/governance/utils/Votes.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title GovernanceToken
 * @dev ERC20 token with voting capabilities for MyHalal platform governance
 */
contract GovernanceToken is ERC20, ERC20Permit, Votes, Ownable, ReentrancyGuard {
    // Proposal structure
    struct Proposal {
        uint256 id;
        address proposer;
        string title;
        string description;
        uint256 startBlock;
        uint256 endBlock;
        uint256 forVotes;
        uint256 againstVotes;
        uint256 abstainVotes;
        bool executed;
        bool cancelled;
        uint256 proposalType;
        bytes executionData;
    }
    
    struct Receipt {
        bool hasVoted;
        uint8 support;
        uint256 votes;
    }
    
    enum ProposalState {
        PENDING,
        ACTIVE,
        CANCELLED,
        DEFEATED,
        SUCCEEDED,
        EXECUTED
    }
    
    // Governance parameters
    uint256 public votingDelay = 1; // 1 block
    uint256 public votingPeriod = 50400; // ~1 week in blocks
    uint256 public proposalThreshold = 100000 * 10**18; // 100k tokens to create proposal
    bool public paused;
    
    // Proposal tracking
    uint256 public proposalCount;
    mapping(uint256 => Proposal) public proposals;
    mapping(uint256 => mapping(address => Receipt)) public receipts;
    
    // Events
    event ProposalCreated(
        uint256 indexed proposalId,
        address indexed proposer,
        string title,
        uint256 proposalType,
        uint256 startBlock,
        uint256 endBlock
    );
    
    event VoteCast(
        address indexed voter,
        uint256 indexed proposalId,
        uint8 support,
        uint256 weight
    );
    
    event ProposalExecuted(uint256 indexed proposalId);
    event ProposalCancelled(uint256 indexed proposalId);

    error EnforcedPause();

    constructor(address initialOwner) 
        ERC20("MyHalal Governance", "MHG")
        ERC20Permit("MyHalal Governance")
        Ownable(initialOwner)
    {
        // Mint initial supply to owner
        _mint(initialOwner, 1000000 * 10**decimals()); // 1M tokens
        // Delegate votes to self
        _delegate(initialOwner, initialOwner);
    }

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
        // Auto-delegate votes to self if not already delegated
        if (delegates(to) == address(0)) {
            _delegate(to, to);
        }
    }

    function burn(uint256 amount) external {
        _burn(msg.sender, amount);
    }

    function burnFrom(address account, uint256 amount) external {
        _spendAllowance(account, msg.sender, amount);
        _burn(account, amount);
    }
    
    // Pause functionality
    function pause() external onlyOwner {
        paused = true;
    }

    function unpause() external onlyOwner {
        paused = false;
    }

    modifier whenNotPaused() {
        if (paused) {
            revert EnforcedPause();
        }
        _;
    }

    // Governance parameter updates
    function updateVotingDelay(uint256 newDelay) external onlyOwner {
        votingDelay = newDelay;
    }

    function updateVotingPeriod(uint256 newPeriod) external onlyOwner {
        votingPeriod = newPeriod;
    }

    function updateProposalThreshold(uint256 newThreshold) external onlyOwner {
        proposalThreshold = newThreshold;
    }

    // Quorum calculation (4% of total supply)
    function quorum() public view returns (uint256) {
        return totalSupply() * 4 / 100;
    }
    
    /**
     * @dev Create a new governance proposal
     */
    function createProposal(
        string memory title,
        string memory description,
        uint256 proposalType,
        bytes memory executionData
    ) external whenNotPaused returns (uint256) {
        require(getVotes(msg.sender) >= proposalThreshold, "Insufficient voting power to create proposal");
        require(bytes(title).length > 0, "Title cannot be empty");
        require(bytes(description).length > 0, "Description cannot be empty");
        
        proposalCount++;
        uint256 proposalId = proposalCount;
        
        uint256 startBlock = block.number + votingDelay;
        uint256 endBlock = startBlock + votingPeriod;
        
        proposals[proposalId] = Proposal({
            id: proposalId,
            proposer: msg.sender,
            title: title,
            description: description,
            startBlock: startBlock,
            endBlock: endBlock,
            forVotes: 0,
            againstVotes: 0,
            abstainVotes: 0,
            executed: false,
            cancelled: false,
            proposalType: proposalType,
            executionData: executionData
        });
        
        emit ProposalCreated(proposalId, msg.sender, title, proposalType, startBlock, endBlock);
        
        return proposalId;
    }
    
    /**
     * @dev Cast a vote on a proposal
     */
    function castVote(uint256 proposalId, uint8 support) external {
        require(proposalId <= proposalCount && proposalId > 0, "Proposal does not exist");
        require(!receipts[proposalId][msg.sender].hasVoted, "Already voted");
        
        Proposal storage proposal = proposals[proposalId];
        require(block.number >= proposal.startBlock, "Voting not started");
        require(block.number <= proposal.endBlock, "Voting period has ended");
        require(!proposal.cancelled, "Proposal is cancelled");
        
        uint256 weight = getVotes(msg.sender);
        require(weight > 0, "No voting power");
        
        receipts[proposalId][msg.sender] = Receipt({
            hasVoted: true,
            support: support,
            votes: weight
        });
        
        if (support == 0) {
            proposal.forVotes += weight;
        } else if (support == 1) {
            proposal.againstVotes += weight;
        } else if (support == 2) {
            proposal.abstainVotes += weight;
        } else {
            revert("Invalid vote type");
        }
        
        emit VoteCast(msg.sender, proposalId, support, weight);
    }
    
    /**
     * @dev Execute a passed proposal
     */
    function executeProposal(uint256 proposalId) external nonReentrant {
        require(proposalId <= proposalCount && proposalId > 0, "Proposal does not exist");
        
        Proposal storage proposal = proposals[proposalId];
        require(block.number > proposal.endBlock, "Voting period not ended");
        require(!proposal.executed, "Proposal already executed");
        require(!proposal.cancelled, "Proposal is cancelled");
        require(hasProposalPassed(proposalId), "Proposal has not passed");
        
        proposal.executed = true;
        
        // Execute proposal logic
        if (proposal.executionData.length > 0) {
            (bool success,) = address(this).call(proposal.executionData);
            require(success, "Execution failed");
        }
        
        emit ProposalExecuted(proposalId);
    }
    
    /**
     * @dev Cancel a proposal
     */
    function cancelProposal(uint256 proposalId) external {
        require(proposalId <= proposalCount && proposalId > 0, "Proposal does not exist");
        
        Proposal storage proposal = proposals[proposalId];
        require(
            msg.sender == proposal.proposer || msg.sender == owner(),
            "Only proposer or owner can cancel"
        );
        require(!proposal.executed, "Cannot cancel executed proposal");
        require(!proposal.cancelled, "Already cancelled");
        
        proposal.cancelled = true;
        
        emit ProposalCancelled(proposalId);
    }

    /**
     * @dev Get proposal details
     */
    function getProposal(uint256 proposalId) 
        external 
        view 
        returns (
            uint256 id,
            address proposer,
            string memory title,
            string memory description,
            uint256 startBlock,
            uint256 endBlock,
            uint256 forVotes,
            uint256 againstVotes,
            uint256 abstainVotes,
            bool executed,
            bool cancelled,
            uint256 proposalType
        ) 
    {
        require(proposalId <= proposalCount && proposalId > 0, "Invalid proposal ID");
        
        Proposal memory proposal = proposals[proposalId];
        
        return (
            proposal.id,
            proposal.proposer,
            proposal.title,
            proposal.description,
            proposal.startBlock,
            proposal.endBlock,
            proposal.forVotes,
            proposal.againstVotes,
            proposal.abstainVotes,
            proposal.executed,
            proposal.cancelled,
            proposal.proposalType
        );
    }

    /**
     * @dev Get proposal state
     */
    function getProposalState(uint256 proposalId) external view returns (ProposalState) {
        require(proposalId <= proposalCount && proposalId > 0, "Invalid proposal ID");
        
        Proposal memory proposal = proposals[proposalId];
        
        if (proposal.cancelled) {
            return ProposalState.CANCELLED;
        }
        
        if (proposal.executed) {
            return ProposalState.EXECUTED;
        }
        
        if (block.number <= proposal.startBlock) {
            return ProposalState.PENDING;
        }
        
        if (block.number <= proposal.endBlock) {
            return ProposalState.ACTIVE;
        }
        
        if (hasProposalPassed(proposalId)) {
            return ProposalState.SUCCEEDED;
        }
        
        return ProposalState.DEFEATED;
    }

    /**
     * @dev Get vote receipt for a voter
     */
    function getReceipt(uint256 proposalId, address voter) 
        external 
        view 
        returns (Receipt memory) 
    {
        return receipts[proposalId][voter];
    }
    
    /**
     * @dev Check if proposal has passed
     */
    function hasProposalPassed(uint256 proposalId) public view returns (bool) {
        require(proposalId <= proposalCount && proposalId > 0, "Invalid proposal ID");
        
        Proposal memory proposal = proposals[proposalId];
        
        if (proposal.cancelled || proposal.executed) {
            return false;
        }
        
        // Only check if voting period has ended
        if (block.number <= proposal.endBlock) {
            return false;
        }
        
        uint256 totalVotes = proposal.forVotes + proposal.againstVotes + proposal.abstainVotes;
        return proposal.forVotes > proposal.againstVotes && totalVotes >= quorum();
    }
    
    /**
     * @dev Get voting power of an address
     */
    function getVotingPower(address account) external view returns (uint256) {
        return getVotes(account);
    }

    // Required overrides
    function _update(address from, address to, uint256 amount)
        internal
        virtual
        override(ERC20)
    {
        super._update(from, to, amount);
        _transferVotingUnits(from, to, amount);
    }

    function nonces(address owner) 
        public 
        view 
        virtual 
        override(ERC20Permit, Nonces) 
        returns (uint256) 
    {
        return super.nonces(owner);
    }

    function _getVotingUnits(address account) internal view virtual override returns (uint256) {
        return balanceOf(account);
    }

    function clock() public view virtual override returns (uint48) {
        return uint48(block.timestamp);
    }

    function CLOCK_MODE() public pure virtual override returns (string memory) {
        return "mode=timestamp";
    }
}
