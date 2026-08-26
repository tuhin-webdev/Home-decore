import React, { useState, useEffect } from 'react';
import { useFurniture } from '../context/FurnitureContext';
import { ArrowRight, Flame } from 'lucide-react';

export const FlashSaleBanner = () => {
  const { showToast } = useFurniture();
  
  // Countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 4,
    hours: 14,
    minutes: 48,
    seconds: 18
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleClaim = () => {
    document.getElementById('collections')?.scrollIntoView({ behavior: 'smooth' });
    showToast('Promo code LUXURY10 applied! 25% Flash Discount active at checkout.', 'success');
  };

  return (
    <section className="flash-sale-section">
      <div className="flash-sale-container">
        
        {/* Left: Text & Countdown */}
        <div className="flash-sale-content">
          <div className="flash-badge">
            <Flame size={16} />
            <span>Limited Time Offer!</span>
          </div>
          <h2 className="flash-title">
            Flash <span className="highlight-green">Sale!</span>
          </h2>
          <p className="flash-subtitle">
            Get 25% off on our entire handcrafted living room & dining furniture collection!
          </p>

          {/* Countdown Clock */}
          <div className="flash-countdown-row">
            <div className="time-block">
              <span className="time-val">{String(timeLeft.days).padStart(2, '0')}</span>
              <span className="time-unit">Days</span>
            </div>
            <span className="time-colon">:</span>
            <div className="time-block">
              <span className="time-val">{String(timeLeft.hours).padStart(2, '0')}</span>
              <span className="time-unit">Hours</span>
            </div>
            <span className="time-colon">:</span>
            <div className="time-block">
              <span className="time-val">{String(timeLeft.minutes).padStart(2, '0')}</span>
              <span className="time-unit">Minutes</span>
            </div>
            <span className="time-colon">:</span>
            <div className="time-block">
              <span className="time-val">{String(timeLeft.seconds).padStart(2, '0')}</span>
              <span className="time-unit">Seconds</span>
            </div>
          </div>

          <button 
            type="button" 
            className="btn btn-flash-claim"
            onClick={handleClaim}
          >
            <span>Claim 25% Discount</span>
            <ArrowRight size={18} />
          </button>
        </div>

        {/* Right: Room Visual */}
        <div className="flash-sale-visual">
          <div className="flash-img-frame">
            <img 
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&auto=format&fit=crop&q=85" 
              alt="Flash Sale Luxury Living Room" 
              className="flash-room-img"
            />
          </div>
        </div>

      </div>
    </section>
  );
};
