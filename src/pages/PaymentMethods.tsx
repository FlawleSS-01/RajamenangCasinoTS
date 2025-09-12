import React from 'react';
import { Helmet } from 'react-helmet';

const PaymentMethods: React.FC = () => {
  const paymentMethods = [
    {
      name: 'bKash',
      src: '/images/bkash.webp',
      type: 'Mobile Wallet',
      depositTime: 'Instant',
      withdrawalTime: '30-90 seconds',
      minDeposit: '৳200',
      maxWithdrawal: '৳500,000',
      bonus: '20% Bonus on Every Deposit'
    },
    {
      name: 'Nagad',
      src: '/images/nagad.png',
      type: 'Mobile Wallet',
      depositTime: 'Instant',
      withdrawalTime: '30-90 seconds',
      minDeposit: '৳200',
      maxWithdrawal: '৳500,000',
      bonus: 'Random Cash Rewards'
    },
    {
      name: 'Rocket',
      src: '/images/rocket.png',
      type: 'Mobile Wallet',
      depositTime: 'Instant',
      withdrawalTime: '30-90 seconds',
      minDeposit: '৳200',
      maxWithdrawal: '৳500,000',
      bonus: 'Lucky Draw Doubles'
    },
    {
      name: 'Upay',
      src: '/images/bank.png',
      type: 'Mobile Wallet',
      depositTime: 'Instant',
      withdrawalTime: '30-90 seconds',
      minDeposit: '৳200',
      maxWithdrawal: '৳500,000',
      bonus: 'Special Promotions'
    },
    {
      name: 'USDT',
      src: '/images//usdt.png',
      type: 'Cryptocurrency',
      depositTime: '2-5 minutes',
      withdrawalTime: '5-15 minutes',
      minDeposit: '$10 USDT',
      maxWithdrawal: '$25,000 USDT',
      bonus: 'Crypto Bonuses Available'
    },
    {
      name: 'Visa/Mastercard',
      src: '/images/visa.jpg',
      type: 'Bank Cards',
      depositTime: 'Instant',
      withdrawalTime: '1-3 business days',
      minDeposit: '৳500',
      maxWithdrawal: '৳1,000,000',
      bonus: 'Card Holder Specials'
    }
  ];

  return (
    <>
      <Helmet>
        <title>Rajamenang Payments - Instant Deposits & Withdrawals Bangladesh</title>
        <meta name="description" content="Deposit & withdraw instantly with Rajamenang Bangladesh – payouts in under 90 seconds via bKash, Nagad, Rocket, Upay, Visa/Mastercard, and USDT crypto. Start playing from ৳50, withdraw up to ৳500,000, and enjoy Bangladesh's fastest & safest casino payments at Rajamenang, supporting all trending games like Menang, Mahjong, CANDY Stash Deluxe, and Pharaoh's Sun. Install the Rajamenang app or APK for mobile gameplay." />
        <meta name="keywords" content="rajamenang payments, rajamenang bKash, rajamenang Nagad, casino with bKash Bangladesh, nagad betting site BD, rocket casino Bangladesh, upay casino Bangladesh, crypto casino Bangladesh, USDT casino BD, instant payout casino Bangladesh, 90 seconds withdrawal BD, fast deposit casino rajamenang, 50 taka deposit casino Bangladesh, low minimum deposit casino BD, safe withdrawal casino BD, mobile payments rajamenang, sslcommerz casino BD, rajamenang app, rajamenang apk" />
      </Helmet>

      <div className="payments">
        <div className="container">
          <section className="page-header">
            <h1>Payments & Withdrawals – Rajamenang Casino Bangladesh</h1>
            <p className="page-subtitle">
              Fast and secure payments tailored for Bangladeshi players with instant deposits and lightning-quick withdrawals
            </p>
          </section>

          <section className="payment-overview">
            <div className="overview-content">
              <h2>⚡ Why Rajamenang Has the Best Payment System in Bangladesh</h2>
              <p>
                At Rajamenang Casino Bangladesh, we know that fast and secure payments are just as important as great games. 
                That's why we've built a system tailored for Bangladeshi players, offering instant deposits, quick withdrawals, 
                and mobile-friendly payment methods like bKash, Nagad, and Rocket.
              </p>
              <div className="payment-features">
                <div className="feature">
                  <i className="fas fa-bolt"></i>
                  <h4>Instant Deposits</h4>
                  <p>Funds appear in your account within seconds</p>
                </div>
                <div className="feature">
                  <i className="fas fa-clock"></i>
                  <h4>90-Second Withdrawals</h4>
                  <p>Fastest payouts in Bangladesh</p>
                </div>
                <div className="feature">
                  <i className="fas fa-shield-alt"></i>
                  <h4>100% Secure</h4>
                  <p>SSL encryption and verified channels</p>
                </div>
                <div className="feature">
                  <i className="fas fa-gift"></i>
                  <h4>Payment Bonuses</h4>
                  <p>Extra rewards for using local methods</p>
                </div>
              </div>
            </div>
          </section>

          <section className="payment-methods-grid">
            <h2>💳 Available Payment Methods</h2>
            <div className="methods-grid">
              {paymentMethods.map((method, index) => (
                <div key={index} className="method-card">
                  <img src={method.src} alt={`${method.name} payments at Rajamenang Casino Bangladesh`} title={`Instant ${method.name} deposits and withdrawals at Rajamenang`} />
                  <div className="method-content">
                    <div className="method-header">
                      <h3>{method.name}</h3>
                      <span className="method-type">{method.type}</span>
                    </div>
                    <div className="method-details">
                      <div className="detail">
                        <i className="fas fa-arrow-down"></i>
                        <div>
                          <span className="label">Deposit Time</span>
                          <span className="value">{method.depositTime}</span>
                        </div>
                      </div>
                      <div className="detail">
                        <i className="fas fa-arrow-up"></i>
                        <div>
                          <span className="label">Withdrawal Time</span>
                          <span className="value">{method.withdrawalTime}</span>
                        </div>
                      </div>
                      <div className="detail">
                        <i className="fas fa-coins"></i>
                        <div>
                          <span className="label">Min Deposit</span>
                          <span className="value">{method.minDeposit}</span>
                        </div>
                      </div>
                      <div className="detail">
                        <i className="fas fa-money-bill-wave"></i>
                        <div>
                          <span className="label">Max Withdrawal</span>
                          <span className="value">{method.maxWithdrawal}</span>
                        </div>
                      </div>
                    </div>
                    <div className="method-bonus">
                      <i className="fas fa-star"></i>
                      <span>{method.bonus}</span>
                    </div>
                    <div className="method-actions">
                      <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                        <i className="fas fa-plus"></i>
                        Deposit
                      </a>
                      <a href="https://negolous.com/hZF17rZN" className="btn btn-secondary">
                        <i className="fas fa-minus"></i>
                        Withdraw
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="deposit-process">
            <h2>📝 How to Deposit at Rajamenang</h2>
            <div className="process-content">
              <div className="process-steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Login to Your Account</h4>
                    <p>Access your Rajamenang casino account or register if you're new</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Go to Cashier</h4>
                    <p>Click on the "Deposit" button in your account dashboard</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>Choose Payment Method</h4>
                    <p>Select bKash, Nagad, Rocket, Upay, or any preferred method</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h4>Enter Amount & Confirm</h4>
                    <p>Add your deposit amount and complete the secure transaction</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">5</div>
                  <div className="step-content">
                    <h4>Start Playing Instantly</h4>
                    <p>Funds appear immediately - begin playing your favorite games</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="withdrawal-process">
            <h2>💰 How to Withdraw at Rajamenang</h2>
            <div className="process-content">
              <div className="process-steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Log in to Account</h4>
                    <p>Access your Rajamenang account with your credentials</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Go to Cashier → Withdraw</h4>
                    <p>Navigate to the withdrawal section in your account</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>Choose Payment Method</h4>
                    <p>Select bKash, Nagad, Rocket, or your preferred method</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h4>Enter Withdrawal Amount</h4>
                    <p>Specify how much you want to withdraw from your balance</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">5</div>
                  <div className="step-content">
                    <h4>Receive Money in 90 Seconds</h4>
                    <p>Your winnings arrive in your mobile wallet or account instantly</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="payment-bonuses">
            <h2>🎁 Exclusive Payment Method Bonuses</h2>
            <div className="bonuses-grid">
              <div className="bonus-card">
                <img src="/images/bkash.webp" alt="bKash deposit bonus at Rajamenang Casino Bangladesh" title="Get 20% bonus on every bKash deposit at Rajamenang" />
                <div className="bonus-content">
                  <h4>bKash Deposit Bonus</h4>
                  <div className="bonus-amount">20% Extra</div>
                  <p>Get 20% bonus on every bKash deposit. Perfect for regular players who want consistent rewards.</p>
                  <ul>
                    <li>Available on all deposits</li>
                    <li>No maximum limit</li>
                    <li>Instant credit</li>
                  </ul>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                    <i className="fas fa-gift"></i>
                    Claim Bonus
                  </a>
                </div>
              </div>

              <div className="bonus-card">
                <img src="/images/nagad.png" alt="Nagad surprise bonus at Rajamenang Casino Bangladesh" title="Random cash rewards with Nagad payments at Rajamenang" />
                <div className="bonus-content">
                  <h4>Nagad Surprise Bonus</h4>
                  <div className="bonus-amount">Up to ৳1,000</div>
                  <p>Random cash rewards for Nagad users. Every deposit has a chance to trigger surprise bonuses.</p>
                  <ul>
                    <li>Random bonus amounts</li>
                    <li>Surprise triggers</li>
                    <li>Up to ৳1,000 extra</li>
                  </ul>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                    <i className="fas fa-surprise"></i>
                    Try Your Luck
                  </a>
                </div>
              </div>

              <div className="bonus-card">
                <img src="/images/rocket.png" alt="Rocket lucky draw at Rajamenang Casino Bangladesh" title="Double your deposit with Rocket lucky draw at Rajamenang" />
                <div className="bonus-content">
                  <h4>Rocket Lucky Draw</h4>
                  <div className="bonus-amount">2x Deposit</div>
                  <p>Chance to win double your deposit amount with Rocket payments. The more you deposit, the better your chances.</p>
                  <ul>
                    <li>Double deposit prizes</li>
                    <li>Monthly draws</li>
                    <li>Guaranteed winners</li>
                  </ul>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                    <i className="fas fa-rocket"></i>
                    Enter Draw
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="security-features">
            <h2>🔒 Security & Safety Features</h2>
            <div className="security-content">
              <img src="/images/31-2.jpg" alt="Secure payments at Rajamenang Casino Bangladesh" title="Advanced security features for safe gaming at Rajamenang Casino" />
              <div className="security-list">
                <div className="security-item">
                  <i className="fas fa-lock"></i>
                  <div>
                    <h4>SSL Encryption</h4>
                    <p>All transactions protected with advanced 256-bit SSL encryption</p>
                  </div>
                </div>
                <div className="security-item">
                  <i className="fas fa-shield-alt"></i>
                  <div>
                    <h4>Licensed Operations</h4>
                    <p>Fully licensed and regulated online casino with verified operations</p>
                  </div>
                </div>
                <div className="security-item">
                  <i className="fas fa-user-shield"></i>
                  <div>
                    <h4>Identity Protection</h4>
                    <p>Personal data protected with industry-standard security protocols</p>
                  </div>
                </div>
                <div className="security-item">
                  <i className="fas fa-credit-card"></i>
                  <div>
                    <h4>Secure Channels</h4>
                    <p>All payments processed through verified and trusted channels</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="payment-support">
            <h2>💬 Payment Support & Help</h2>
            <div className="support-content">
              <div className="support-options">
                <div className="support-option">
                  <img src="" alt="24/7 payment support at Rajamenang Casino Bangladesh" title="Get help with payments 24/7 at Rajamenang Casino" />
                  <div className="support-info">
                    <h4>24/7 Live Chat</h4>
                    <p>Instant help with deposits, withdrawals, and payment issues</p>
                    <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                      <i className="fas fa-comments"></i>
                      Start Chat
                    </a>
                  </div>
                </div>
                <div className="support-option">
                  <img src="" alt="Bangla language support for payments at Rajamenang" title="Native Bengali language support for all payment queries" />
                  <div className="support-info">
                    <h4>Bangla Support</h4>
                    <p>Native language assistance for all payment-related questions</p>
                    <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                      <i className="fas fa-language"></i>
                      Get Help
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="cta-section">
            <div className="cta-content">
              <h2>💳 Ready to Experience Lightning-Fast Payments?</h2>
              <p>Join Rajamenang and enjoy Bangladesh's fastest payment system</p>
              <div className="cta-stats">
                <div className="stat">
                  <span className="number">90s</span>
                  <span className="label">Withdrawal Time</span>
                </div>
                <div className="stat">
                  <span className="number">৳50</span>
                  <span className="label">Minimum Deposit</span>
                </div>
                <div className="stat">
                  <span className="number">৳5L</span>
                  <span className="label">Max Payout</span>
                </div>
              </div>
              <div className="cta-actions">
                <a href="https://negolous.com/hZF17rZN" className="btn btn-primary btn-large">
                  <i className="fas fa-rocket"></i>
                  Start Playing Now
                </a>
                <a href="https://negolous.com/hZF17rZN" className="btn btn-secondary btn-large">
                  <i className="fas fa-mobile-alt"></i>
                  Download App
                </a>
                <a href="https://negolous.com/hZF17rZN" className="btn btn-accent btn-large">
                  <i className="fas fa-gift"></i>
                  Claim Deposit Bonus
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default PaymentMethods;