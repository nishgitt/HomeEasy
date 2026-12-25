import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { sound } from '../utils/audio';

export default function NumberOneFanCard({ className = '', isInteractive = true }) {
  const [isHovered, setIsHovered] = useState(false);
  const [hearts, setHearts] = useState([]);

  const handleClick = (e) => {
    if (!isInteractive) return;
    sound.playClickSound();
    
    // Mini confetti burst
    confetti({
      particleCount: 25,
      spread: 50,
      origin: { y: 0.7 },
      colors: ['#FF6B00', '#FFAA00', '#D62246', '#FF85A1', '#FFD700']
    });

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newHeart = { id: Date.now() + Math.random(), x, y };
    setHearts((prev) => [...prev.slice(-4), newHeart]);

    setTimeout(() => {
      setHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 1000);
  };

  return (
    <div
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative select-none cursor-pointer transition-transform duration-300 ${
        isHovered ? 'scale-105 rotate-1' : ''
      } ${className}`}
      title="your #1 Fan! (Tap for love ✨)"
    >
      {/* Outer Card Frame with Shadow */}
      <div className="relative bg-white p-2 sm:p-2.5 rounded-2xl sm:rounded-3xl border-[2.5px] border-[#2C1A11] shadow-[3px_4px_0px_#2C1A11]">
        
        {/* Top Washi Tape */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 sm:w-20 h-5 bg-[#E6C25B] border-t border-b border-[#CBA334] rotate-1 shadow-xs z-30 opacity-95"></div>

        {/* Top-Left Pink Flower Sticker */}
        <div className="absolute -top-2.5 -left-2.5 sm:-top-3 sm:-left-3 z-30 drop-shadow-sm animate-bounce-subtle">
          <svg className="w-7 h-7 sm:w-8 sm:h-8" viewBox="0 0 100 100">
            <circle cx="50" cy="22" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="78" cy="50" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="78" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="22" cy="50" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#FBBF24" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>

        {/* Top-Right Golden Star Sparkle */}
        <div className="absolute -top-2.5 -right-2.5 sm:-top-3 sm:-right-3 z-30 drop-shadow-sm">
          <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24">
            <path
              d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"
              fill="#F59E0B"
              stroke="#2C1A11"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Inner Card Vector Canvas (Lime Green Background with Flork Character) */}
        <div className="relative rounded-xl sm:rounded-2xl overflow-hidden bg-[#DCEE8B] border border-amber-900/20 p-1 flex items-center justify-center">
          <svg
            viewBox="0 0 220 250"
            className="w-36 sm:w-44 h-auto drop-shadow-xs"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Soft decorative background dots */}
            <circle cx="25" cy="40" r="2" fill="#2C1A11" opacity="0.15" />
            <circle cx="195" cy="60" r="2.5" fill="#2C1A11" opacity="0.15" />
            <circle cx="30" cy="180" r="2" fill="#2C1A11" opacity="0.15" />
            <circle cx="190" cy="190" r="2" fill="#2C1A11" opacity="0.15" />

            {/* Left Arm holding Sign */}
            <path
              d="M 72 195 C 46 168 40 115 54 98"
              stroke="#2C1A11"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Right Arm holding Sign */}
            <path
              d="M 148 195 C 174 168 180 115 166 98"
              stroke="#2C1A11"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Character Body (Flork Bean Character) */}
            <path
              d="M 68 250 C 68 170 74 120 110 120 C 146 120 152 170 152 250 Z"
              fill="#FFFFFF"
              stroke="#2C1A11"
              strokeWidth="5"
              strokeLinejoin="round"
            />

            {/* Cheerful Squinty Eyes (^ ^) */}
            <path
              d="M 94 148 Q 100 141 104 148"
              stroke="#2C1A11"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M 116 148 Q 120 141 126 148"
              stroke="#2C1A11"
              strokeWidth="3.5"
              strokeLinecap="round"
              fill="none"
            />

            {/* Cute Rosy Blushing Cheeks */}
            <ellipse cx="88" cy="155" rx="6.5" ry="3.5" fill="#FB7185" opacity="0.75" />
            <ellipse cx="132" cy="155" rx="6.5" ry="3.5" fill="#FB7185" opacity="0.75" />

            {/* Happy Smile */}
            <path
              d="M 106 158 Q 110 165 114 158"
              stroke="#2C1A11"
              strokeWidth="3"
              strokeLinecap="round"
              fill="none"
            />

            {/* The Sign Board */}
            <g>
              {/* Sign background rectangle with black border */}
              <rect
                x="44"
                y="35"
                width="132"
                height="82"
                rx="8"
                fill="#FFFFFF"
                stroke="#2C1A11"
                strokeWidth="4.5"
              />

              {/* Hand-drawn look text: "your #1 Fan" */}
              <text
                x="110"
                y="68"
                textAnchor="middle"
                className="font-serif"
                style={{
                  fontFamily: "'Caveat', 'Comic Sans MS', 'Gochi Hand', cursive, sans-serif",
                  fontWeight: 900,
                  fontSize: '26px',
                  fill: '#2C1A11',
                  letterSpacing: '-0.5px'
                }}
              >
                your
              </text>
              <text
                x="110"
                y="102"
                textAnchor="middle"
                className="font-serif"
                style={{
                  fontFamily: "'Caveat', 'Comic Sans MS', 'Gochi Hand', cursive, sans-serif",
                  fontWeight: 900,
                  fontSize: '32px',
                  fill: '#2C1A11',
                  letterSpacing: '0px'
                }}
              >
                #1 Fan
              </text>

              {/* Thumbs holding bottom corners of sign */}
              <ellipse cx="56" cy="100" rx="4.5" ry="4.5" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="3" />
              <ellipse cx="164" cy="100" rx="4.5" ry="4.5" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="3" />
            </g>
          </svg>
        </div>

        {/* Click-to-spawn Floating Hearts */}
        {hearts.map((heart) => (
          <div
            key={heart.id}
            style={{ left: heart.x, top: heart.y }}
            className="absolute pointer-events-none animate-float text-rose-500 text-base font-bold -translate-x-1/2 -translate-y-1/2 z-40"
          >
            💖
          </div>
        ))}

      </div>
    </div>
  );
}
