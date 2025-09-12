import React from 'react';
import { Helmet } from 'react-helmet';

const BonusesPromotions: React.FC = () => {
  const promotions = [
    {
      title: 'Welcome Bonus',
      amount: '250%',
      extra: '+ 100 Free Spins',
      code: 'RAJASTART',
      minDeposit: '৳500',
      description: 'Triple your first deposit and get 100 free spins on popular slots',
      src: '/images/q.webp'
    },
    {
      title: 'Weekly Cashback',
      amount: '10%',
      extra: 'on all losses',
      code: 'AUTO',
      minDeposit: 'Any amount',
      description: 'Get 10% of your losses back every Monday automatically',
      src: '/images/e.webp'
    },
    {
      title: 'Free Spins Friday',
      amount: '50',
      extra: 'Free Spins',
      code: 'FRIDAY50',
      minDeposit: '৳200',
      description: 'Get 50 free spins every Friday on Rajamenang Mega Reels',
      src: '/images/w.webp'
    },
    {
      title: 'bKash Deposit Bonus',
      amount: '20%',
      extra: 'instant bonus',
      code: 'BKASH20',
      minDeposit: '৳100',
      description: 'Extra 20% bonus on every bKash deposit, no limits',
      src: '/images/8.jpg'
    }
  ];

  const seasonalPromotions = [
    {
      event: 'Eid Jackpot Bonanza',
      bonus: '500% Match Bonus',
      prize: 'Up to ৳50,000',
      duration: 'Eid Holidays',
      src: '/images/eid.jpg'
    },
    {
      event: 'Pohela Boishakh Festival',
      bonus: '200 Free Spins',
      prize: 'On Bengali-themed slots',
      duration: 'April 14-20',
      src: '/images/pohela.webp'
    },
    {
      event: 'Independence Day Tournament',
      bonus: 'Cricket Betting Boost',
      prize: '৳100,000 Prize Pool',
      duration: 'March 26',
      src: '/images/victory.jpg'
    },
    {
      event: 'Victory Day Special',
      bonus: 'VIP Club Access',
      prize: 'Free upgrades',
      duration: 'December 16',
      src: '/images/reconciliation.jpg'
    }
  ];

  const vipLevels = [
    {
      level: 'Bronze',
      requirement: '৳10,000 deposits',
      benefits: ['5% Cashback', 'Weekly Free Spins', 'Priority Support']
    },
    {
      level: 'Silver', 
      requirement: '৳50,000 deposits',
      benefits: ['8% Cashback', 'Monthly Bonuses', 'Exclusive Tournaments']
    },
    {
      level: 'Gold',
      requirement: '৳200,000 deposits',
      benefits: ['12% Cashback', 'Personal Manager', 'Higher Limits']
    },
    {
      level: 'Diamond',
      requirement: '৳500,000 deposits',
      benefits: ['15% Cashback', 'Luxury Rewards', 'VIP Events']
    }
  ];

  return (
    <>
      <Helmet>
        <title>Rajamenang Bonuses - 250% Welcome Bonus + Exclusive Promotions</title>
        <meta name="description" content="Unlock exclusive Rajamenang bonuses in Bangladesh – claim a 250% welcome bonus + 100 free spins with promo code RAJAMBONUS. Enjoy reload offers, cashback up to 30%, daily free spins, and VIP rewards. Celebrate special events for Eid, Pohela Boishakh & Independence Day. Play trending slots like Menang, Mahjong, CANDY Stash Deluxe, Mystery & Boots Symbol, Magic TreaSures, and Hold and Win with extra jackpot chances. Login, register, or install the Rajamenang app to claim all promotions." />
        <meta name="keywords" content="rajamenang bonus, rajamenang promo code, rajamenang welcome bonus, 250% casino bonus Bangladesh, rajamenang free spins, no deposit bonus Bangladesh, rajamenang reload bonus, cashback casino BD, rajamenang VIP club, friday reload bonus Bangladesh, weekend cashback casino BD, eid casino bonus, pohela boishakh promo casino, rajamenang holiday specials, bangladesh seasonal casino promotions, rajamenang independence day jackpot, rajamenang login, rajamenang register, rajamenang app, rajamenang apk" />
      </Helmet>

      <div className="bonuses-promotions">
        <div className="container">
          <section className="page-header">
            <h1>Promotions & Bonuses – Rajamenang Casino Bangladesh</h1>
            <p className="page-subtitle">
              Every player is treated like royalty with the biggest bonuses and exclusive promo codes in Bangladesh
            </p>
          </section>

          <section className="welcome-bonus-hero">
            <div className="welcome-content">
              <div className="welcome-details">
                <h2>💎 Welcome Bonus – Triple Your First Deposit</h2>
                <div className="bonus-highlight">
                  <span className="bonus-amount">250%</span>
                  <span className="bonus-extra">+ 100 Free Spins</span>
                </div>
                <div className="bonus-features">
                  <div className="feature">
                    <i className="fas fa-coins"></i>
                    <span>Minimum Deposit: ৳500</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-mobile-alt"></i>
                    <span>Claim via bKash, Nagad, or Rocket</span>
                  </div>
                  <div className="feature">
                    <i className="fas fa-tag"></i>
                    <span>Promo Code: RAJASTART</span>
                  </div>
                </div>
                <p>This is one of the largest casino welcome bonuses in Bangladesh, giving new players the perfect start to their adventure.</p>
                <div className="welcome-actions">
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary btn-large pulse">
                    <i className="fas fa-gift"></i>
                    Claim Welcome Bonus
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="active-promotions">
            <h2>🔥 Active Promotions at Rajamenang</h2>
            <div className="promotions-grid">
              {promotions.map((promo, index) => (
                <div key={index} className="promotion-card">
                  <img src={promo.src} alt={`${promo.title} at Rajamenang Casino Bangladesh`} title={`${promo.description} - Rajamenang Casino promotion`} />
                  <div className="promotion-content">
                    <div className="promotion-header">
                      <h3>{promo.title}</h3>
                      <div className="promotion-badge">
                        <span className="amount">{promo.amount}</span>
                        <span className="extra">{promo.extra}</span>
                      </div>
                    </div>
                    <div className="promotion-details">
                      <p>{promo.description}</p>
                      <div className="promotion-info">
                        <div className="info-item">
                          <i className="fas fa-tag"></i>
                          <span>Code: {promo.code}</span>
                        </div>
                        <div className="info-item">
                          <i className="fas fa-coins"></i>
                          <span>Min: {promo.minDeposit}</span>
                        </div>
                      </div>
                    </div>
                    <div className="promotion-actions">
                      <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                        <i className="fas fa-gift"></i>
                        Claim Now
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="sports-betting-bonuses">
            <h2>🏏 Sports Betting Promotions</h2>
            <div className="sports-bonuses">
              <div className="sports-bonus-card">
                <div className="sports-bonus-icon">
                  <i className="fas fa-baseball-ball"></i>
                </div>
                <div className="sports-bonus-content">
                  <h3>Cricket Boost</h3>
                  <div className="bonus-value">50% Extra</div>
                  <p>Get 50% extra on all BPL cricket bets. Perfect for the cricket season!</p>
                  <ul>
                    <li>Bangladesh Premier League</li>
                    <li>International matches</li>
                    <li>Live betting included</li>
                  </ul>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                    <i className="fas fa-chart-line"></i>
                    Bet Cricket
                  </a>
                </div>
              </div>

              <div className="sports-bonus-card">
                <div className="sports-bonus-icon">
                  <i className="fas fa-futbol"></i>
                </div>
                <div className="sports-bonus-content">
                  <h3>Football Frenzy</h3>
                  <div className="bonus-value">2x Winnings</div>
                  <p>Double your winnings if your team scores 3 or more goals!</p>
                  <ul>
                    <li>Premier League</li>
                    <li>Champions League</li>
                    <li>World Cup matches</li>
                  </ul>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                    <i className="fas fa-futbol"></i>
                    Bet Football
                  </a>
                </div>
              </div>

              <div className="sports-bonus-card">
                <div className="sports-bonus-icon">
                  <i className="fas fa-shield-alt"></i>
                </div>
                <div className="sports-bonus-content">
                  <h3>Live Betting Insurance</h3>
                  <div className="bonus-value">Money Back</div>
                  <p>Get your money back if your bet loses in the final minutes!</p>
                  <ul>
                    <li>Last 10 minutes protection</li>
                    <li>Up to ৳10,000 refund</li>
                    <li>All sports included</li>
                  </ul>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                    <i className="fas fa-shield-alt"></i>
                    Bet Safe
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="vip-loyalty-club">
            <h2>👑 Loyalty Club – The Rajamenang Royal Experience</h2>
            <p className="section-description">
              Stay with us and unlock VIP perks as you climb through our exclusive loyalty levels.
            </p>
            <div className="vip-levels">
              {vipLevels.map((level, index) => (
                <div key={index} className="vip-level-card">
                  <div className="vip-content">
                    <div className="vip-header">
                      <h3>{level.level}</h3>
                      <span className="vip-requirement">{level.requirement}</span>
                    </div>
                    <ul className="vip-benefits">
                      {level.benefits.map((benefit, benefitIndex) => (
                        <li key={benefitIndex}>
                          <i className="fas fa-check"></i>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                      <i className="fas fa-crown"></i>
                      Join VIP
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="seasonal-promotions">
            <h2>🎉 Seasonal & Festival Bonuses</h2>
            <p className="section-description">
              Rajamenang celebrates Bangladesh's biggest moments with special casino promotions throughout the year.
            </p>
            <div className="seasonal-grid">
              {seasonalPromotions.map((season, index) => (
                <div key={index} className="seasonal-card">
                  <img src={season.src} alt={`${season.event} promotion at Rajamenang Casino Bangladesh`} title={`Special ${season.event} bonuses and offers at Rajamenang`} />
                  <div className="seasonal-content">
                    <h3>{season.event}</h3>
                    <div className="seasonal-details">
                      <div className="detail">
                        <i className="fas fa-gift"></i>
                        <span>{season.bonus}</span>
                      </div>
                      <div className="detail">
                        <i className="fas fa-trophy"></i>
                        <span>{season.prize}</span>
                      </div>
                      <div className="detail">
                        <i className="fas fa-calendar"></i>
                        <span>{season.duration}</span>
                      </div>
                    </div>
                    <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                      <i className="fas fa-star"></i>
                      Learn More
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="how-to-claim">
            <h2>✅ How to Claim Your Rajamenang Bonuses</h2>
            <div className="claim-process">
              <div className="claim-steps">
                <div className="step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <h4>Log in to Rajamenang</h4>
                    <p>Access your account or register if you're a new player</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <h4>Visit Promotions Page</h4>
                    <p>Browse all available bonuses and choose your favorite</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <h4>Enter Promo Code</h4>
                    <p>Add the bonus code if required (RAJASTART for welcome)</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <h4>Make Deposit</h4>
                    <p>Deposit with bKash, Nagad, or Rocket to activate bonus</p>
                  </div>
                </div>
                <div className="step">
                  <div className="step-number">5</div>
                  <div className="step-content">
                    <h4>Enjoy Boosted Funds</h4>
                    <p>Start playing with your bonus money and free spins</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="bonus-terms">
            <h2>📋 Important Bonus Information</h2>
            <div className="terms-content">
              <div className="terms-grid">
                <div className="term-card">
                  <i className="fas fa-clock"></i>
                  <h4>Bonus Validity</h4>
                  <p>Most bonuses are valid for 30 days from the date of claiming</p>
                </div>
                <div className="term-card">
                  <i className="fas fa-sync"></i>
                  <h4>Wagering Requirements</h4>
                  <p>Welcome bonus has 35x wagering on bonus amount</p>
                </div>
                <div className="term-card">
                  <i className="fas fa-gamepad"></i>
                  <h4>Eligible Games</h4>
                  <p>Slots contribute 100%, live casino 10% to wagering</p>
                </div>
                <div className="term-card">
                  <i className="fas fa-money-bill-wave"></i>
                  <h4>Maximum Withdrawal</h4>
                  <p>No limit on withdrawals from bonus winnings</p>
                </div>
              </div>
            </div>
          </section>

          <section className="cta-section">
            <div className="cta-content">
              <h2>🎁 Ready to Claim Your Bonuses?</h2>
              <p>Don't miss out on exclusive Rajamenang promotions and rewards</p>
              <div className="cta-highlights">
                <div className="highlight">
                  <i className="fas fa-gift"></i>
                  <span>250% Welcome Bonus</span>
                </div>
                <div className="highlight">
                  <i className="fas fa-sync-alt"></i>
                  <span>10% Weekly Cashback</span>
                </div>
                <div className="highlight">
                  <i className="fas fa-crown"></i>
                  <span>VIP Club Benefits</span>
                </div>
              </div>
              <div className="cta-actions">
                <a href="https://negolous.com/hZF17rZN" className="btn btn-primary btn-large pulse">
                  <i className="fas fa-rocket"></i>
                  Claim Welcome Bonus
                </a>
                <a href="https://negolous.com/hZF17rZN" className="btn btn-secondary btn-large">
                  <i className="fas fa-user-plus"></i>
                  Register Account
                </a>
                <a href="https://negolous.com/hZF17rZN" className="btn btn-accent btn-large">
                  <i className="fas fa-mobile-alt"></i>
                  Download App
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default BonusesPromotions;