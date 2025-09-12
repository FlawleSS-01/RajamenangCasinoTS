import React from 'react';
import '../styles/floating-buttons.css';

const FloatingButtons: React.FC = () => {
  return (
    <div className="floating-buttons">
      <a href="https://negolous.com/hZF17rZN" className="floating-btn register-btn" title="Register at Rajamenang Casino Bangladesh">
        <i className="fas fa-user-plus"></i>
        <span>Register</span>
      </a>
      <a href="https://negolous.com/hZF17rZN" className="floating-btn login-btn" title="Login to Rajamenang Casino account">
        <i className="fas fa-sign-in-alt"></i>
        <span>Login</span>
      </a>
      <a href="https://negolous.com/hZF17rZN" className="floating-btn bonus-btn has-notification" title="Claim 250% Welcome Bonus at Rajamenang">
        <i className="fas fa-gift"></i>
        <span>Bonus</span>
      </a>
    </div>
  );
};

export default FloatingButtons;