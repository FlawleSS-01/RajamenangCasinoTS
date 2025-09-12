import React from 'react';
import { Helmet } from 'react-helmet';

const slotGames = [
  {
    name: 'Candy Stash Deluxe',
    src: '/images/x1.webp',
  },
  {
    name: 'Mystery & Boots Symbol',
    src: '/images/18.jpeg',
  },
  {
    name: 'Magic Treasures',
    src: '/images/14.jpeg',
  },
  {
    name: 'Royal Crown 777',
    src: '/images/15.jpeg',
  },
  {
    name: "Pharaoh's Sun",
    src: '/images/18.jpeg',
  },
  {
    name: 'Dynamite Dwarfs',
    src: '/images/x3.webp',
  },
  {
    name: 'Gates of Olympus',
    src: '/images/2.webp',
  },
  {
    name: 'Sweet Bonanza',
    src: '/images/3.webp',
  },
  {
    name: 'Mega Moolah',
    src: '/images/4.webp',
  },
  {
    name: 'Mahjong Menang',
    src: '/images/10.png',
  },
  {
    name: 'Hold and Win',
    src: '/images/x2.jpg',
  },
  {
    name: 'Wild Shooter',
    src: '/images/17.jpeg',
  },
];

const liveGames = [
  {
    name: 'Teen Patti',
    src: '/images/13.webp',
  },
  {
    name: 'Andar Bahar',
    src: '/images/14.webp',
  },
  {
    name: 'VIP Blackjack',
    src: '/images/6.webp',
  },
  {
    name: 'Lightning Roulette',
    src: '/images/5.webp',
  },
  {
    name: 'Crazy Time',
    src: '/images/7.webp',
  },
  {
    name: 'Monopoly Live',
    src: '/images/18.webp',
  },
  {
    name: 'Baccarat',
    src: '/images/15.webp',
  },
  {
    name: 'Dragon Tiger',
    src: '/images/20.jpeg',
  },
];

const crashGames = [
  {
    name: 'Aviator',
    src: '/images/15.jpg',
  },
  {
    name: 'Plinko',
    src: '/images/17.jpg',
  },
  {
    name: 'Mines',
    src: '/images/19.jpeg',
  },
  {
    name: 'JetX',
    src: '/images/16.jpg',
  },
  {
    name: 'Wild Shooter Arcade',
    src: '/images/17.jpeg',
  },
  {
    name: 'Crash X',
    src: '/images/21.jpeg',
  },
];

const sports = [
  {
    name: 'Cricket Betting',
    src: '/images/cricket.webp',
    alt: 'Cricket betting at Rajamenang - BPL IPL betting Bangladesh',
    title: 'Bet on cricket including BPL, IPL, and international matches at Rajamenang',
    matches: [
      'England vs South Africa',
      'Afghanistan vs Pakistan',
      'Zimbabwe vs Sri Lanka',
    ],
    icon: 'fas fa-chart-line',
    btnText: 'Bet Cricket',
  },
  {
    name: 'Football Betting',
    src: '/images/football.jpeg',
    alt: 'Football betting at Rajamenang - EPL Champions League La Liga',
    title: 'Bet on football including EPL, Champions League, La Liga at Rajamenang',
    matches: [
      'Real Madrid vs Mallorca',
      'Premier League',
      'World Cup Qualifiers',
    ],
    icon: 'fas fa-futbol',
    btnText: 'Bet Football',
  },
];

const GameCatalog: React.FC = () => {
  return (
    <>
      <Helmet>
        <title>Rajamenang Casino Games – Bangladesh's Largest Online Casino Collection</title>
        <meta name="description" content="Discover 1,500+ games at Rajamenang Bangladesh, including jackpot slots, Aviator crash game, Teen Patti, Crazy Time, Lightning Roulette, and exclusive Rajamenang Mega Reels. Play live tables with Bangla dealers, try Sweet Bonanza, Wolf Gold, Mega Moolah, and trending slots like Menang, Mahjong, CANDY Stash Deluxe, Mystery & Boots Symbol, Magic TreaSures, Hold and Win, BOOST SYMBOL, RANDOM WILD, Wild Shooter, Pharaoh'S SUN, Dynamite Dwarfs, Royal Crown 777. Play anywhere via Rajamenang app or APK with secure payouts via bKash & Nagad." />
        <meta name="keywords" content="rajamenang games, rajamenang slots, rajamenang Mega Reels, online slots Bangladesh, jackpot slots BD, aviator Bangladesh, crash games BD, play Plinko Bangladesh, rajamenang live casino, roulette Bangladesh, blackjack Bangladesh, teen patti rajamenang, andar bahar BD, crazy time Bangladesh, monopoly live BD, rajamenang free demos, best casino games Bangladesh, mega moolah Bangladesh, rajamenang Wolf Gold, gates of olympus rajamenang, sweet bonanza rajamenang, Menang, Mahjong, CANDY Stash Deluxe, Mystery & Boots Symbol, Magic TreaSures, Hold and Win, BOOST SYMBOL, RANDOM WILD, Wild Shooter, Pharaoh'S SUN, Dynamite Dwarfs, Royal Crown 777, rajamenang slot, rajamenang game, rajamenang apk, rajamenang install" />
      </Helmet>

      <div className="game-catalog">
        <div className="container">
          <section className="page-header">
            <h1>Rajamenang Casino Games – Bangladesh's Largest Collection</h1>
            <p className="page-subtitle">
              Play 1,800+ Slots, Live Casino, Crash Games & Betting Exclusives with Instant Rajamenang Withdrawals
            </p>
          </section>

          <section className="games-overview">
            <div className="overview-grid">
              <div className="overview-card">
                <div className="overview-content">
                  <h3>1,800+ Games</h3>
                  <p>More than any other casino in Bangladesh</p>
                </div>
              </div>
              <div className="overview-card">
                <div className="overview-content">
                  <h3>Bangla Live Dealers</h3>
                  <p>Native speakers for authentic gaming</p>
                </div>
              </div>
              <div className="overview-card">
                <div className="overview-content">
                  <h3>Instant Payouts</h3>
                  <p>bKash, Nagad, Rocket in seconds</p>
                </div>
              </div>
            </div>
          </section>

          <section className="slot-games">
            <h2>🎰 Top Slot Machines at Rajamenang Casino Bangladesh</h2>
            <div className="games-grid">
              {slotGames.map((game, index) => (
                <div key={index} className="game-card">
                  <img
                    src={game.src}
                    alt={`${game.name} slot machine at Rajamenang Casino Bangladesh`}
                    title={`Play ${game.name} with exclusive bonuses and jackpots at Rajamenang`}
                  />
                  <div className="game-info">
                    <h4>{game.name}</h4>
                    <div className="game-features">
                      <span className="feature">Jackpots</span>
                      <span className="feature">Free Spins</span>
                      <span className="feature">Multipliers</span>
                    </div>
                    <div className="game-actions">
                      <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                        <i className="fas fa-play"></i>
                        Play Now
                      </a>
                      <a href="https://negolous.com/hZF17rZN" className="btn btn-secondary">
                        <i className="fas fa-eye"></i>
                        Demo
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="live-casino">
            <h2>♠ Live Casino on Rajamenang Bangladesh</h2>
            <p className="section-description">
              Play with professional Bangla-speaking dealers in our state-of-the-art live casino studios.
            </p>
            <div className="games-grid">
              {liveGames.map((game, index) => (
                <div key={index} className="game-card live-game">
                  <img
                    src={game.src}
                    alt={`${game.name} live casino game with Bangla dealers at Rajamenang`}
                    title={`Play ${game.name} live with native Bengali dealers at Rajamenang Casino`}
                  />
                  <div className="live-indicator">
                    <i className="fas fa-circle"></i>
                    <span>LIVE</span>
                  </div>
                  <div className="game-info">
                    <h4>{game.name}</h4>
                    <div className="game-features">
                      <span className="feature">Bangla Dealers</span>
                      <span className="feature">HD Stream</span>
                      <span className="feature">Chat</span>
                    </div>
                    <div className="game-actions">
                      <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                        <i className="fas fa-video"></i>
                        Join Table
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="crash-games">
            <h2>🔥 Crash & Instant Games on Rajamenang Casino</h2>
            <div className="games-grid">
              {crashGames.map((game, index) => (
                <div key={index} className="game-card crash-game">
                  <img
                    src={game.src}
                    alt={`${game.name} crash game at Rajamenang Casino Bangladesh`}
                    title={`Play ${game.name} instant crash game with multipliers at Rajamenang`}
                  />
                  <div className="game-info">
                    <h4>{game.name}</h4>
                    <div className="game-features">
                      <span className="feature">Instant Win</span>
                      <span className="feature">Multipliers</span>
                      <span className="feature">Fast Paced</span>
                    </div>
                    <div className="game-actions">
                      <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                        <i className="fas fa-rocket"></i>
                        Play Now
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="sports-betting">
            <h2>🏏 Sports Betting on Rajamenang Casino Bangladesh</h2>
            <div className="sports-grid">
              {sports.map((sport) => (
                <div className="sport-card" key={sport.name}>
                  <img
                    src={sport.src}
                    alt={sport.alt}
                    title={sport.title}
                  />
                  <div className="sport-info">
                    <h4>{sport.name}</h4>
                    <p>{sport.name === 'Cricket Betting' ? 'BPL, IPL, International matches' : 'EPL, Champions League, La Liga'}</p>
                    <ul>
                      {sport.matches.map((match, i) => (
                        <li key={i}>{match}</li>
                      ))}
                    </ul>
                    <a href="https://negolous.com/hZF17rZN" className="btn btn-primary">
                      <i className={sport.icon}></i>
                      {sport.btnText}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="why-choose">
            <h2>📢 Why Choose Rajamenang Casino Bangladesh Games?</h2>
            <div className="features-grid">
              <div className="feature-card">
                <i className="fas fa-gamepad"></i>
                <h4>Largest Collection</h4>
                <p>Over 1,800+ games — more than any other casino in Bangladesh</p>
              </div>
              <div className="feature-card">
                <i className="fas fa-star"></i>
                <h4>Exclusive Games</h4>
                <p>Access to Mahjong Menang, Candy Stash Deluxe, Royal Crown 777</p>
              </div>
              <div className="feature-card">
                <i className="fas fa-users"></i>
                <h4>Bangla Dealers</h4>
                <p>Native-speaking live casino dealers for authentic experience</p>
              </div>
              <div className="feature-card">
                <i className="fas fa-mobile-alt"></i>
                <h4>Mobile Optimized</h4>
                <p>Play anywhere via Rajamenang app, APK, or mobile browser</p>
              </div>
            </div>
          </section>

          <section className="cta-section">
            <div className="cta-content">
              <h2>🎮 Ready to Play at Rajamenang?</h2>
              <p>Join Bangladesh's largest gaming community today</p>
              <div className="cta-actions">
                <a href="https://negolous.com/hZF17rZN" className="btn btn-primary btn-large">
                  <i className="fas fa-dice"></i>
                  Play Candy Stash Deluxe
                </a>
                <a href="https://negolous.com/hZF17rZN" className="btn btn-secondary btn-large">
                  <i className="fas fa-crown"></i>
                  Try Royal Crown 777
                </a>
                <a href="https://negolous.com/hZF17rZN" className="btn btn-accent btn-large">
                  <i className="fas fa-video"></i>
                  Join Bangla Live Tables
                </a>
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
};

export default GameCatalog;