import React from 'react';
import './wallet.css';
import { useMessages } from './useMessages';
import MessagesContainer from './MessagesContainer';

const WalletContent = ({ walletBalance, setWalletBalance }) => {
  const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'BDT', minimumFractionDigits: 0 }).format(amount);
  const { messages, success, error, removeMessage } = useMessages();

  const withdraw = () => {
    const amountStr = prompt(`Enter amount to withdraw (Max ${formatCurrency(walletBalance)}):`);
    if (!amountStr) return; // cancelled
    
    const amountObj = parseInt(amountStr);
    if (!isNaN(amountObj) && amountObj > 0 && amountObj <= walletBalance) {
      setWalletBalance(prev => prev - amountObj);
      success('Withdrawal Approved', `Successfully withdrew ${formatCurrency(amountObj)}`);
    } else {
      error('Withdrawal Failed', 'Invalid amount. Please ensure you have sufficient balance.');
    }
  };

  return (
    <div className="wallet-wrapper">
      <div className="wallet-card">
        <h2 className="wallet-subtitle">Wallet Overview</h2>
        
        <div className="balance-container">
          <div className="balance-info">
            <div className="balance-label">Available Balance</div>
            <div className="balance-amount">{formatCurrency(walletBalance)}</div>
          </div>
          <button className="btn-withdraw" onClick={withdraw}>
            Withdraw Funds
          </button>
        </div>

        <div className="transaction-history">
          <h3>Recent Transactions</h3>
          <div className="transaction-empty">
            <p>No recent transactions</p>
          </div>
        </div>
      </div>
      <MessagesContainer messages={messages} onCloseMessage={removeMessage} />
    </div>
  );
};

export default WalletContent;
