// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/security/ReentrancyGuard.sol";

/**
 * @title CoinbaseConnector
 * @dev Contract for integrating with Coinbase's Base network and standards
 */
contract CoinbaseConnector is Ownable, ReentrancyGuard {
    // Coinbase Base network bridge address
    address public bridgeAddress;
    
    // Coinbase fee recipient
    address public feeRecipient;
    
    // Fee percentage (in basis points, 100 = 1%)
    uint256 public feePercentage = 30; // 0.3% default fee
    
    // Maximum fee percentage (500 = 5%)
    uint256 public constant MAX_FEE = 500;
    
    // Mapping of supported tokens
    mapping(address => bool) public supportedTokens;
    
    // Events
    event TokenAdded(address indexed token);
    event TokenRemoved(address indexed token);
    event BridgeAddressUpdated(address indexed oldBridge, address indexed newBridge);
    event FeeRecipientUpdated(address indexed oldRecipient, address indexed newRecipient);
    event FeePercentageUpdated(uint256 oldFee, uint256 newFee);
    event TokensBridged(address indexed token, address indexed sender, uint256 amount, uint256 fee);

    constructor(address initialOwner, address _bridgeAddress, address _feeRecipient) Ownable(initialOwner) {
        bridgeAddress = _bridgeAddress;
        feeRecipient = _feeRecipient;
    }
    
    /**
     * @dev Add a supported token
     * @param token Address of the token to add
     */
    function addSupportedToken(address token) external onlyOwner {
        require(token != address(0), "Invalid token address");
        supportedTokens[token] = true;
        emit TokenAdded(token);
    }
    
    /**
     * @dev Remove a supported token
     * @param token Address of the token to remove
     */
    function removeSupportedToken(address token) external onlyOwner {
        supportedTokens[token] = false;
        emit TokenRemoved(token);
    }
    
    /**
     * @dev Update the bridge address
     * @param newBridgeAddress New bridge address
     */
    function updateBridgeAddress(address newBridgeAddress) external onlyOwner {
        require(newBridgeAddress != address(0), "Invalid bridge address");
        address oldBridge = bridgeAddress;
        bridgeAddress = newBridgeAddress;
        emit BridgeAddressUpdated(oldBridge, newBridgeAddress);
    }
    
    /**
     * @dev Update the fee recipient
     * @param newFeeRecipient New fee recipient address
     */
    function updateFeeRecipient(address newFeeRecipient) external onlyOwner {
        require(newFeeRecipient != address(0), "Invalid fee recipient");
        address oldRecipient = feeRecipient;
        feeRecipient = newFeeRecipient;
        emit FeeRecipientUpdated(oldRecipient, newFeeRecipient);
    }
    
    /**
     * @dev Update the fee percentage
     * @param newFeePercentage New fee percentage (in basis points)
     */
    function updateFeePercentage(uint256 newFeePercentage) external onlyOwner {
        require(newFeePercentage <= MAX_FEE, "Fee exceeds maximum");
        uint256 oldFee = feePercentage;
        feePercentage = newFeePercentage;
        emit FeePercentageUpdated(oldFee, newFeePercentage);
    }
    
    /**
     * @dev Bridge tokens to Coinbase Base network
     * @param token Address of the token to bridge
     * @param amount Amount of tokens to bridge
     */
    function bridgeTokens(address token, uint256 amount) external nonReentrant {
        require(supportedTokens[token], "Token not supported");
        require(amount > 0, "Amount must be greater than 0");
        
        // Calculate fee
        uint256 fee = (amount * feePercentage) / 10000;
        uint256 amountAfterFee = amount - fee;
        
        // Transfer tokens from sender to this contract
        IERC20(token).transferFrom(msg.sender, address(this), amount);
        
        // Transfer fee to fee recipient
        if (fee > 0) {
            IERC20(token).transfer(feeRecipient, fee);
        }
        
        // Transfer remaining tokens to bridge
        IERC20(token).transfer(bridgeAddress, amountAfterFee);
        
        emit TokensBridged(token, msg.sender, amount, fee);
    }
    
    /**
     * @dev Withdraw any accidentally sent ETH
     */
    function withdrawETH() external onlyOwner {
        payable(owner()).transfer(address(this).balance);
    }
    
    /**
     * @dev Withdraw any accidentally sent tokens
     * @param token Address of the token to withdraw
     */
    function withdrawToken(address token) external onlyOwner {
        IERC20(token).transfer(owner(), IERC20(token).balanceOf(address(this)));
    }
}