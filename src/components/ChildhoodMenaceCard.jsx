import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Sparkles, Heart, ChevronLeft, ChevronRight, Laugh, X, ZoomIn } from 'lucide-react';
import { sound } from '../utils/audio';

export default function ChildhoodMenaceCard({ onContinue }) {
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const photos = [
    {
      src: "/assets/childhood_photo.jpg",
      badge: "Tiny Menace Era 🧸",
      title: "Look at this tiny menace. Look how far we have come.",
      subtitle: "Rakhi Surprise #1 Unlocked: The original walker champion with Dhoni the monkey! 🐒✨"
    },
    {
      src: "/assets/childhood_medal_photo.jpg",
      badge: "Sports Day Champ 🥇",
      title: "Aiming for the stars since day one.",
      subtitle: "Blue bucket hat, gold medal swag, and already running the show! 🧢🌟"
    },
    {
      src: "/assets/devil_horns.jpg",
      badge: "Literal Little Devil 😈",
      title: "Born with actual devil horns. No explanation needed.",
      subtitle: "Proof that you've been causing trouble since day one! 🔥"
    },
    {
      src: "/assets/goofy_face.jpg",
      badge: "Signature Mood 😂",
      title: "100% Unfiltered Sibling Drama.",
      subtitle: "Convinced that this is her resting face 😂"
    },
    {
      src: "/assets/forehead_real_estate.jpg",
      badge: "Prime Real Estate 🏗️",
      title: "Open plots available for registration.",
      subtitle: "Stadium, car parking, 150 sq ft and a public park — best commercial property! 😂🏢"
    }
  ];

  const handlePrevPhoto = (e) => {
    if (e) e.stopPropagation();
    sound.playClickSound();
    setActivePhotoIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = (e) => {
    if (e) e.stopPropagation();
    sound.playClickSound();
    setActivePhotoIndex((prev) => (prev + 1) % photos.length);
    confetti({
      particleCount: 35,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FF6B00', '#FFAA00', '#D62246', '#FF85A1']
    });
  };

  const handleCardClick = () => {
    sound.playClickSound();
    setIsZoomed(true);
  };

  const handleContinue = () => {
    sound.playClickSound();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#FF6B00', '#FFAA00', '#FFD700', '#F43F5E']
    });
    if (onContinue) {
      onContinue();
    } else {
      const nextSec = document.getElementById('letter') || document.getElementById('memories');
      if (nextSec) {
        nextSec.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const currentPhoto = photos[activePhotoIndex];

  return (
    <section id="childhood-menace" className="relative min-h-[90vh] flex flex-col items-center justify-center py-16 px-4 bg-[#FBF6EE] overflow-hidden select-none border-b-2 border-amber-200/40">
      
      {/* Floating Background Doodles */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Top-Right Golden Star */}
        <div className="absolute top-16 right-12 sm:right-28 text-amber-500 animate-pulse">
          <svg className="w-6 h-6 sm:w-7 h-7 fill-current" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>

        {/* Mid-Left Star */}
        <div className="absolute top-48 left-10 sm:left-24 text-amber-400 opacity-80">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>

        {/* Bottom Left Star */}
        <div className="absolute bottom-20 left-12 sm:left-32 text-amber-500">
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>

        {/* Bottom Right Golden Sparkle */}
        <div className="absolute bottom-24 right-14 sm:right-36 text-amber-400">
          <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
            <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
          </svg>
        </div>
      </div>

      {/* Main Center Content Container */}
      <div className="relative z-10 w-full max-w-md mx-auto flex flex-col items-center text-center">
        
        {/* Main Card Container with Left/Right Nav Buttons */}
        <div className="relative mb-6 sm:mb-8 flex items-center justify-center">
          
          {/* Left Arrow Button */}
          <button
            onClick={handlePrevPhoto}
            title="Previous Memory (←)"
            className="absolute -left-4 sm:-left-7 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-amber-50 text-[#2C1A11] border-2 border-[#2C1A11] shadow-[2px_3px_0px_#2C1A11] hover:shadow-[1px_1px_0px_#2C1A11] hover:translate-x-[1px] hover:translate-y-[1px] flex items-center justify-center cursor-pointer z-30 transition-all active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Right Arrow Button */}
          <button
            onClick={handleNextPhoto}
            title="Next Memory (→)"
            className="absolute -right-4 sm:-right-7 top-1/2 -translate-y-1/2 w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white hover:bg-amber-50 text-[#2C1A11] border-2 border-[#2C1A11] shadow-[2px_3px_0px_#2C1A11] hover:shadow-[1px_1px_0px_#2C1A11] hover:translate-x-[1px] hover:translate-y-[1px] flex items-center justify-center cursor-pointer z-30 transition-all active:scale-95"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>

          {/* Top Yellow Washi Tape */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#E9C358] border-t border-b border-[#D4A936] -rotate-1 shadow-xs z-30 opacity-95 pointer-events-none"></div>

          {/* Top-Left Pink Daisy Flower */}
          <div className="absolute -top-4 -left-4 sm:-top-5 sm:-left-5 z-30 drop-shadow-md animate-bounce-subtle pointer-events-none">
            <svg className="w-10 h-10 sm:w-11 sm:h-11" viewBox="0 0 100 100">
              <circle cx="50" cy="24" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
              <circle cx="76" cy="50" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
              <circle cx="50" cy="76" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
              <circle cx="24" cy="50" r="16" fill="#E11D48" stroke="#2C1A11" strokeWidth="4" />
              <circle cx="50" cy="50" r="14" fill="#FBBF24" stroke="#2C1A11" strokeWidth="4" />
            </svg>
          </div>

          {/* Top-Right Golden Star / Flower */}
          <div className="absolute -top-4 -right-4 sm:-top-5 sm:-right-5 z-30 drop-shadow-md pointer-events-none">
            <svg className="w-8 h-8 sm:w-9 sm:h-9" viewBox="0 0 24 24">
              <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" fill="#F59E0B" stroke="#2C1A11" strokeWidth="1.5" />
            </svg>
          </div>

          {/* The Polaroid Card (Tap to Zoom) */}
          <div
            onClick={handleCardClick}
            title="Tap to zoom in 🔍"
            className="group relative cursor-pointer w-[300px] sm:w-[340px] md:w-[360px] bg-[#FFFFFF] rounded-2xl sm:rounded-3xl p-4 sm:p-5 border-[2.5px] border-[#2C1A11] shadow-[4px_6px_0px_#2C1A11] transition-all duration-300 hover:scale-[1.02] hover:shadow-[5px_8px_0px_#2C1A11] active:scale-[0.99] overflow-hidden"
          >
            {/* The Image Box */}
            <div className="relative aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden bg-[#E8F0C3] border-2 border-[#2C1A11] p-1">
              
              <img
                src={currentPhoto.src}
                alt="Childhood memory"
                className="w-full h-full object-cover object-center rounded-lg sm:rounded-xl transform transition-transform duration-500 group-hover:scale-105"
              />

              {/* Cute Floating Sticker Badge */}
              <div className="absolute top-2 left-2 pointer-events-none bg-white/95 text-[#2C1A11] font-black text-[10px] sm:text-xs px-2.5 py-1 rounded-full border-2 border-[#2C1A11] shadow-xs flex items-center gap-1 -rotate-3">
                <span>{currentPhoto.badge}</span>
              </div>

              {/* Hover Zoom Hint */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                <span className="text-[11px] font-bold bg-white/95 text-stone-900 px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                  <ZoomIn className="w-3.5 h-3.5 text-amber-600" />
                  <span>Tap to zoom photo 🔍</span>
                </span>
              </div>

            </div>

            {/* Photo indicators dots (Clickable) */}
            <div className="flex items-center justify-center gap-1.5 mt-2.5">
              {photos.map((_, i) => (
                <button
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    sound.playClickSound();
                    setActivePhotoIndex(i);
                  }}
                  title={`View photo ${i + 1} of ${photos.length}`}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    i === activePhotoIndex ? 'bg-[#E05C2B] w-5' : 'bg-stone-300 hover:bg-stone-400 w-2'
                  }`}
                />
              ))}
            </div>

          </div>

        </div>

        {/* Text Below Card */}
        <div className="mb-4">
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl font-black text-[#2B1713] tracking-tight leading-tight">
            {currentPhoto.title}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-medium mt-2">
            {currentPhoto.subtitle}
          </p>
        </div>

        {/* Continue Button */}
        <div className="flex flex-col items-center gap-2">
          <button
            onClick={handleContinue}
            className="group inline-flex items-center justify-center gap-2 px-8 sm:px-10 py-3 sm:py-3.5 rounded-full bg-[#E05C2B] hover:bg-[#D04E1D] text-white font-bold text-base sm:text-lg tracking-wide border-2 border-[#2C1A11] shadow-[3px_4px_0px_#2C1A11] hover:shadow-[1px_2px_0px_#2C1A11] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[3px] active:translate-y-[4px] active:shadow-none transition-all duration-150 cursor-pointer animate-bounce-subtle"
          >
            <span>Continue</span>
            <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

      </div>

      {/* Enlarged Photo Zoom Lightbox Modal */}
      {isZoomed && (
        <div
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in select-none"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-4 sm:p-6 max-w-lg w-full border-[3.5px] border-[#2C1A11] shadow-[8px_10px_0px_#2C1A11] relative animate-scale-up"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#E05C2B] border-2 border-[#2C1A11] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform cursor-pointer z-30"
              title="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* In-Modal Left Arrow Button */}
            <button
              onClick={handlePrevPhoto}
              title="Previous Photo (←)"
              className="absolute -left-3 sm:-left-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-amber-50 text-[#2C1A11] border-2 border-[#2C1A11] shadow-md flex items-center justify-center cursor-pointer z-30 transition-transform active:scale-95"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* In-Modal Right Arrow Button */}
            <button
              onClick={handleNextPhoto}
              title="Next Photo (→)"
              className="absolute -right-3 sm:-right-5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white hover:bg-amber-50 text-[#2C1A11] border-2 border-[#2C1A11] shadow-md flex items-center justify-center cursor-pointer z-30 transition-transform active:scale-95"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Top Washi Tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#E9C358] border-t border-b border-[#D4A936] -rotate-1 shadow-xs z-20 opacity-95"></div>

            {/* Zoomed Image Container */}
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-stone-900 mb-4 border-2 border-[#2C1A11] shadow-inner relative">
              <img
                src={currentPhoto.src}
                alt={currentPhoto.title}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute top-2 left-2 bg-white/95 text-[#2C1A11] font-black text-xs px-2.5 py-1 rounded-full border-2 border-[#2C1A11] shadow-xs">
                {currentPhoto.badge}
              </div>
            </div>

            {/* Polaroid Bottom Caption & Progress */}
            <div className="text-center pt-1">
              <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#2C1A11]">
                {currentPhoto.title}
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 font-medium mt-1">
                {currentPhoto.subtitle}
              </p>
              <div className="flex items-center justify-center gap-1.5 mt-3">
                {photos.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      sound.playClickSound();
                      setActivePhotoIndex(i);
                    }}
                    className={`h-2 rounded-full transition-all cursor-pointer ${
                      i === activePhotoIndex ? 'bg-[#E05C2B] w-5' : 'bg-stone-300 w-2'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
