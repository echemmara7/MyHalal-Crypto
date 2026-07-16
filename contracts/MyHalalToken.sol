// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";

/**
 * @title MyHalalToken
 * @dev ERC20 token with halal compliance features
 */
contract MyHalalToken is ERC20, ERC20Burnable, Ownable, ERC20Permit {
    // Compliance status
    bool public isHalalCompliant = true;
    
    // Compliance authority
    address public complianceAuthority;
    
    // Event emitted when compliance status changes
    event ComplianceStatusChanged(bool status);
    
    // Event emitted when compliance authority changes
    event ComplianceAuthorityChanged(address indexed previousAuthority, address indexed newAuthority);

    /**
     * @dev Constructor that gives msg.sender all of existing tokens.
     */
    constructor(address initialOwner)
        ERC20("MyHalal", "MHT")
        Ownable(initialOwner)
        ERC20Permit("MyHalal")
    {
        complianceAuthority = initialOwner;
        _mint(initialOwner, 1000000000 * 10 ** decimals());
    }

    /**
     * @dev Function to mint tokens
     * @param to The address that will receive the minted tokens
     * @param amount The amount of tokens to mint
     */
    function mint(address to, uint256 amount) public onlyOwner {
        _mint(to, amount);
    }
    
    /**
     * @dev Updates the halal compliance status
     * @param status New compliance status
     */
    function setComplianceStatus(bool status) public {
        require(msg.sender == complianceAuthority, "Only compliance authority can update status");
        isHalalCompliant = status;
        emit ComplianceStatusChanged(status);
    }
    
    /**
     * @dev Changes the compliance authority
     * @param newAuthority Address of the new compliance authority
     */
    function setComplianceAuthority(address newAuthority) public {
        require(msg.sender == complianceAuthority, "Only current authority can transfer authority");
        require(newAuthority != address(0), "New authority cannot be the zero address");
        
        address oldAuthority = complianceAuthority;
        complianceAuthority = newAuthority;
        emit ComplianceAuthorityChanged(oldAuthority, newAuthority);
    }
    
    /**
     * @dev Override transfer function to check compliance
     */
    function _update(address from, address to, uint256 value) internal override {
        require(isHalalCompliant, "Token is not halal compliant");
        super._update(from, to, value);
    }
}