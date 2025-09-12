import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import TickerBar from './components/TickerBar';
import FloatingButtons from './components/FloatingButtons';
import Homepage from './pages/Homepage';
import GameCatalog from './pages/GameCatalog';
import Blog from './pages/Blog';
import Forum from './pages/Forum';
import PaymentMethods from './pages/PaymentMethods';
import BonusesPromotions from './pages/BonusesPromotions';
import './styles/general.css';
import './styles/pages.css';

function App() {
  return (
    <div className="App">
      <Router>
        <TickerBar />
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/games" element={<GameCatalog />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/payments" element={<PaymentMethods />} />
            <Route path="/bonuses" element={<BonusesPromotions />} />
          </Routes>
        </main>
        <Footer />
        <FloatingButtons />
      </Router>
    </div>
  );
}

export default App;