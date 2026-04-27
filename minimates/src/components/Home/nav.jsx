import React, { useState } from "react";
import './nav.css';
import logo from '../images/logo.png'
const Nav = () => {
  const [open, setOpen] = useState(false);

  const links = [
    { href: '/', text: 'Home' },
    { href: '#how-it-works', text: 'How It Works' },
    { href: '#become-member', text: 'Become a Member' },
    { href: '/login', text: 'Login' },
    { href: '/signup', text: 'SignUp' }
  ];

  return (
    <>
      <nav className="nav">
        <div className="container">
          <div className="nav-content">
            <div className="logo">
              <img src={logo} alt="Logo" />
              <h3>Minimates</h3>
            </div>

            <div className="nav-links">
              {links.map((link, i) => (
                <a key={i} href={link.href}>{link.text}</a>
              ))}
            </div>

            <button 
              className="hamburger"
              onClick={() => setOpen(!open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>

        <div className={`mobile-menu ${open ? 'active' : ''}`}>
          <div className="mobile-menu-links">
            {links.map((link, i) => (
              <a 
                key={i} 
                href={link.href}
                onClick={() => setOpen(false)}
              >
                {link.text}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <style jsx>{`
        /* Hamburger animation */
        .hamburger span:nth-child(1) {
          transition: transform 0.3s ease;
        }
        .hamburger span:nth-child(2) {
          transition: opacity 0.3s ease;
        }
        .hamburger span:nth-child(3) {
          transition: transform 0.3s ease;
        }
        
        .hamburger.open span:nth-child(1) {
          transform: rotate(45deg) translate(6px, 6px);
        }
        .hamburger.open span:nth-child(2) {
          opacity: 0;
        }
        .hamburger.open span:nth-child(3) {
          transform: rotate(-45deg) translate(6px, -6px);
        }
      `}</style>
    </>
  );
};
export default Nav;