import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Volume2, VolumeX, Sparkles, Heart } from 'lucide-react';
import { sound } from '../utils/audio';

export default function FrontpageHero({ data, isPlayingMusic, setIsPlayingMusic, onOpenSurprise }) {
  const [photoHearts, setPhotoHearts] = useState([]);

  // Trigger grand celebration when clicking Open My Surprise
  const handleOpenSurprise = () => {
    // Play celebratory chime & start background music
    sound.playCelebrationFanfare();
    if (!isPlayingMusic && setIsPlayingMusic) {
      setIsPlayingMusic(true);
    }

    // Confetti Cannon
    const count = 180;
    const defaults = { origin: { y: 0.6 } };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
        colors: ['#FF6B00', '#FFAA00', '#D62246', '#FFD700', '#FF85A1', '#FFF']
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });

    if (onOpenSurprise) {
      onOpenSurprise();
    } else {
      const ritualSection = document.getElementById('puja-thali') || document.getElementById('surprise-content');
      if (ritualSection) {
        ritualSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const toggleSound = () => {
    sound.playClickSound();
    if (setIsPlayingMusic) {
      setIsPlayingMusic(!isPlayingMusic);
    }
  };

  // Fun interactive tap on the photo to spawn floating mini hearts
  const handlePhotoTap = (e) => {
    sound.playClickSound();
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const newHeart = {
      id: Date.now() + Math.random(),
      x,
      y
    };

    setPhotoHearts((prev) => [...prev.slice(-8), newHeart]);

    setTimeout(() => {
      setPhotoHearts((prev) => prev.filter((h) => h.id !== newHeart.id));
    }, 1200);
  };

  return (
    <section className="relative min-h-[92vh] flex flex-col items-center justify-between pt-0 pb-12 px-4 bg-[#FBF6EE] overflow-hidden select-none border-b-2 border-amber-200/50">
      
      {/* 1. Festive Top Awning / Scalloped Bunting Garland */}
      <div className="w-full relative z-20 pointer-events-none">
        {/* Top striped border */}
        <div className="h-4 sm:h-5 w-full bg-[#E57B2F] border-b-2 border-[#C96016] flex items-center justify-around overflow-hidden shadow-xs">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="w-4 h-full bg-[#FCE5B8] -skew-x-12 opacity-80" />
          ))}
        </div>

        {/* Scalloped decorative valence */}
        <svg
          viewBox="0 0 1200 40"
          className="w-full h-7 sm:h-9 text-[#E57B2F] fill-current drop-shadow-sm -mt-0.5"
          preserveAspectRatio="none"
        >
          <path d="M0,0 L1200,0 C1150,30 1100,30 1050,0 C1000,30 950,30 900,0 C850,30 800,30 750,0 C700,30 650,30 600,0 C550,30 500,30 450,0 C400,30 350,30 300,0 C250,30 200,30 150,0 C100,30 50,30 0,0 Z" />
        </svg>
      </div>

      {/* Floating Background Doodles (Marigolds, Stars, Daisies) */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        
        {/* Top-Right Golden Star Sparkle */}
        <div className="absolute top-16 right-10 sm:right-24 text-amber-500 animate-pulse-glow">
          <svg className="w-6 h-6 sm:w-8 h-8 fill-current" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>

        {/* Top-Left Star Sparkle */}
        <div className="absolute top-28 left-8 sm:left-20 text-amber-400 opacity-80 animate-float-slow">
          <svg className="w-4 h-4 sm:w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>

        {/* Mid-Left Cute Pink Flower */}
        <div className="absolute top-72 left-6 sm:left-28 animate-float">
          <svg className="w-7 h-7 sm:w-9 h-9" viewBox="0 0 100 100">
            <circle cx="50" cy="20" r="16" fill="#F472B6" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="80" cy="50" r="16" fill="#F472B6" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="80" r="16" fill="#F472B6" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="20" cy="50" r="16" fill="#F472B6" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#FBBF24" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>

        {/* Mid-Right Golden Daisy */}
        <div className="absolute top-80 right-8 sm:right-32 animate-float-slow">
          <svg className="w-6 h-6 sm:w-8 h-8" viewBox="0 0 100 100">
            <circle cx="50" cy="20" r="16" fill="#FBBF24" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="80" cy="50" r="16" fill="#FBBF24" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="80" r="16" fill="#FBBF24" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="20" cy="50" r="16" fill="#FBBF24" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#EA580C" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>

        {/* Bottom-Left Cute White Daisy */}
        <div className="absolute bottom-16 left-6 sm:left-24">
          <svg className="w-8 h-8 sm:w-10 h-10" viewBox="0 0 100 100">
            <circle cx="50" cy="20" r="15" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="80" cy="50" r="15" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="80" r="15" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="20" cy="50" r="15" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#FBBF24" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>

        {/* Bottom-Left Pink Daisy */}
        <div className="absolute bottom-12 left-28 sm:left-48">
          <svg className="w-6 h-6 sm:w-8 h-8" viewBox="0 0 100 100">
            <circle cx="50" cy="20" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="80" cy="50" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="80" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="20" cy="50" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#FDE047" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>

        {/* Bottom-Right Golden Daisy */}
        <div className="absolute bottom-14 right-24 sm:right-48">
          <svg className="w-6 h-6 sm:w-8 h-8" viewBox="0 0 100 100">
            <circle cx="50" cy="20" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="80" cy="50" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="80" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="20" cy="50" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#92400E" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>

        {/* Bottom-Right White Outline Flower */}
        <div className="absolute bottom-10 right-8 sm:right-20">
          <svg className="w-7 h-7 sm:w-9 h-9" viewBox="0 0 100 100">
            <circle cx="50" cy="20" r="16" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="80" cy="50" r="16" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="80" r="16" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="20" cy="50" r="16" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center text-center mt-4 sm:mt-6">
        
        {/* Title Header: Happy Raksha Bandhan 🌸 */}
        <div className="mb-3">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#2B1713] leading-none">
            Happy Raksha
          </h1>
          <div className="flex items-center justify-center gap-2 mt-1 sm:mt-2">
            <span className="font-serif text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-[#2B1713] leading-none">
              Bandhan
            </span>
            
            {/* Cute Orange Marigold Flower Motif next to Bandhan */}
            <div className="w-9 h-9 sm:w-11 sm:h-11 inline-flex items-center justify-center animate-bounce-subtle">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xs">
                {/* Petals */}
                <g fill="#E56A24" stroke="#2C1A11" strokeWidth="3.5">
                  <circle cx="50" cy="18" r="14" />
                  <circle cx="73" cy="27" r="14" />
                  <circle cx="82" cy="50" r="14" />
                  <circle cx="73" cy="73" r="14" />
                  <circle cx="50" cy="82" r="14" />
                  <circle cx="27" cy="73" r="14" />
                  <circle cx="18" cy="50" r="14" />
                  <circle cx="27" cy="27" r="14" />
                </g>
                <circle cx="50" cy="50" r="18" fill="#F8B837" stroke="#2C1A11" strokeWidth="4" />
                <circle cx="50" cy="50" r="8" fill="#D44917" />
              </svg>
            </div>
          </div>
        </div>

        {/* Subtitle Pill Tag: Someone spent way too much time making this for you. 🤭 */}
        <div className="inline-flex items-center gap-2 bg-[#FBF6EE] px-4 sm:px-5 py-1.5 rounded-full border-2 border-[#2C1A11] shadow-[2px_3px_0px_#2C1A11] mb-6 sm:mb-8 transform -rotate-0.5">
          <span className="text-xs sm:text-sm font-semibold text-[#2C1A11] tracking-wide">
            Someone spent way too much time making this for you. 🤭
          </span>
        </div>

        {/* Center Polaroid / Picture Card with Washi Tape & Playful Doodles */}
        <div className="relative mb-6 sm:mb-8 group">
          
          {/* Top Yellow Washi Tape */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#F6CE55] border-t border-b border-[#E2B327] -rotate-1 shadow-xs z-30 opacity-95"></div>

          {/* Top-Left Pink Flower with Green Leaf */}
          <div className="absolute -top-4 -left-4 sm:-top-5 sm:-left-5 z-30 drop-shadow-md animate-bounce-subtle">
            <svg className="w-10 h-10 sm:w-12 sm:h-12" viewBox="0 0 100 100">
              {/* Leaf */}
              <ellipse cx="28" cy="30" rx="14" ry="7" fill="#65A30D" stroke="#2C1A11" strokeWidth="3" transform="rotate(-35 28 30)" />
              {/* Petals */}
              <circle cx="50" cy="24" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
              <circle cx="76" cy="50" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
              <circle cx="50" cy="76" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
              <circle cx="24" cy="50" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
              {/* Center */}
              <circle cx="50" cy="50" r="14" fill="#FBBF24" stroke="#2C1A11" strokeWidth="4" />
            </svg>
          </div>

          {/* Bottom-Right Golden Marigold Daisy */}
          <div className="absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-5 z-30 drop-shadow-md">
            <svg className="w-10 h-10 sm:w-12 sm:h-12" viewBox="0 0 100 100">
              {/* Leaf */}
              <ellipse cx="75" cy="75" rx="12" ry="6" fill="#65A30D" stroke="#2C1A11" strokeWidth="3" transform="rotate(40 75 75)" />
              {/* Petals */}
              <circle cx="50" cy="22" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
              <circle cx="78" cy="50" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
              <circle cx="50" cy="78" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
              <circle cx="22" cy="50" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
              {/* Center */}
              <circle cx="50" cy="50" r="14" fill="#EA580C" stroke="#2C1A11" strokeWidth="4" />
            </svg>
          </div>

          {/* The Main Card Frame */}
          <div
            onClick={handlePhotoTap}
            className="relative cursor-pointer w-[280px] sm:w-[320px] md:w-[340px] bg-[#FFFFFF] rounded-2xl sm:rounded-3xl p-3.5 sm:p-4 border-[2.5px] border-[#2C1A11] shadow-[4px_6px_0px_#2C1A11] transition-transform duration-300 hover:scale-[1.02] active:scale-[0.99] overflow-hidden"
          >
            {/* The Photo Container */}
            <div className="relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-stone-100 border border-stone-200">
              <img
                src="/assets/sister_friend_photo.jpg"
                alt="Nishanth & Sister Friend"
                className="w-full h-full object-cover object-center transform transition-transform duration-500 hover:scale-105"
              />

              {/* Hand-Drawn Playful Doodles Over The Image */}

              {/* 1. Golden Doodle Crown over sister's head */}
              <div className="absolute top-2 left-10 sm:left-14 pointer-events-none drop-shadow-md animate-bounce-subtle">
                <svg className="w-8 h-8 text-[#FFD700] fill-[#FFD700] stroke-[#2C1A11]" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M3 16L5 8L9.5 13L12 6L14.5 13L19 8L21 16H3Z" strokeWidth="1.5" strokeLinejoin="round" />
                  <circle cx="5" cy="8" r="1.5" fill="#E11D48" />
                  <circle cx="12" cy="6" r="1.5" fill="#E11D48" />
                  <circle cx="19" cy="8" r="1.5" fill="#E11D48" />
                </svg>
              </div>

              {/* 2. Thumbs-up Sparkle & 10/10 Vibe Sticker */}
              <div className="absolute bottom-3 right-3 pointer-events-none bg-amber-400/95 text-stone-950 font-black text-[10px] sm:text-xs px-2 py-0.5 rounded-full border border-stone-900 shadow-sm flex items-center gap-1 transform rotate-3">
                <span>👍</span>
                <span>10/10 Sibling Energy</span>
                <Sparkles className="w-2.5 h-2.5 text-rose-700 inline" />
              </div>

              {/* 3. Partners in Crime Tag Badge */}
              <div className="absolute top-3 right-3 pointer-events-none bg-white/95 text-stone-900 font-extrabold text-[10px] px-2.5 py-0.5 rounded-full border border-stone-900 shadow-xs flex items-center gap-1 -rotate-2">
                <Heart className="w-2.5 h-2.5 text-rose-500 fill-rose-500" />
                <span>Crime Partner</span>
              </div>

              {/* 4. Mini Floating Doodle Stars in Photo */}
              <div className="absolute bottom-4 left-4 text-white drop-shadow-md pointer-events-none animate-pulse">
                <svg className="w-4 h-4 fill-amber-300" viewBox="0 0 24 24">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                </svg>
              </div>

              {/* Click-to-spawn hearts */}
              {photoHearts.map((heart) => (
                <div
                  key={heart.id}
                  style={{ left: heart.x, top: heart.y }}
                  className="absolute pointer-events-none animate-float text-rose-500 text-xl font-bold -translate-x-1/2 -translate-y-1/2 z-40"
                >
                  💖
                </div>
              ))}

              {/* Subtle tap prompt on hover */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-2 pointer-events-none">
                <span className="text-[10px] font-bold bg-white/90 text-stone-800 px-2 py-0.5 rounded-full shadow-xs">
                  Tap for love 💕
                </span>
              </div>

            </div>

            {/* Bottom mini caption under photo */}
            <div className="mt-2.5 text-center">
              <p className="font-handwriting text-xl sm:text-2xl font-bold text-[#2C1A11] tracking-wide">
                Nishanth & Aishani ✨
              </p>
            </div>
          </div>
        </div>

        {/* Prompt Question: Wanna see what I made? */}
        <div className="mb-3">
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#2C1A11] tracking-tight">
            Wanna see what I made?
          </h2>
        </div>

        {/* Action Button: Open My Surprise 🎁 */}
        <div className="flex flex-col items-center gap-2">
          <button
            onClick={handleOpenSurprise}
            className="group relative inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-[#E05C2B] hover:bg-[#D04E1D] text-white font-bold text-base sm:text-lg tracking-wide border-2 border-[#2C1A11] shadow-[3px_5px_0px_#2C1A11] hover:shadow-[1px_2px_0px_#2C1A11] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[3px] active:translate-y-[4px] active:shadow-none transition-all duration-150 cursor-pointer animate-bounce-subtle"
          >
            <span>Open My Surprise</span>
            <span className="text-xl transform group-hover:scale-125 group-hover:rotate-12 transition-transform">
              🎁
            </span>
          </button>
        </div>

      </div>

      {/* Subtle Scroll Hint arrow pointing downwards */}
      <div
        onClick={handleOpenSurprise}
        className="mt-6 z-10 cursor-pointer text-stone-500 hover:text-amber-800 transition-colors flex flex-col items-center gap-0.5 animate-bounce"
      >
        <span className="text-[11px] font-bold uppercase tracking-widest text-amber-900/70">
          Scroll for Surprise
        </span>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </div>

    </section>
  );
}
