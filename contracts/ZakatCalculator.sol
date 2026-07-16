// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/Pausable.sol";

/**
 * @title ZakatCalculator
 * @dev Contract for calculating and managing Zakat obligations on crypto assets
 */
contract ZakatCalculator is Ownable, Pausable {
    // Constants
    uint256 public constant BASIS_POINTS = 10000;
    uint256 public constant LUNAR_YEAR = 354 days;
    
    // State variables
    uint256 public nisabThresholdUSD;
    address public zakatRecipient;
    bool public paused;
    uint256 public zakatRate = 250; // 2.5% in basis points
    
    // Structs
    struct TokenInfo {
        bool isSupported;
        uint256 priceUSD;
    }
    
    struct UserHolding {
        uint256 amount;
        uint256 registrationTime;
        uint256 lastZakatPayment;
        uint256 totalZakatPaid;
    }
    
    // Mappings
    mapping(address => TokenInfo) public supportedTokens;
    mapping(address => mapping(address => UserHolding)) public userHoldings;

    // Emergency functions
    function pause() external onlyOwner {
        _pause();
    }

    function unpause() external onlyOwner {
        _unpause();
    }
    
    // Events
    event HoldingRegistered(address indexed user, address indexed token, uint256 amount);
    event ZakatPaid(address indexed user, address indexed token, uint256 amount);
    event TokenAdded(address indexed token, uint256 priceUSD);
    event TokenPriceUpdated(address indexed token, uint256 newPrice);
    event ZakatRecipientUpdated(address indexed oldRecipient, address indexed newRecipient);
    event NisabThresholdUpdated(uint256 oldThreshold, uint256 newThreshold);

    // Custom errors
    error InsufficientBalance();
    error InvalidAmount();

    constructor(address initialOwner, address _zakatRecipient) Ownable(initialOwner) {
        zakatRecipient = _zakatRecipient;
        nisabThresholdUSD = 5000 * 10**18; // $5,000 in wei
    }
    
    /**
     * @dev Add a supported token with its USD price
     * @param token Address of the token
     * @param priceUSD Price in USD with 18 decimals
     */
    function addSupportedToken(address token, uint256 priceUSD) external onlyOwner whenNotPaused {
        require(token != address(0), "Invalid token address");
        require(priceUSD > 0, "Price must be greater than 0");
        
        supportedTokens[token] = TokenInfo({
            isSupported: true,
            priceUSD: priceUSD
        });
        
        emit TokenAdded(token, priceUSD);
    }

    function removeSupportedToken(address token) external onlyOwner whenNotPaused {
        require(supportedTokens[token].isSupported, "Token not supported");
        supportedTokens[token].isSupported = false;
    }
    
    /**
     * @dev Update token price
     * @param token Address of the token
     * @param priceUSD New price in USD with 18 decimals
     */
    function updateTokenPrice(address token, uint256 priceUSD) external onlyOwner whenNotPaused {
        require(supportedTokens[token].isSupported, "Token not supported");
        require(priceUSD > 0, "Price must be greater than 0");
        
        supportedTokens[token].priceUSD = priceUSD;
        emit TokenPriceUpdated(token, priceUSD);
    }
    
    /**
     * @dev Update nisab threshold
     * @param newThreshold New threshold in USD with 18 decimals
     */
    function updateNisabThreshold(uint256 newThreshold) external onlyOwner {
        require(newThreshold > 0, "Threshold must be greater than 0");
        
        uint256 oldThreshold = nisabThresholdUSD;
        nisabThresholdUSD = newThreshold;
        
        emit NisabThresholdUpdated(oldThreshold, newThreshold);
    }
    
    /**
     * @dev Update zakat recipient address
     * @param newRecipient New recipient address
     */
    function updateZakatRecipient(address newRecipient) external onlyOwner {
        require(newRecipient != address(0), "Invalid recipient address");
        
        address oldRecipient = zakatRecipient;
        zakatRecipient = newRecipient;
        
        emit ZakatRecipientUpdated(oldRecipient, newRecipient);
    }
    
    /**
     * @dev Register user holdings for zakat calculation
     * @param token Address of the token
     * @param amount Amount of tokens held
     */
    function registerHolding(address token, uint256 amount) external whenNotPaused {
        require(supportedTokens[token].isSupported, "Token not supported");
        require(amount > 0, "Amount must be greater than 0");
        
        // Check if user has sufficient balance
        uint256 balance = IERC20(token).balanceOf(msg.sender);
        if (amount > balance) {
            revert InsufficientBalance();
        }
        
        UserHolding storage holding = userHoldings[msg.sender][token];
        
        if (holding.registrationTime == 0) {
            holding.registrationTime = block.timestamp;
            holding.lastZakatPayment = block.timestamp;
            holding.amount = amount;
        } else {
            // Update amount to new registered amount instead of adding
            holding.amount = amount;
        }
        
        emit HoldingRegistered(msg.sender, token, amount);
    }
    
    /**
     * @dev Calculate zakat due for a user's holdings
     * @param user Address of the user
     * @param token Address of the token
     * @return zakatDue Amount of zakat due in token units
     * @return isEligible Whether the user is eligible for zakat
     */
    function calculateZakat(address user, address token) 
        external 
        view 
        returns (uint256 zakatDue, bool isEligible) 
    {
        require(supportedTokens[token].isSupported, "Token not supported");
        
        UserHolding memory holding = userHoldings[user][token];
        
        if (holding.amount == 0) {
            return (0, false);
        }
        
        // Check if one lunar year has passed since last payment
        if (block.timestamp < holding.lastZakatPayment + LUNAR_YEAR) {
            return (0, false);
        }
        
        // Calculate USD value of holdings
        uint256 holdingValueUSD = (holding.amount * supportedTokens[token].priceUSD) / 10**18;
        
        // Check if holdings meet nisab threshold
        if (holdingValueUSD < nisabThresholdUSD) {
            return (0, false);
        }
        
        // Calculate zakat (2.5% of holdings)
        zakatDue = (holding.amount * zakatRate) / BASIS_POINTS;
        isEligible = true;
    }
    
    /**
     * @dev Pay zakat for a specific token
     * @param token Address of the token
     */
    function payZakat(address token) external whenNotPaused {
        require(supportedTokens[token].isSupported, "Token not supported");
        
        UserHolding storage holding = userHoldings[msg.sender][token];
        
        // Check if already paid in this period
        if (block.timestamp < holding.lastZakatPayment + LUNAR_YEAR) {
            revert("Zakat already paid for this period");
        }
        
        (uint256 zakatDue, bool isEligible) = this.calculateZakat(msg.sender, token);
        require(isEligible, "Not eligible for zakat payment");
        require(zakatDue > 0, "No zakat due");
        
        // Transfer zakat amount to recipient
        IERC20(token).transferFrom(msg.sender, zakatRecipient, zakatDue);
        
        // Update user's zakat payment record
        holding.lastZakatPayment = block.timestamp;
        holding.totalZakatPaid += zakatDue;
        
        emit ZakatPaid(msg.sender, token, zakatDue);
    }
    
    /**
     * @dev Get user's total portfolio value in USD
     * @param user Address of the user
     * @param tokens Array of token addresses to include
     * @return totalValueUSD Total portfolio value in USD
     */
    function getPortfolioValueUSD(address user, address[] calldata tokens) 
        external 
        view 
        returns (uint256 totalValueUSD) 
    {
        for (uint256 i = 0; i < tokens.length; i++) {
            address token = tokens[i];
            if (supportedTokens[token].isSupported) {
                UserHolding memory holding = userHoldings[user][token];
                if (holding.amount > 0) {
                    totalValueUSD += (holding.amount * supportedTokens[token].priceUSD) / 10**18;
                }
            }
        }
    }
    
    /**
     * @dev Check if user meets nisab threshold across all holdings
     * @param user Address of the user
     * @param tokens Array of token addresses to check
     * @return meetsNisab Whether user meets nisab threshold
     */
    function checkNisabThreshold(address user, address[] calldata tokens) 
        external 
        view 
        returns (bool meetsNisab) 
    {
        uint256 totalValue = this.getPortfolioValueUSD(user, tokens);
        return totalValue >= nisabThresholdUSD;
    }
    
    /**
     * @dev Get user's zakat history for a token
     * @param user Address of the user
     * @param token Address of the token
     * @return amount Current holding amount
     * @return lastPayment Timestamp of last zakat payment
     * @return totalPaid Total zakat paid
     * @return nextDue Timestamp when next zakat payment is due
     */
    function getZakatHistory(address user, address token) 
        external 
        view 
        returns (
            uint256 amount,
            uint256 lastPayment,
            uint256 totalPaid,
            uint256 nextDue
        ) 
    {
        UserHolding memory holding = userHoldings[user][token];
        
        amount = holding.totalZakatPaid;
        lastPayment = holding.lastZakatPayment;
        totalPaid = holding.totalZakatPaid;
        nextDue = holding.lastZakatPayment + LUNAR_YEAR;
    }
}
