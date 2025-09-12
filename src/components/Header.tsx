import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/header.css';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-content">
          <Link to="/" className="logo">
            <img src="/images/logo.png" alt="Rajamenang Casino Bangladesh" title="Rajamenang Casino - Bangladesh's #1 Online Casino" />
          </Link>
          
          <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
            <Link 
              to="/" 
              className={`nav-link ${isActive('/') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-home"></i> Home
            </Link>
            <Link 
              to="/games" 
              className={`nav-link ${isActive('/games') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-dice"></i> Games
            </Link>
            <Link 
              to="/blog" 
              className={`nav-link ${isActive('/blog') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-trophy"></i> Winners
            </Link>
            <Link 
              to="/forum" 
              className={`nav-link ${isActive('/forum') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-comments"></i> Reviews
            </Link>
            <Link 
              to="/payments" 
              className={`nav-link ${isActive('/payments') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-credit-card"></i> Payments
            </Link>
            <Link 
              to="/bonuses" 
              className={`nav-link ${isActive('/bonuses') ? 'active' : ''}`}
              onClick={() => setIsMenuOpen(false)}
            >
              <i className="fas fa-gift"></i> Bonuses
            </Link>
          </nav>

          <div className="header-actions">
            <a href="https://negolous.com/hZF17rZN" className="btn btn-login">
              <i className="fas fa-sign-in-alt"></i> <span>Login</span>
            </a>
            <a href="https://negolous.com/hZF17rZN" className="btn btn-register">
              <i className="fas fa-user-plus"></i> <span>Register</span>
            </a>
          </div>

          <button 
            className="mobile-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle navigation menu"
          >
            <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;