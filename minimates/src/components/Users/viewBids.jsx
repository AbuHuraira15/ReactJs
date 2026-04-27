import React from 'react';
import './viewBids.css';

const ViewBidsPopup = ({ task, onClose, onAcceptBid }) => {
  // Mock bids data for the task
  const bidsData = [
    {
      id: 1,
      userName: 'Rahim Khan',
      bidPrice: 2200,
      rating: 4.8,
      reviews: 127,
      proposedDate: '2024-01-13',
      profilePic: '👨‍🔧'
    },
    {
      id: 2,
      userName: 'Fatema Begum',
      bidPrice: 2450,
      rating: 4.5,
      reviews: 89,
      proposedDate: '2024-01-14',
      profilePic: '👩‍🔧'
    },
    {
      id: 3,
      userName: 'Plumbing Pros',
      bidPrice: 1980,
      rating: 4.9,
      reviews: 245,
      proposedDate: '2024-01-12',
      profilePic: '🔧'
    },
    {
      id: 4,
      userName: 'Quick Fix Team',
      bidPrice: 2350,
      rating: 4.2,
      reviews: 67,
      proposedDate: '2024-01-13',
      profilePic: '⚡'
    },
    {
      id: 5,
      userName: 'Ahmed Plumbing',
      bidPrice: 2100,
      rating: 4.7,
      reviews: 156,
      proposedDate: '2024-01-14',
      profilePic: '👨'
    }
  ];

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'BDT',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push('⭐');
    }
    if (hasHalfStar) {
      stars.push('⭐');
    }
    while (stars.length < 5) {
      stars.push('☆');
    }
    return stars.slice(0, 5);
  };

  return (
    <div className="bids-overlay" onClick={onClose}>
      <div className="bids-content" onClick={(e) => e.stopPropagation()}>
        <div className="bids-header">
          <h2>{task.bids} Bids for "{task.title}"</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="bids-body">
          {bidsData.map((bid) => (
            <div key={bid.id} className="bid-card">
              <div className="bid-header">
                <div className="bid-user">
                  <div className="user-avatar">{bid.profilePic}</div>
                  <div className="user-info">
                    <div className="user-name">{bid.userName}</div>
                    <div className="bid-date">Proposed: {bid.proposedDate}</div>
                  </div>
                </div>
                <div className="bid-price">
                  {formatCurrency(bid.bidPrice)}
                </div>
              </div>

              <div className="bid-rating">
                <div className="stars">
                  {renderStars(bid.rating)}
                </div>
                <div className="rating-text">
                  {bid.rating} ({bid.reviews} reviews)
                </div>
              </div>

              <div className="bid-actions">
                <button className="btn-accept" onClick={() => onAcceptBid(bid)}>Accept Bid</button>
                <button className="btn-message" onClick={() => alert('Opening message thread...')}>Message</button>
                <button className="btn-profile" onClick={() => alert('Viewing user profile...')}>View Profile</button>
              </div>
            </div>
          ))}
        </div>

        <div className="bids-footer">
          <div className="lowest-bid">
            💰 Lowest Bid: <strong>{formatCurrency(Math.min(...bidsData.map(b => b.bidPrice)))}</strong>
          </div>
          <button className="btn-refresh" onClick={() => alert('Bids refreshed!')}>Refresh Bids</button>
        </div>
      </div>
    </div>
  );
};

export default ViewBidsPopup;