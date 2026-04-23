import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar navbar-expand-lg navbar-dark shadow-sm sticky-top ${isScrolled ? 'navbar-scrolled' : ''}`}
         style={{
           background: isScrolled
             ? 'linear-gradient(135deg, rgba(102, 126, 234, 0.95), rgba(118, 75, 162, 0.95))'
             : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
           backdropFilter: isScrolled ? 'blur(10px)' : 'none',
           transition: 'all 0.3s ease-in-out',
           zIndex: 1030
         }}>
      <div className="container">
        <Link className="navbar-brand btn btn-link p-0" to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
          <i className="fas fa-file-pdf me-2"></i>
          PDF Merger
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link className="nav-link" to="/">Home</Link>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#features">Features</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#how">How It Works</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#pricing">Pricing</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#faq">FAQ</a>
            </li>
            <li className="nav-item">
              <Link className="btn btn-outline-light ms-3" to="/login">Sign In</Link>
            </li>
            <li className="nav-item">
              <Link className="btn btn-light ms-2" to="/merge">Get Started</Link>
            </li>
          </ul>
        </div>
      </div>

    </nav>
  );
};

export default Navbar;