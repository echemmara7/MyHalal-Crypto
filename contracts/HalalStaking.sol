// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

/**
 * @title HalalStaking
 * @dev Enhanced contract for staking MyHalal tokens with tiered rewards and halal-compliant features
 */
contract HalalStaking is Ownable, ReentrancyGuard {
    using SafeERC20 for IERC20;

    // Staking tier structure
    struct StakingTier {
        uint256 minAmount;
        uint256 rewardMultiplier; // Multiplier in basis points (10000 = 1x)
        uint256 minimumPeriod;
        string name;
    }
    
    // User staking information
    struct UserStake {
        uint256 amount;
        uint256 stakingTimestamp;
        uint256 lastRewardClaim;
        uint256 totalRewardsClaimed;
        uint8 tier;
        bool isActive;
    }

    // The token being staked
    IERC20 public stakingToken;
    
    // Base reward rate (tokens per second)
    uint256 public baseRewardRate;
    
    // Last time rewards were updated
    uint256 public lastUpdateTime;
    
    // Reward per token stored for each tier
    mapping(uint8 => uint256) public rewardPerTokenStored;
    
    // User reward per token paid for each tier
    mapping(address => mapping(uint8 => uint256)) public userRewardPerTokenPaid;
    
    // User rewards
    mapping(address => uint256) public rewards;
    
    // Total staked amount per tier
    mapping(uint8 => uint256) public totalSupplyPerTier;
    
    // User staking information
    mapping(address => UserStake) public userStakes;
    
    // Staking tiers
    mapping(uint8 => StakingTier) public stakingTiers;
    uint8 public tierCount;
    
    // Emergency pause
    bool public paused = false;
    
    // Compliance features
    bool public complianceEnabled = true;
    mapping(address => bool) public blacklistedUsers;

    // Events
    event Staked(address indexed user, uint256 amount, uint8 tier);
    event Withdrawn(address indexed user, uint256 amount);
    event RewardPaid(address indexed user, uint256 reward);
    event RewardRateUpdated(uint256 newRate);
    event TierAdded(uint8 tier, uint256 minAmount, uint256 multiplier, uint256 period, string name);
    event TierUpdated(uint8 tier, uint256 minAmount, uint256 multiplier, uint256 period);
    event UserBlacklisted(address indexed user);
    event UserWhitelisted(address indexed user);
    event EmergencyPause(bool paused);

    constructor(address _stakingToken, address initialOwner) Ownable(initialOwner) {
        stakingToken = IERC20(_stakingToken);
        baseRewardRate = (10 * 10**18) / uint256(1 days); // 10 tokens per day base rate
        
        // Initialize default tiers
        _addTier(0, 0, 10000, 7 days, "Bronze"); // 1x multiplier, 7 days
        _addTier(1, 1000 * 10**18, 12000, 14 days, "Silver"); // 1.2x multiplier, 14 days
        _addTier(2, 5000 * 10**18, 15000, 30 days, "Gold"); // 1.5x multiplier, 30 days
        _addTier(3, 10000 * 10**18, 20000, 90 days, "Platinum"); // 2x multiplier, 90 days
    }
    
    modifier notPaused() {
        require(!paused, "Contract is paused");
        _;
    }
    
    modifier notBlacklisted() {
        require(!blacklistedUsers[msg.sender], "User is blacklisted");
        _;
    }
    
    modifier complianceCheck() {
        if (complianceEnabled) {
            require(!blacklistedUsers[msg.sender], "User is blacklisted");
        }
        _;
    }

    /**
     * @dev Add a new staking tier
     */
    function _addTier(
        uint8 tier,
        uint256 minAmount,
        uint256 multiplier,
        uint256 period,
        string memory name
    ) internal {
        stakingTiers[tier] = StakingTier({
            minAmount: minAmount,
            rewardMultiplier: multiplier,
            minimumPeriod: period,
            name: name
        });
        
        if (tier >= tierCount) {
            tierCount = tier + 1;
        }
        
        emit TierAdded(tier, minAmount, multiplier, period, name);
    }
    
    /**
     * @dev Add a new staking tier (only owner)
     */
    function addStakingTier(
        uint8 tier,
        uint256 minAmount,
        uint256 multiplier,
        uint256 period,
        string memory name
    ) external onlyOwner {
        require(multiplier >= 10000, "Multiplier must be at least 1x");
        require(period >= 1 days, "Minimum period must be at least 1 day");
        
        _addTier(tier, minAmount, multiplier, period, name);
    }
    
    /**
     * @dev Update existing staking tier
     */
    function updateStakingTier(
        uint8 tier,
        uint256 minAmount,
        uint256 multiplier,
        uint256 period
    ) external onlyOwner {
        require(tier < tierCount, "Tier does not exist");
        require(multiplier >= 10000, "Multiplier must be at least 1x");
        require(period >= 1 days, "Minimum period must be at least 1 day");
        
        stakingTiers[tier].minAmount = minAmount;
        stakingTiers[tier].rewardMultiplier = multiplier;
        stakingTiers[tier].minimumPeriod = period;
        
        emit TierUpdated(tier, minAmount, multiplier, period);
    }
    
    /**
     * @dev Determine the appropriate tier for a staking amount
     */
    function getTierForAmount(uint256 amount) public view returns (uint8) {
        uint8 appropriateTier = 0;
        
        for (uint8 i = 0; i < tierCount; i++) {
            if (amount >= stakingTiers[i].minAmount) {
                appropriateTier = i;
            }
        }
        
        return appropriateTier;
    }
    
    /**
     * @dev Update reward variables for a specific tier
     */
    modifier updateReward(address account, uint8 tier) {
        rewardPerTokenStored[tier] = rewardPerToken(tier);
        lastUpdateTime = block.timestamp;
        
        if (account != address(0)) {
            rewards[account] = earned(account);
            userRewardPerTokenPaid[account][tier] = rewardPerTokenStored[tier];
        }
        _;
    }

    /**
     * @dev Calculate the reward per token for a specific tier
     */
    function rewardPerToken(uint8 tier) public view returns (uint256) {
        if (totalSupplyPerTier[tier] == 0) {
            return rewardPerTokenStored[tier];
        }
        
        uint256 tierMultiplier = stakingTiers[tier].rewardMultiplier;
        uint256 tierRewardRate = (baseRewardRate * tierMultiplier) / 10000;
        
        return rewardPerTokenStored[tier] + (
            ((block.timestamp - lastUpdateTime) * tierRewardRate * 1e18) / totalSupplyPerTier[tier]
        );
    }

    /**
     * @dev Calculate earned rewards for an account
     */
    function earned(address account) public view returns (uint256) {
        UserStake memory userStake = userStakes[account];
        
        if (!userStake.isActive || userStake.amount == 0) {
            return rewards[account];
        }
        
        uint8 tier = userStake.tier;
        uint256 userBalance = userStake.amount;
        
        return (
            (userBalance * (rewardPerToken(tier) - userRewardPerTokenPaid[account][tier])) / 1e18
        ) + rewards[account];
    }

    /**
     * @dev Stake tokens with automatic tier assignment
     */
    function stake(uint256 amount) external nonReentrant notPaused complianceCheck {
        require(amount > 0, "Cannot stake 0");
        
        uint8 tier = getTierForAmount(amount);
        
        // Update rewards before changing balances
        _updateRewardForUser(msg.sender, tier);
        
        UserStake storage userStake = userStakes[msg.sender];
        
        // If user already has a stake, add to existing
        if (userStake.isActive) {
            // Remove from old tier totals
            totalSupplyPerTier[userStake.tier] -= userStake.amount;
            
            // Update stake amount
            userStake.amount += amount;
            
            // Recalculate tier based on new total amount
            uint8 newTier = getTierForAmount(userStake.amount);
            userStake.tier = newTier;
            
            // Add to new tier totals
            totalSupplyPerTier[newTier] += userStake.amount;
        } else {
            // New stake
            userStake.amount = amount;
            userStake.stakingTimestamp = block.timestamp;
            userStake.lastRewardClaim = block.timestamp;
            userStake.tier = tier;
            userStake.isActive = true;
            
            totalSupplyPerTier[tier] += amount;
        }
        
        stakingToken.safeTransferFrom(msg.sender, address(this), amount);
        emit Staked(msg.sender, amount, userStake.tier);
    }

    /**
     * @dev Withdraw staked tokens
     */
    function withdraw(uint256 amount) public nonReentrant notPaused {
        require(amount > 0, "Cannot withdraw 0");
        
        UserStake storage userStake = userStakes[msg.sender];
        require(userStake.isActive, "No active stake");
        require(userStake.amount >= amount, "Insufficient staked amount");
        
        uint8 tier = userStake.tier;
        uint256 minimumPeriod = stakingTiers[tier].minimumPeriod;
        
        require(
            block.timestamp >= userStake.stakingTimestamp + minimumPeriod,
            "Minimum staking period not met"
        );
        
        // Update rewards before changing balances
        _updateRewardForUser(msg.sender, tier);
        
        // Update stake
        userStake.amount -= amount;
        totalSupplyPerTier[tier] -= amount;
        
        // If withdrawing all, deactivate stake
        if (userStake.amount == 0) {
            userStake.isActive = false;
        } else {
            // Recalculate tier for remaining amount
            uint8 newTier = getTierForAmount(userStake.amount);
            if (newTier != tier) {
                totalSupplyPerTier[tier] -= userStake.amount;
                totalSupplyPerTier[newTier] += userStake.amount;
                userStake.tier = newTier;
            }
        }
        
        stakingToken.safeTransfer(msg.sender, amount);
        emit Withdrawn(msg.sender, amount);
    }

    /**
     * @dev Claim rewards
     */
    function getReward() public nonReentrant notPaused complianceCheck {
        UserStake storage userStake = userStakes[msg.sender];
        require(userStake.isActive, "No active stake");
        
        uint8 tier = userStake.tier;
        _updateRewardForUser(msg.sender, tier);
        
        uint256 reward = rewards[msg.sender];
        if (reward > 0) {
            rewards[msg.sender] = 0;
            userStake.totalRewardsClaimed += reward;
            userStake.lastRewardClaim = block.timestamp;
            
            stakingToken.safeTransfer(msg.sender, reward);
            emit RewardPaid(msg.sender, reward);
        }
    }
    
    /**
     * @dev Internal function to update rewards for a user
     */
    function _updateRewardForUser(address account, uint8 tier) internal {
        rewardPerTokenStored[tier] = rewardPerToken(tier);
        lastUpdateTime = block.timestamp;
        
        if (account != address(0)) {
            rewards[account] = earned(account);
            userRewardPerTokenPaid[account][tier] = rewardPerTokenStored[tier];
        }
    }

    /**
     * @dev Exit: withdraw all + claim rewards
     */
    function exit() external {
        UserStake memory userStake = userStakes[msg.sender];
        if (userStake.isActive && userStake.amount > 0) {
            withdraw(userStake.amount);
        }
        getReward();
    }

    /**
     * @dev Update base reward rate (only owner)
     */
    function setBaseRewardRate(uint256 _rewardRate) external onlyOwner {
        require(_rewardRate > 0, "Reward rate must be greater than 0");
        
        // Update all tier rewards before changing rate
        for (uint8 i = 0; i < tierCount; i++) {
            rewardPerTokenStored[i] = rewardPerToken(i);
        }
        lastUpdateTime = block.timestamp;
        
        baseRewardRate = _rewardRate;
        emit RewardRateUpdated(_rewardRate);
    }
    
    /**
     * @dev Emergency pause/unpause (only owner)
     */
    function setPaused(bool _paused) external onlyOwner {
        paused = _paused;
        emit EmergencyPause(_paused);
    }
    
    /**
     * @dev Blacklist/whitelist user for compliance (only owner)
     */
    function setUserBlacklist(address user, bool blacklisted) external onlyOwner {
        blacklistedUsers[user] = blacklisted;
        
        if (blacklisted) {
            emit UserBlacklisted(user);
        } else {
            emit UserWhitelisted(user);
        }
    }
    
    /**
     * @dev Enable/disable compliance checks (only owner)
     */
    function setComplianceEnabled(bool enabled) external onlyOwner {
        complianceEnabled = enabled;
    }
    
    /**
     * @dev Get staked balance of an account
     */
    function balanceOf(address account) external view returns (uint256) {
        return userStakes[account].amount;
    }
    
    /**
     * @dev Get total staked supply across all tiers
     */
    function totalSupply() external view returns (uint256) {
        uint256 total = 0;
        for (uint8 i = 0; i < tierCount; i++) {
            total += totalSupplyPerTier[i];
        }
        return total;
    }
    
    /**
     * @dev Get user's complete staking information
     */
    function getUserStakeInfo(address account) 
        external 
        view 
        returns (
            uint256 amount,
            uint256 stakingTimestamp,
            uint256 lastRewardClaim,
            uint256 totalRewardsClaimed,
            uint8 tier,
            bool isActive,
            uint256 pendingRewards,
            uint256 timeUntilWithdraw
        ) 
    {
        UserStake memory userStake = userStakes[account];
        
        amount = userStake.amount;
        stakingTimestamp = userStake.stakingTimestamp;
        lastRewardClaim = userStake.lastRewardClaim;
        totalRewardsClaimed = userStake.totalRewardsClaimed;
        tier = userStake.tier;
        isActive = userStake.isActive;
        pendingRewards = earned(account);
        
        if (isActive && stakingTimestamp > 0) {
            uint256 minimumPeriod = stakingTiers[tier].minimumPeriod;
            uint256 unlockTime = stakingTimestamp + minimumPeriod;
            timeUntilWithdraw = unlockTime > block.timestamp ? unlockTime - block.timestamp : 0;
        }
    }
    
    /**
     * @dev Get tier information
     */
    function getTierInfo(uint8 tier) 
        external 
        view 
        returns (
            uint256 minAmount,
            uint256 rewardMultiplier,
            uint256 minimumPeriod,
            string memory name,
            uint256 totalStaked
        ) 
    {
        require(tier < tierCount, "Tier does not exist");
        
        StakingTier memory tierInfo = stakingTiers[tier];
        
        return (
            tierInfo.minAmount,
            tierInfo.rewardMultiplier,
            tierInfo.minimumPeriod,
            tierInfo.name,
            totalSupplyPerTier[tier]
        );
    }
    
    /**
     * @dev Get all tiers information
     */
    function getAllTiers() external view returns (
        uint8[] memory tierIds,
        uint256[] memory minAmounts,
        uint256[] memory multipliers,
        uint256[] memory periods,
        string[] memory names,
        uint256[] memory totalStaked
    ) {
        tierIds = new uint8[](tierCount);
        minAmounts = new uint256[](tierCount);
        multipliers = new uint256[](tierCount);
        periods = new uint256[](tierCount);
        names = new string[](tierCount);
        totalStaked = new uint256[](tierCount);
        
        for (uint8 i = 0; i < tierCount; i++) {
            tierIds[i] = i;
            minAmounts[i] = stakingTiers[i].minAmount;
            multipliers[i] = stakingTiers[i].rewardMultiplier;
            periods[i] = stakingTiers[i].minimumPeriod;
            names[i] = stakingTiers[i].name;
            totalStaked[i] = totalSupplyPerTier[i];
        }
    }
}