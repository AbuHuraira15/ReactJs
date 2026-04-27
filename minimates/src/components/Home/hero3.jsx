import React from "react";
import './hero3.css';

const hero3 = () => {
  const steps = [
    { number: '1', title: 'Post Your Task', desc: 'Describe what you need done, set your budget, and choose your schedule.' },
    { number: '2', title: 'Get Bids', desc: 'Receive competitive bids from verified workers in your area.' },
    { number: '3', title: 'Choose & Chat', desc: 'Review bids and communicate with your chosen helper.' },
    { number: '4', title: 'Get It Done', desc: 'Schedule your task and get it done by a trusted helper.' }
  ];

  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="container">
        <h1>How It Works</h1>
        <p>Getting help is easy with Minimates.</p>
        <div className="how-it-works">
          {steps.map((step, index) => (
            <div key={index} className="step">
              <div className="step-number">{step.number}</div>
              <h2>{step.title}</h2>
              <p>{step.desc}</p>
            </div>
          ))}
        </div>
        <a href="/signup" className="cta-button">Get Started</a>
      </div>
    </section>
  );
};

export default hero3;