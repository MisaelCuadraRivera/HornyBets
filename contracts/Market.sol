// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./interfaces/IERC20.sol";
import "./FeeCollector.sol";

/**
 * @title Market
 * @dev A single prediction market for binary outcomes (YES/NO)
 * @notice Users buy/sell shares, funds are locked, winners receive payouts
 */
contract Market {
    // Market metadata
    string public question;
    string public description;
    string public sourceOfTruth;
    string public category;
    uint256 public resolutionDate;
    
    // Market state
    enum Status { Open, Resolved, Disputed }
    enum Outcome { Unresolved, Yes, No }
    
    Status public status;
    Outcome public outcome;
    
    // Contracts
    IERC20 public immutable usdc;
    FeeCollector public immutable feeCollector;
    address public immutable factory;
    address public oracle;
    
    // Trading
    uint256 public constant SHARE_PRICE = 1e6; // 1 USDC = 1 share (6 decimals)
    uint256 public constant FEE_BPS = 100; // 1% fee in basis points
    uint256 public constant BPS_DENOMINATOR = 10000;
    
    // Positions: user => (YES shares, NO shares)
    mapping(address => uint256) public yesShares;
    mapping(address => uint256) public noShares;
    
    // Volume tracking
    uint256 public totalYesShares;
    uint256 public totalNoShares;
    uint256 public totalVolume;
    
    // Claimed payouts
    mapping(address => bool) public hasClaimed;
    
    // Dispute window
    uint256 public constant DISPUTE_WINDOW = 48 hours;
    uint256 public resolutionTimestamp;
    
    // Events
    event SharesBought(address indexed user, bool isYes, uint256 shares, uint256 cost);
    event SharesSold(address indexed user, bool isYes, uint256 shares, uint256 payout);
    event MarketResolved(Outcome outcome);
    event PayoutClaimed(address indexed user, uint256 amount);
    event DisputeRaised(address indexed user);
    
    // Errors
    error OnlyOracle();
    error OnlyFactory();
    error MarketNotOpen();
    error MarketNotResolved();
    error MarketAlreadyResolved();
    error ResolutionTooEarly();
    error DisputeWindowActive();
    error InsufficientShares();
    error TransferFailed();
    error AlreadyClaimed();
    error ZeroAmount();
    error InvalidOutcome();
    
    modifier onlyOracle() {
        if (msg.sender != oracle) revert OnlyOracle();
        _;
    }
    
    modifier onlyFactory() {
        if (msg.sender != factory) revert OnlyFactory();
        _;
    }
    
    modifier whenOpen() {
        if (status != Status.Open) revert MarketNotOpen();
        _;
    }
    
    constructor(
        address _usdc,
        address _feeCollector,
        address _oracle,
        string memory _question,
        string memory _description,
        string memory _sourceOfTruth,
        string memory _category,
        uint256 _resolutionDate
    ) {
        usdc = IERC20(_usdc);
        feeCollector = FeeCollector(_feeCollector);
        factory = msg.sender;
        oracle = _oracle;
        question = _question;
        description = _description;
        sourceOfTruth = _sourceOfTruth;
        category = _category;
        resolutionDate = _resolutionDate;
        status = Status.Open;
    }
    
    /**
     * @dev Buy YES shares
     * @param usdcAmount Amount of USDC to spend (includes fee)
     */
    function buyYes(uint256 usdcAmount) external whenOpen {
        _buyShares(usdcAmount, true);
    }
    
    /**
     * @dev Buy NO shares
     * @param usdcAmount Amount of USDC to spend (includes fee)
     */
    function buyNo(uint256 usdcAmount) external whenOpen {
        _buyShares(usdcAmount, false);
    }
    
    /**
     * @dev Internal function to handle share purchases
     */
    function _buyShares(uint256 usdcAmount, bool isYes) internal {
        if (usdcAmount == 0) revert ZeroAmount();
        
        // Calculate fee and net amount
        uint256 fee = (usdcAmount * FEE_BPS) / BPS_DENOMINATOR;
        uint256 netAmount = usdcAmount - fee;
        uint256 shares = netAmount; // 1:1 ratio with USDC (6 decimals)
        
        // Transfer USDC from user
        bool success = usdc.transferFrom(msg.sender, address(this), usdcAmount);
        if (!success) revert TransferFailed();
        
        // Send fee to collector
        usdc.approve(address(feeCollector), fee);
        feeCollector.collectFees(fee);
        
        // Credit shares
        if (isYes) {
            yesShares[msg.sender] += shares;
            totalYesShares += shares;
        } else {
            noShares[msg.sender] += shares;
            totalNoShares += shares;
        }
        
        totalVolume += usdcAmount;
        
        emit SharesBought(msg.sender, isYes, shares, usdcAmount);
    }
    
    /**
     * @dev Sell YES shares back to the market
     * @param shares Number of shares to sell
     */
    function sellYes(uint256 shares) external whenOpen {
        _sellShares(shares, true);
    }
    
    /**
     * @dev Sell NO shares back to the market
     * @param shares Number of shares to sell
     */
    function sellNo(uint256 shares) external whenOpen {
        _sellShares(shares, false);
    }
    
    /**
     * @dev Internal function to handle share sales
     * @notice In MVP, sells happen at a discount or through order matching
     */
    function _sellShares(uint256 shares, bool isYes) internal {
        if (shares == 0) revert ZeroAmount();
        
        if (isYes) {
            if (yesShares[msg.sender] < shares) revert InsufficientShares();
            yesShares[msg.sender] -= shares;
            totalYesShares -= shares;
        } else {
            if (noShares[msg.sender] < shares) revert InsufficientShares();
            noShares[msg.sender] -= shares;
            totalNoShares -= shares;
        }
        
        // Calculate payout with fee deduction
        uint256 grossPayout = shares;
        uint256 fee = (grossPayout * FEE_BPS) / BPS_DENOMINATOR;
        uint256 netPayout = grossPayout - fee;
        
        // Send fee to collector
        usdc.approve(address(feeCollector), fee);
        feeCollector.collectFees(fee);
        
        // Transfer USDC to user
        bool success = usdc.transfer(msg.sender, netPayout);
        if (!success) revert TransferFailed();
        
        emit SharesSold(msg.sender, isYes, shares, netPayout);
    }
    
    /**
     * @dev Resolve the market outcome (oracle only)
     * @param _outcome The resolved outcome (Yes or No)
     */
    function resolve(Outcome _outcome) external onlyOracle {
        if (status != Status.Open) revert MarketAlreadyResolved();
        if (block.timestamp < resolutionDate) revert ResolutionTooEarly();
        if (_outcome == Outcome.Unresolved) revert InvalidOutcome();
        
        outcome = _outcome;
        status = Status.Resolved;
        resolutionTimestamp = block.timestamp;
        
        emit MarketResolved(_outcome);
    }
    
    /**
     * @dev Claim payout after market resolution
     */
    function claimPayout() external {
        if (status != Status.Resolved) revert MarketNotResolved();
        if (block.timestamp < resolutionTimestamp + DISPUTE_WINDOW) revert DisputeWindowActive();
        if (hasClaimed[msg.sender]) revert AlreadyClaimed();
        
        uint256 payout = 0;
        
        if (outcome == Outcome.Yes) {
            payout = yesShares[msg.sender];
        } else if (outcome == Outcome.No) {
            payout = noShares[msg.sender];
        }
        
        if (payout == 0) revert ZeroAmount();
        
        hasClaimed[msg.sender] = true;
        
        bool success = usdc.transfer(msg.sender, payout);
        if (!success) revert TransferFailed();
        
        emit PayoutClaimed(msg.sender, payout);
    }
    
    /**
     * @dev Get user position
     */
    function getPosition(address user) external view returns (uint256 yes, uint256 no) {
        return (yesShares[user], noShares[user]);
    }
    
    /**
     * @dev Get market info
     */
    function getMarketInfo() external view returns (
        string memory _question,
        string memory _description,
        string memory _sourceOfTruth,
        string memory _category,
        uint256 _resolutionDate,
        Status _status,
        Outcome _outcome,
        uint256 _totalYesShares,
        uint256 _totalNoShares,
        uint256 _totalVolume
    ) {
        return (
            question,
            description,
            sourceOfTruth,
            category,
            resolutionDate,
            status,
            outcome,
            totalYesShares,
            totalNoShares,
            totalVolume
        );
    }
}
