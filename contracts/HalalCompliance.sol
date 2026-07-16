// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title HalalCompliance
 * @dev Contract for managing halal compliance verification
 */
contract HalalCompliance is Ownable {
    // Mapping of addresses to their compliance status
    mapping(address => bool) public isCompliant;
    
    // Mapping of addresses to their compliance certification expiry
    mapping(address => uint256) public complianceExpiry;
    
    // Compliance verifiers
    mapping(address => bool) public isVerifier;
    
    // Events
    event ComplianceStatusUpdated(address indexed entity, bool status);
    event VerifierStatusUpdated(address indexed verifier, bool status);
    event ComplianceExpiryUpdated(address indexed entity, uint256 expiryTime);

    constructor(address initialOwner) Ownable(initialOwner) {
        isVerifier[initialOwner] = true;
    }
    
    /**
     * @dev Add or remove a verifier
     * @param verifier Address of the verifier
     * @param status New status of the verifier
     */
    function setVerifier(address verifier, bool status) public onlyOwner {
        isVerifier[verifier] = status;
        emit VerifierStatusUpdated(verifier, status);
    }
    
    /**
     * @dev Update compliance status of an entity
     * @param entity Address of the entity
     * @param status New compliance status
     * @param expiryTime Timestamp when compliance certification expires
     */
    function updateCompliance(address entity, bool status, uint256 expiryTime) public {
        require(isVerifier[msg.sender], "Only verifiers can update compliance");
        require(expiryTime > block.timestamp, "Expiry time must be in the future");
        
        isCompliant[entity] = status;
        complianceExpiry[entity] = expiryTime;
        
        emit ComplianceStatusUpdated(entity, status);
        emit ComplianceExpiryUpdated(entity, expiryTime);
    }
    
    /**
     * @dev Check if an entity is currently compliant
     * @param entity Address to check
     * @return bool True if entity is compliant and certification hasn't expired
     */
    function checkCompliance(address entity) public view returns (bool) {
        return isCompliant[entity] && complianceExpiry[entity] > block.timestamp;
    }
}