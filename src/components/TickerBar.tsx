import React from 'react';
import '../styles/ticker.css';

const TickerBar: React.FC = () => {
  const tickerItems = [
    "💰 Ahmed just won ৳35,000 on Dragon Queen Megaways!",
    "🎰 Fatima hit jackpot of ৳89,000 on Royal Crown 777!",
    "🔥 Hassan won ৳156,000 on Candy Stash Deluxe!",
    "⚡ Rashida cashed out ৳47,000 on Aviator!",
    "🎊 Mahmud struck ৳73,000 on Mahjong Menang!",
    "💎 Nusrat won ৳121,000 on Pharaoh's Sun!",
    "🚀 Karim hit ৳95,000 on Wild Shooter!",
    "💸 USD/BDT: 112.48",
    "💶 EUR/BDT: 118.08",
    "💷 GBP/BDT: 140.88",
    "₿ BTC/BDT: 8,45,000"
  ];

  return (
    <div className="ticker-bar">
      <div className="ticker-content">
        {tickerItems.map((item, index) => (
          <span key={index} className="ticker-item">
            {item}
          </span>
        ))}
        {tickerItems.map((item, index) => (
          <span key={`repeat-${index}`} className="ticker-item">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
};

export default TickerBar;