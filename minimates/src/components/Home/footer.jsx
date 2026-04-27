import React from "react";
import './footer.css';
import fb from '../images/fblogo.avif'
import tw from '../images/twlogo.png'
import ig from '../images/inslogo.jpg'
const Footer = () => (
  <footer className="footer">
    <div className="container">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>Minimates</h3>
          <p>Get help with everyday tasks from verified local helpers.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#how-it-works">How It Works</a>
          <a href="#popular">Categories</a>
          <a href="#why-choose">Why Us</a>
          <a href="/signup">Become Member</a>
        </div>
        <div className="social-media">
          <h4>Follow Us</h4>
          <div className="social-media-icons">
            <a href="#" aria-label="Facebook" target="_blank" rel="noopener">
              <img src={fb} alt="Facebook" />
            </a>
            <a href="#" aria-label="Twitter" target="_blank" rel="noopener">
              <img src={tw} alt="Twitter" />
            </a>
            <a href="#" aria-label="Instagram" target="_blank" rel="noopener">
              <img src={ig} alt="Instagram" />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2024 Minimates. All rights reserved.</p>
        <div className="footer-legal">
          <a href="#">Privacy Policy</a>
          <a href="#">Terms of Service</a>
          <a href="#">Contact Us</a>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;