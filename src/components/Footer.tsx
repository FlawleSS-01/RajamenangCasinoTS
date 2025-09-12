import React from 'react';
import '../styles/footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Rajamenang Casino Bangladesh</h3>
            <p>The #1 online casino in Bangladesh with over 1,500 games, instant payouts via bKash, Nagad, Rocket, and 250% welcome bonus. Licensed and secure for safe gaming.</p>
            <div className="social-links">
              <a href="https://negolous.com/hZF17rZN" title="Follow Rajamenang on Facebook" aria-label="Facebook">
                <i className="fab fa-facebook"></i>
              </a>
              <a href="https://negolous.com/hZF17rZN" title="Follow Rajamenang on Telegram" aria-label="Telegram">
                <i className="fab fa-telegram"></i>
              </a>
              <a href="https://negolous.com/hZF17rZN" title="Follow Rajamenang on WhatsApp" aria-label="WhatsApp">
                <i className="fab fa-whatsapp"></i>
              </a>
              <a href="https://negolous.com/hZF17rZN" title="Follow Rajamenang on Instagram" aria-label="Instagram">
                <i className="fab fa-instagram"></i>
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Casino Games</h4>
            <ul>
              <li><a href="https://negolous.com/hZF17rZN">Slot Machines</a></li>
              <li><a href="https://negolous.com/hZF17rZN">Live Casino</a></li>
              <li><a href="https://negolous.com/hZF17rZN">Aviator</a></li>
              <li><a href="https://negolous.com/hZF17rZN">Teen Patti</a></li>
              <li><a href="https://negolous.com/hZF17rZN">Andar Bahar</a></li>
              <li><a href="https://negolous.com/hZF17rZN">Crazy Time</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Sports Betting</h4>
            <ul>
              <li><a href="https://negolous.com/hZF17rZN">Cricket Betting</a></li>
              <li><a href="https://negolous.com/hZF17rZN">Football Betting</a></li>
              <li><a href="https://negolous.com/hZF17rZN">BPL Betting</a></li>
              <li><a href="https://negolous.com/hZF17rZN">Live Betting</a></li>
              <li><a href="https://negolous.com/hZF17rZN">IPL Betting</a></li>
              <li><a href="https://negolous.com/hZF17rZN">EPL Betting</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Support & Info</h4>
            <ul>
              <li><a href="https://negolous.com/hZF17rZN">24/7 Live Chat</a></li>
              <li><a href="https://negolous.com/hZF17rZN">FAQ</a></li>
              <li><a href="https://negolous.com/hZF17rZN">Responsible Gaming</a></li>
              <li><a href="https://negolous.com/hZF17rZN">Terms & Conditions</a></li>
              <li><a href="https://negolous.com/hZF17rZN">Privacy Policy</a></li>
              <li><a href="https://negolous.com/hZF17rZN">Contact Us</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="payment-methods">
            <span>Payment Methods:</span>
            <div className="payment-icons">
              <i className="fab fa-cc-visa" title="Visa Card accepted at Rajamenang"></i>
              <i className="fab fa-cc-mastercard" title="Mastercard accepted at Rajamenang"></i>
              <i className="fab fa-bitcoin" title="Bitcoin USDT accepted at Rajamenang"></i>
              <span className="payment-text">bKash</span>
              <span className="payment-text">Nagad</span>
              <span className="payment-text">Rocket</span>
              <span className="payment-text">Upay</span>
            </div>
          </div>
          <p>&copy; 2024 Rajamenang Casino Bangladesh. All rights reserved. Licensed and regulated online casino for safe gaming in Bangladesh.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;