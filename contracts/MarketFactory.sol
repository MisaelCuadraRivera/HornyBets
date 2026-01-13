// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./Market.sol";
import "./FeeCollector.sol";
import "./interfaces/IERC20.sol";

/**
 * @title MarketFactory
 * @dev Factory contract for creating new prediction markets
 * @notice Charges a creation fee and maintains a registry of all markets
 */
contract MarketFactory {
    // Core contracts
    IERC20 public immutable usdc;
    FeeCollector public immutable feeCollector;
    
    // Admin
    address public admin;
    address public oracle;
    
    // Market creation fee (in USDC, 6 decimals)
    uint256 public creationFee;
    
    // Registry of all markets
    address[] public markets;
    mapping(address => bool) public isMarket;
    
    // Events
    event MarketCreated(
        address indexed market,
        address indexed creator,
        string question,
        uint256 resolutionDate
    );
    event CreationFeeUpdated(uint256 oldFee, uint256 newFee);
    event OracleUpdated(address indexed oldOracle, address indexed newOracle);
    event AdminTransferred(address indexed oldAdmin, address indexed newAdmin);
    
    // Errors
    error OnlyAdmin();
    error ZeroAddress();
    error TransferFailed();
    error InvalidResolutionDate();
    error EmptyQuestion();
    
    modifier onlyAdmin() {
        if (msg.sender != admin) revert OnlyAdmin();
        _;
    }
    
    constructor(
        address _usdc,
        address _feeCollector,
        address _oracle,
        uint256 _creationFee
    ) {
        if (_usdc == address(0) || _feeCollector == address(0) || _oracle == address(0)) {
            revert ZeroAddress();
        }
        
        usdc = IERC20(_usdc);
        feeCollector = FeeCollector(_feeCollector);
        admin = msg.sender;
        oracle = _oracle;
        creationFee = _creationFee;
    }
    
    /**
     * @dev Create a new prediction market
     * @param question The market question (must be yes/no answerable)
     * @param description Detailed description of the market
     * @param sourceOfTruth URL or reference for resolution
     * @param category Market category (e.g., "Politics", "Sports")
     * @param resolutionDate Unix timestamp when market can be resolved
     */
    function createMarket(
        string calldata question,
        string calldata description,
        string calldata sourceOfTruth,
        string calldata category,
        uint256 resolutionDate
    ) external returns (address) {
        if (bytes(question).length == 0) revert EmptyQuestion();
        if (resolutionDate <= block.timestamp) revert InvalidResolutionDate();
        
        // Collect creation fee
        if (creationFee > 0) {
            bool success = usdc.transferFrom(msg.sender, address(feeCollector), creationFee);
            if (!success) revert TransferFailed();
        }
        
        // Deploy new market contract
        Market market = new Market(
            address(usdc),
            address(feeCollector),
            oracle,
            question,
            description,
            sourceOfTruth,
            category,
            resolutionDate
        );
        
        address marketAddress = address(market);
        markets.push(marketAddress);
        isMarket[marketAddress] = true;
        
        emit MarketCreated(marketAddress, msg.sender, question, resolutionDate);
        
        return marketAddress;
    }
    
    /**
     * @dev Get total number of markets created
     */
    function getMarketCount() external view returns (uint256) {
        return markets.length;
    }
    
    /**
     * @dev Get all market addresses
     */
    function getAllMarkets() external view returns (address[] memory) {
        return markets;
    }
    
    /**
     * @dev Update market creation fee
     */
    function setCreationFee(uint256 newFee) external onlyAdmin {
        uint256 oldFee = creationFee;
        creationFee = newFee;
        emit CreationFeeUpdated(oldFee, newFee);
    }
    
    /**
     * @dev Update oracle address
     */
    function setOracle(address newOracle) external onlyAdmin {
        if (newOracle == address(0)) revert ZeroAddress();
        address oldOracle = oracle;
        oracle = newOracle;
        emit OracleUpdated(oldOracle, newOracle);
    }
    
    /**
     * @dev Transfer admin role
     */
    function transferAdmin(address newAdmin) external onlyAdmin {
        if (newAdmin == address(0)) revert ZeroAddress();
        address oldAdmin = admin;
        admin = newAdmin;
        emit AdminTransferred(oldAdmin, newAdmin);
    }
}
