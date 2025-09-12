import React from 'react';
import { Helmet } from 'react-helmet';
import '../styles/homepage.css';

const Homepage: React.FC = () => {
  const games = [
    { name: 'Candy Stash Deluxe', src: '/images/x1.webp' },
    { name: 'Royal Crown 777', src: '/images/15.jpeg' },
    { name: 'Mystery & Boots Symbol', src: '/images/16.jpeg' },
    { name: 'Magic Treasures', src: '/images/14.jpeg' },
    { name: "Pharaoh's Sun", src: '/images/18.jpeg' },
    { name: 'Dynamite Dwarfs', src: '/images/x3.webp' },
    { name: 'Mahjong Menang', src: '/images/22.jpeg' },
    { name: 'Wild Shooter', src: '/images/17.jpeg' }
  ];

  return (
    <>
      <Helmet>
        <title>Rajamenang Casino - Bangladesh's #1 Online Casino & Betting Powerhouse</title>
        <meta name="description" content="Play at Rajamenang Casino Bangladesh – the #1 online casino with over 1,500 games, Bangla live dealers, and instant payouts via bKash, Nagad, Rocket, Upay, USDT. Claim a 250% welcome bonus + 100 free spins, bet on BPL cricket, England vs South Africa, Afghanistan vs Pakistan, Zimbabwe vs Sri Lanka, and football including Real Madrid vs Mallorca. Enjoy exclusive jackpots on Rajamenang Mega Reels, Menang, Mahjong, CANDY Stash Deluxe, Mystery & Boots Symbol, Magic TreaSures, Hold and Win, BOOST SYMBOL, RANDOM WILD, Wild Shooter, Pharaoh'S SUN, Dynamite Dwarfs, Royal Crown 777. Safe withdrawals in under 90 seconds. Play anytime via Rajamenang app, APK, or web." />
        <meta name="keywords" content="rajamenang, rajamenang casino, rajamenang Bangladesh, rajamenang online casino, play slots Bangladesh, rajamenang bKash, casino with Nagad, fast withdrawal casino BD, instant payout casino Bangladesh, rajamenang bonus code, rajamenang cricket betting, live casino Bangladesh, Bangla dealers casino, rajamenang Mega Reels, best online casino Bangladesh, crash games Bangladesh, aviator rajamenang, rajamenang football betting, BPL betting site Bangladesh, rajamenang VIP club, 250% welcome bonus casino BD, menang, mahjong, CANDY Stash Deluxe, Mystery & Boots Symbol, Magic TreaSures, Hold and Win, BOOST SYMBOL, RANDOM WILD, Wild Shooter, Pharaoh'S SUN, Dynamite Dwarfs, Royal Crown 777, england vs south africa, afghanistan vs pakistan, zimbabwe vs sri lanka, real madrid vs mallorca, rajamenang login, rajamenang register, rajamenang app, rajamenang apk, rajamenang install, rajamenang slot, rajamenang game, rajamenang promotion" />
      </Helmet>

      <div className="homepage">
        <section className="hero-section">
          <div className="container">
            <div className="hero-content">
              <div className="hero-text">
                <h1 className="hero-title">
                  Rajamenang Casino Bangladesh
                  <span className="subtitle">Get a 250% Welcome Bonus + 150 Free Spins!</span>
                </h1>
                <p className="hero-description">
                  Welcome to Rajamenang Casino Bangladesh, the country's most trusted and powerful online casino and betting hub. 
                  With over 1,800+ games, Bangla live dealers, and instant payouts via bKash, Nagad, Rocket, Upay, and USDT.
                </p>
                <div className="hero-features">
                  <div className="feature" style={{'--i': 0} as React.CSSProperties}>
                    <i className="fas fa-bolt"></i>
                    <span>Lightning-Fast Withdrawals in under 90 seconds</span>
                  </div>
                  <div className="feature" style={{'--i': 1} as React.CSSProperties}>
                    <i className="fas fa-gamepad"></i>
                    <span>1,800+ Games including exclusive Rajamenang slots</span>
                  </div>
                  <div className="feature" style={{'--i': 2} as React.CSSProperties}>
                    <i className="fas fa-mobile-alt"></i>
                    <span>Bangladesh-Friendly Payments from just ৳50</span>
                  </div>
                  <div className="feature" style={{'--i': 3} as React.CSSProperties}>
                    <i className="fas fa-users"></i>
                    <span>Bangla Live Dealers for authentic gaming</span>
                  </div>
                </div>
                <div className="hero-actions">
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary btn-large">
                    <i className="fas fa-play"></i>
                    Play Rajamenang Casino Now
                  </a>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-secondary btn-large">
                    <i className="fas fa-gift"></i>
                    Join Rajamenang Bonus Club
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="promo-banners">
          <div className="container">
            <div className="banner-grid">
              <div className="banner-card giveaway">
                <div className="banner-content">
                  <h3>We give away a BRABUS 900</h3>
                  <p>55 prizes from Apple and thousands of free spins in LUCKY DRIVE</p>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                    <i className="fas fa-gift"></i>
                    Participate
                  </a>
                </div>
              </div>
              
              <div className="banner-card cashback">
                <div className="banner-content">
                  <h3>Cashback up to 30% on casino</h3>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-secondary">
                    <i className="fas fa-coins"></i>
                    Go to casino
                  </a>
                </div>
              </div>
              
              <div className="banner-card bonus">
                <div className="banner-content">
                  <h3>Bonus +500%</h3>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                    <i className="fas fa-user-plus"></i>
                    Registration
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="game-categories">
          <div className="container">
            <h2 className="section-title">Game Categories</h2>
            <div className="category-grid">
              <div className="category-card">
                <img src="/images/2.jpg" alt="Rajamenang Slot Machines - 2000+ games available" title="Play 2000+ slot machines at Rajamenang Casino Bangladesh" />
                <div className="category-icon">
                  <i className="fas fa-dice"></i>
                </div>
                <div className="category-content">
                  <h3>Slot Machines</h3>
                  <span className="game-count">2000+ games</span>
                </div>
              </div>

              <div className="category-card">
                <img src="/images/1.jpg" alt="Rajamenang Live Casino with Bangla dealers" title="Play live casino games with native Bangla dealers at Rajamenang" />
                <div className="category-icon">
                  <i className="fas fa-video"></i>
                </div>
                <div className="category-content">
                  <h3>Live Casino</h3>
                  <span className="game-count">Bangla dealers</span>
                </div>
              </div>

              <div className="category-card">
                <img src="/images/sports.jpg" alt="Rajamenang Sports Betting - Live odds for cricket and football" title="Bet on cricket, football and sports with live odds at Rajamenang" />
                <div className="category-icon">
                  <i className="fas fa-futbol"></i>
                </div>
                <div className="category-content">
                  <h3>Sports Betting</h3>
                  <span className="game-count">Live odds</span>
                </div>
              </div>

              <div className="category-card">
                <img src="/images/8.jpg" alt="Rajamenang Jackpots - Mega prizes and daily winners" title="Win mega jackpots and daily prizes at Rajamenang Casino" />
                <div className="category-icon">
                  <i className="fas fa-trophy"></i>
                </div>
                <div className="category-content">
                  <h3>Jackpots</h3>
                  <span className="game-count">Mega prizes</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="featured-games">
          <div className="container">
            <h2 className="section-title">🔥 Spotlight Games on Rajamenang Casino Bangladesh</h2>
            <div className="games-grid">
              {games.map((game, index) => (
                <div key={index} className="game-card">
                  <img
                    src={game.src}
                    alt={`${game.name} - Exclusive slot at Rajamenang Casino Bangladesh`}
                    title={`Play ${game.name} with jackpots and bonuses at Rajamenang`}
                  />
                  <div className="game-overlay">
                    <h4>{game.name}</h4>
                    <a href="https://negolous.com/hZF17rZN" className="btn btn-play">
                      <i className="fas fa-play"></i>
                      Play Now
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="sports-predictions">
          <div className="container">
            <h2 className="section-title">🏏 Sports Betting Predictions on Rajamenang</h2>
            <div className="predictions-grid">
              <div className="prediction-card">
                <img src="/images/es.jpg" alt="England vs South Africa cricket betting at Rajamenang" title="Bet on England vs South Africa cricket match with Rajamenang odds" />
                <div className="prediction-content">
                  <h4>England vs South Africa</h4>
                  <p>Rajamenang tips England's batting strength for victory</p>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                    <i className="fas fa-chart-line"></i>
                    Bet Now
                  </a>
                </div>
              </div>

              <div className="prediction-card">
                <img src="/images/ad.jpg" alt="Afghanistan vs Pakistan cricket betting at Rajamenang" title="Place bets on Afghanistan vs Pakistan with live Rajamenang odds" />
                <div className="prediction-content">
                  <h4>Afghanistan vs Pakistan</h4>
                  <p>Close showdown with bowling dominance expected</p>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                    <i className="fas fa-chart-line"></i>
                    Bet Now
                  </a>
                </div>
              </div>

              <div className="prediction-card">
                <img src="/images/rm.jpg" alt="Real Madrid vs Mallorca football betting at Rajamenang" title="Bet on Real Madrid vs Mallorca football with Rajamenang sports odds" />
                <div className="prediction-content">
                  <h4>Real Madrid vs Mallorca</h4>
                  <p>Madrid heavily backed on Rajamenang markets</p>
                  <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                    <i className="fas fa-chart-line"></i>
                    Bet Now
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="testimonials">
          <div className="container">
            <h2 className="section-title">💬 Player Testimonials on Rajamenang Bangladesh</h2>
            <div className="testimonials-grid">
              <div className="testimonial-card">
                <div className="testimonial-content">
                  <blockquote>
                    "I hit Royal Crown 777 for ৳3M — Rajamenang bKash payout was instant!"
                  </blockquote>
                  <cite>– Rahim, Dhaka</cite>
                </div>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-content">
                  <blockquote>
                    "Crazy Time on Rajamenang paid me 10,000x — Nagad withdrawal in 90 seconds!"
                  </blockquote>
                  <cite>– Tania, Chittagong</cite>
                </div>
              </div>

              <div className="testimonial-card">
                <div className="testimonial-content">
                  <blockquote>
                    "Mahjong Menang gave me cascading jackpots — Rajamenang is my #1 casino."
                  </blockquote>
                  <cite>– Hasan, Sylhet</cite>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="cta-section">
          <div className="container">
            <div className="cta-content">
              <h2>🚀 Start Your Rajamenang Journey Today!</h2>
              <p>Join thousands of winning players at Bangladesh's most trusted online casino</p>
              <div className="cta-steps">
                <div className="step">
                  <span className="step-number">1</span>
                  <p>Sign up instantly at Rajamenang Casino</p>
                </div>
                <div className="step">
                  <span className="step-number">2</span>
                  <p>Deposit from just ৳50 via bKash, Nagad, or Rocket</p>
                </div>
                <div className="step">
                  <span className="step-number">3</span>
                  <p>Play 1,800+ slots, sports bets, and live casino</p>
                </div>
                <div className="step">
                  <span className="step-number">4</span>
                  <p>Withdraw up to ৳500,000 in less than 2 minutes</p>
                </div>
              </div>
              <div className="cta-actions">
                <a href="https://negolous.com/hZF17rZN" className="btn btn-primary btn-large pulse">
                  <i className="fas fa-rocket"></i>
                  Play Rajamenang Casino Now
                </a>
                <a href="https://negolous.com/hZF17rZN" className="btn btn-secondary btn-large">
                  <i className="fas fa-gift"></i>
                  Join Rajamenang Bonus Club
                </a>
                <a href="https://negolous.com/hZF17rZN" className="btn btn-accent btn-large">
                  <i className="fas fa-chart-line"></i>
                  Bet Cricket & Football
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Homepage;