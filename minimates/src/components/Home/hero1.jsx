import React from "react";
import './hero1.css';
const Hero1 = () => {
  const stats = [
    { number: '5000+', label: 'Active Users' },
    { number: '4500+', label: 'Tasks Completed' },
    { number: '4.8/5', label: 'Average Rating' }
  ];

  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Get Help with Everyday Tasks</h1>
        <p>Post your task and get matched with verified local helpers instantly.</p>
        <div className="hero-buttons">
          <a href="/signup" className="cta-button">
            Get Started
          </a>
          <a href="#how-it-works" className="secondary-button">
            Learn More
          </a>
        </div>
      </div>
      
      <div className="hero-uta">
        {stats.map((stat, index) => (
          <div key={index} className="uta">
            <h2>{stat.number}</h2>
            <p>{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Hero1;