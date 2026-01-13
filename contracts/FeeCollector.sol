// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "./interfaces/IERC20.sol";

/**
 * @title FeeCollector
 * @dev Collects protocol fees from trading activity
 * @notice Fees are held here and can only be withdrawn by admin
 */
contract FeeCollector {
    address public admin;
    IERC20 public immutable usdc;
    
    event FeesCollected(address indexed from, uint256 amount);
    event FeesWithdrawn(address indexed to, uint256 amount);
    event AdminTransferred(address indexed oldAdmin, address indexed newAdmin);
    
    error OnlyAdmin();
    error TransferFailed();
    error ZeroAddress();
    error ZeroAmount();
    
    modifier onlyAdmin() {
        if (msg.sender != admin) revert OnlyAdmin();
        _;
    }
    
    constructor(address _usdc, address _admin) {
        if (_usdc == address(0) || _admin == address(0)) revert ZeroAddress();
        usdc = IERC20(_usdc);
        admin = _admin;
    }
    
    /**
     * @dev Collect fees from a market contract
     * @param amount Amount of USDC to collect
     */
    function collectFees(uint256 amount) external {
        if (amount == 0) revert ZeroAmount();
        bool success = usdc.transferFrom(msg.sender, address(this), amount);
        if (!success) revert TransferFailed();
        emit FeesCollected(msg.sender, amount);
    }
    
    /**
     * @dev Withdraw accumulated fees to a specified address
     * @param to Address to receive fees
     * @param amount Amount of USDC to withdraw
     */
    function withdrawFees(address to, uint256 amount) external onlyAdmin {
        if (to == address(0)) revert ZeroAddress();
        if (amount == 0) revert ZeroAmount();
        bool success = usdc.transfer(to, amount);
        if (!success) revert TransferFailed();
        emit FeesWithdrawn(to, amount);
    }
    
    /**
     * @dev Get current fee balance
     */
    function getBalance() external view returns (uint256) {
        return usdc.balanceOf(address(this));
    }
    
    /**
     * @dev Transfer admin role to a new address
     * @param newAdmin Address of the new admin
     */
    function transferAdmin(address newAdmin) external onlyAdmin {
        if (newAdmin == address(0)) revert ZeroAddress();
        address oldAdmin = admin;
        admin = newAdmin;
        emit AdminTransferred(oldAdmin, newAdmin);
    }
}
