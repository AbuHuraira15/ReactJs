import React from "react";
import './hero4.css';

const hero4 = () => {
  const features = [
    { 
      icon: '✅', 
      title: 'Verified Helpers', 
      desc: 'All our helpers are background-checked and verified for your safety.' 
    },
    { 
      icon: '💰', 
      title: 'Transparent Pricing', 
      desc: 'No hidden fees. You see the price upfront before accepting any bids.' 
    },
    { 
      icon: '⏰', 
      title: '24/7 Support', 
      desc: 'Our support team is here to help you anytime, anywhere.' 
    }
  ];

  return (
    <section className="static-data" id="why-choose">
      <div className="container">
        <h1>Why Choose Minimates?</h1>
        <p>We are committed to providing a safe, reliable, and convenient platform for all your task needs.</p>
        <div className="static-data-cards">
          {features.map((feature, index) => (
            <div key={index} className="static-card">
              <div className="static-card-icon">{feature.icon}</div>
              <h2>{feature.title}</h2>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default hero4;