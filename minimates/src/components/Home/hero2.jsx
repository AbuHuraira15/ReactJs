import React from "react";
import './hero2.css';

const hero2 = () => {
  const categories = [
    { icon: '🔧', title: 'Plumbing', tasks: '1000+' },
    { icon: '⚡', title: 'Electrician', tasks: '100+' },
    { icon: '🧹', title: 'Cleaning', tasks: '300+' },
    { icon: '🌱', title: 'Gardening', tasks: '180+' },
    { icon: '🚚', title: 'Moving', tasks: '100+' },
    { icon: '📦', title: 'Delivery', tasks: '200+' },
    { icon: '💻', title: 'Tech Support', tasks: '500+' }
  ];

  return (
    <section className="popular-section" id="popular">
      <div className="container">
        <h2>Popular Categories</h2>
        <p>Browse tasks by category and find the perfect match for your needs.</p>
        <div className="cards-grid">
          {categories.map((category, index) => (
            <div key={index} className="card">
              <div className="card-icon">{category.icon}</div>
              <h4>{category.title}</h4>
              <p>Tasks completed: {category.tasks}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default hero2;