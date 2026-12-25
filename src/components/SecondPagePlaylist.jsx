import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Play, Pause, Music, Volume2, Sparkles, Heart, ExternalLink, Disc, X, Radio } from 'lucide-react';
import { sound } from '../utils/audio';

import NumberOneFanCard from './NumberOneFanCard';

export default function SecondPagePlaylist({ isPlaying, setIsPlaying, onTogglePlay }) {
  const [isPlaylistOpen, setIsPlaylistOpen] = useState(false);
  const [isBrotherPhotoZoomed, setIsBrotherPhotoZoomed] = useState(false);
  const [isSisterPhotoZoomed, setIsSisterPhotoZoomed] = useState(false);
  const [isMemePhotoZoomed, setIsMemePhotoZoomed] = useState(false);

  const handlePlayMusic = () => {
    sound.playClickSound();
    setIsPlaylistOpen(true);
    setIsPlaying(true);

    confetti({
      particleCount: 70,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF6B00', '#FFAA00', '#D62246', '#FF85A1', '#FFD700']
    });
  };

  const handleOpenModal = () => {
    sound.playClickSound();
    setIsPlaylistOpen(true);
    setIsPlaying(true);
  };

  const togglePlayback = () => {
    sound.playClickSound();
    setIsPlaylistOpen(true);
    setIsPlaying(true);
  };

  return (
    <section id="playlist-world" className="relative min-h-[85vh] flex flex-col items-center justify-between py-16 px-4 bg-[#FBF6EE] overflow-hidden select-none border-b-2 border-amber-200/40">
      
      {/* Top Right Music Quick Buttons */}
      <div className="absolute top-6 right-6 sm:right-12 z-20 flex items-center gap-2">
        <button
          onClick={togglePlayback}
          title="Play Nuvve Samastham"
          className="w-10 h-10 rounded-full bg-[#E05C2B] text-white border-2 border-[#2C1A11] shadow-[2px_3px_0px_#2C1A11] hover:shadow-[1px_1px_0px_#2C1A11] hover:translate-x-[1px] hover:translate-y-[1px] flex items-center justify-center transition-all cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current ml-0.5" />
        </button>
        <button
          onClick={handleOpenModal}
          title="Open Video & Lyrics Player"
          className="w-10 h-10 rounded-full bg-[#FFFFFF] border-2 border-[#2C1A11] shadow-[2px_3px_0px_#2C1A11] hover:shadow-[1px_1px_0px_#2C1A11] hover:translate-x-[1px] hover:translate-y-[1px] flex items-center justify-center text-[#2C1A11] hover:bg-amber-50 transition-all cursor-pointer"
        >
          <Music className="w-4 h-4" />
        </button>
      </div>

      {/* Floating Cute Cartoon Doodle Cards around the periphery (Matching Reference) */}

      {/* 1. Left Polaroid Card: Photo with "my brother 🤜🤛" (Tap to Zoom) */}
      <div
        onClick={() => {
          sound.playClickSound();
          setIsBrotherPhotoZoomed(true);
        }}
        title="Tap to zoom photo 🔍"
        className="absolute bottom-14 left-4 sm:left-8 md:left-16 z-10 animate-float transform -rotate-6 hidden sm:block group cursor-pointer"
      >
        <div className="w-28 sm:w-32 bg-white p-2 pb-3.5 rounded-2xl border-2 border-[#2C1A11] shadow-[3px_4px_0px_#2C1A11] group-hover:shadow-[4px_6px_0px_#2C1A11] group-hover:scale-105 transition-all duration-300">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-stone-100 border border-stone-200">
            <img
              src="/assets/brother_photo.png"
              alt="My Brother"
              className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-500"
            />
            {/* Subtle Zoom Hint overlay on hover */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              <span className="text-[10px] font-bold bg-white/90 text-stone-900 px-2 py-0.5 rounded-full shadow-xs">
                🔍 Zoom
              </span>
            </div>
          </div>
          <p className="text-[11px] font-bold text-center text-[#2C1A11] mt-1.5 font-handwriting">
            my brother 🤜🤛
          </p>
        </div>
      </div>

      {/* 2. Doodle Card: "your #1 Fan" */}
      <div className="absolute top-10 sm:top-14 left-4 sm:left-10 md:left-16 lg:left-24 z-20 animate-float-slow transform -rotate-3">
        <NumberOneFanCard className="w-28 sm:w-32 md:w-36" />
      </div>

      {/* 3. Center-Right Polaroid Card: Cat Slap Meme with "us???? 🥺✨" (Tap to Zoom) */}
      <div
        onClick={() => {
          sound.playClickSound();
          setIsMemePhotoZoomed(true);
        }}
        title="Tap to zoom meme 🔍"
        className="absolute top-20 right-4 sm:right-10 md:right-20 z-10 animate-float transform rotate-6 hidden sm:block group cursor-pointer"
      >
        <div className="w-28 sm:w-32 bg-white p-2 pb-3.5 rounded-2xl border-2 border-[#2C1A11] shadow-[3px_4px_0px_#2C1A11] group-hover:shadow-[4px_6px_0px_#2C1A11] group-hover:scale-105 transition-all duration-300">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-stone-100 border border-stone-200">
            <img
              src="/assets/cat_slap_meme.png"
              alt="us???? meme"
              className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
            />
            {/* Subtle Zoom Hint overlay on hover */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              <span className="text-[10px] font-bold bg-white/90 text-stone-900 px-2 py-0.5 rounded-full shadow-xs">
                🔍 Zoom
              </span>
            </div>
          </div>
          <p className="text-[11px] font-bold text-center text-[#2C1A11] mt-1.5 font-handwriting">
            us???? 🥺✨
          </p>
        </div>
      </div>

      {/* 4. Bottom-Right Polaroid Card: Sister Photo with "Boss Sister 👑" (Tap to Zoom) */}
      <div
        onClick={() => {
          sound.playClickSound();
          setIsSisterPhotoZoomed(true);
        }}
        title="Tap to zoom photo 🔍"
        className="absolute bottom-14 right-4 sm:right-8 md:right-16 z-10 animate-float-slow transform rotate-3 hidden sm:block group cursor-pointer"
      >
        <div className="w-28 sm:w-32 bg-white p-2 pb-3.5 rounded-2xl border-2 border-[#2C1A11] shadow-[3px_4px_0px_#2C1A11] group-hover:shadow-[4px_6px_0px_#2C1A11] group-hover:scale-105 transition-all duration-300">
          <div className="relative aspect-square rounded-xl overflow-hidden bg-rose-50 border border-stone-200">
            <img
              src="/assets/sister_photo.png"
              alt="Boss Sister"
              className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
            />
            {/* Subtle Zoom Hint overlay on hover */}
            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              <span className="text-[10px] font-bold bg-white/90 text-stone-900 px-2 py-0.5 rounded-full shadow-xs">
                🔍 Zoom
              </span>
            </div>
          </div>
          <p className="text-[11px] font-bold text-center text-[#2C1A11] mt-1.5 font-handwriting">
            Boss Sister 👑
          </p>
        </div>
      </div>

      {/* Scattered Floating Flowers across the background */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Pink Flower Left */}
        <div className="absolute bottom-10 left-6 sm:left-16">
          <svg className="w-7 h-7 sm:w-8 h-8" viewBox="0 0 100 100">
            <circle cx="50" cy="20" r="16" fill="#F43F5E" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="80" cy="50" r="16" fill="#F43F5E" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="80" r="16" fill="#F43F5E" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="20" cy="50" r="16" fill="#F43F5E" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#FBBF24" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>

        {/* Yellow Flower Left */}
        <div className="absolute bottom-8 left-24 sm:left-40">
          <svg className="w-6 h-6 sm:w-7 h-7" viewBox="0 0 100 100">
            <circle cx="50" cy="20" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="80" cy="50" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="80" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="20" cy="50" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#78350F" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>

        {/* White Outline Daisy Center-Bottom */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2">
          <svg className="w-7 h-7 sm:w-8 h-8" viewBox="0 0 100 100">
            <circle cx="50" cy="20" r="15" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="80" cy="50" r="15" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="80" r="15" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="20" cy="50" r="15" fill="#FFFFFF" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>

        {/* Pink Daisy Right */}
        <div className="absolute bottom-8 right-24 sm:right-40">
          <svg className="w-6 h-6 sm:w-7 h-7" viewBox="0 0 100 100">
            <circle cx="50" cy="20" r="16" fill="#EC4899" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="80" cy="50" r="16" fill="#EC4899" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="80" r="16" fill="#EC4899" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="20" cy="50" r="16" fill="#EC4899" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#FEF08A" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>

        {/* Golden Daisy Far Right */}
        <div className="absolute bottom-10 right-6 sm:right-16">
          <svg className="w-7 h-7 sm:w-8 h-8" viewBox="0 0 100 100">
            <circle cx="50" cy="20" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="80" cy="50" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="80" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="20" cy="50" r="16" fill="#F59E0B" stroke="#2C1A11" strokeWidth="4" />
            <circle cx="50" cy="50" r="14" fill="#D97706" stroke="#2C1A11" strokeWidth="4" />
          </svg>
        </div>
      </div>

      {/* Center Main Content Area */}
      <div className="relative z-10 w-full max-w-2xl mx-auto my-auto flex flex-col items-center text-center">
        
        {/* Title: Ee paata ni vini motivate avvu 🌸 */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 mb-2">
          <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-black text-[#2B1713] tracking-tight">
            Ee paata ni vini motivate avvu
          </h2>
          
          {/* Orange Marigold Doodle Flower */}
          <div className="w-9 h-9 sm:w-11 sm:h-11 inline-flex items-center justify-center animate-bounce-subtle">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-xs">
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

        {/* Orange Squiggly Wave Doodle Under Title */}
        <div className="w-24 sm:w-32 my-2 text-[#E56A24]">
          <svg viewBox="0 0 120 16" fill="none" className="w-full h-auto">
            <path
              d="M2 8 Q 15 0, 30 8 T 60 8 T 90 8 T 118 8"
              stroke="currentColor"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Subtitle Description */}
        <p className="text-xs sm:text-sm md:text-base text-stone-600 max-w-lg mx-auto font-medium mt-1 mb-8 leading-relaxed">
          I made you a little world. Take your time in it. There is more than you think.
        </p>

        {/* Action Button: Play "Nuvve Samastham" for ya 🎵 */}
        <div className="relative group flex flex-col items-center gap-3">
          <button
            onClick={togglePlayback}
            className="inline-flex items-center justify-center gap-2.5 px-7 sm:px-9 py-3.5 rounded-full font-bold text-sm sm:text-base border-2 border-[#2C1A11] shadow-[3px_4px_0px_#2C1A11] hover:shadow-[1px_2px_0px_#2C1A11] hover:translate-x-[2px] hover:translate-y-[2px] active:translate-x-[3px] active:translate-y-[4px] active:shadow-none transition-all duration-150 cursor-pointer animate-bounce-subtle bg-[#E05C2B] text-white"
          >
            <Play className="w-4 h-4 fill-current ml-0.5" />
            <span>Play "Nuvve Samastham" for ya 🎵</span>
          </button>

          {/* Secondary helper button to open lyrics & video modal */}
          <button
            onClick={handleOpenModal}
            className="text-xs font-bold text-amber-900/80 hover:text-rose-700 underline underline-offset-4 decoration-amber-400 cursor-pointer flex items-center gap-1 transition-colors"
          >
            <span>View Lyrics & Official Video</span>
            <ExternalLink className="w-3 h-3" />
          </button>
        </div>

        {/* Music preview card pill */}
        <div
          onClick={togglePlayback}
          className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/90 border border-amber-300 text-amber-950 text-xs font-semibold shadow-xs cursor-pointer hover:bg-amber-200 transition-colors"
        >
          <Disc className="w-3.5 h-3.5 text-rose-600 animate-spin-slow" />
          <span>
            Featured Song: <strong className="text-rose-700">"Nuvve Samastham"</strong> (Maharshi)
          </span>
          <Sparkles className="w-3 h-3 text-amber-600" />
        </div>

      </div>

      {/* Interactive Music Player Modal / Drawer for "Nuvve Samastham from Maharshi" */}
      {isPlaylistOpen && (
        <div
          onClick={() => setIsPlaylistOpen(false)}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#FFFDF9] rounded-3xl p-5 sm:p-7 max-w-xl w-full border-[3px] border-[#2C1A11] shadow-[6px_8px_0px_#2C1A11] relative overflow-hidden"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsPlaylistOpen(false)}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-stone-100 border-2 border-stone-800 text-stone-800 flex items-center justify-center hover:bg-rose-100 hover:text-rose-700 transition-colors z-20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-3 mb-5">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-500 to-amber-500 p-0.5 shadow-md flex items-center justify-center">
                <div className="w-full h-full bg-stone-900 rounded-2xl flex items-center justify-center text-white">
                  <Music className="w-6 h-6 text-amber-300 animate-pulse" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-serif text-xl sm:text-2xl font-black text-stone-900">
                    Nuvve Samastham 🎧
                  </h3>
                  <span className="text-[10px] bg-rose-100 text-rose-800 font-bold px-2 py-0.5 rounded-full border border-rose-300">
                    Maharshi
                  </span>
                </div>
                <p className="text-xs text-stone-600 font-medium">
                  Composed by <strong>Devi Sri Prasad (DSP)</strong> • Sung by <strong>Yazin Nizar</strong>
                </p>
              </div>
            </div>

            {/* Official YouTube Embed with Audio Player Controls */}
            <div className="relative rounded-2xl overflow-hidden bg-black aspect-video mb-4 border-2 border-stone-800 shadow-md">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/qa_QF141NwM?autoplay=1&enablejsapi=1"
                title="Nuvve Samastham - Maharshi"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            {/* Special Sibling Message & Lyrics Snippet */}
            <div className="bg-amber-50/90 rounded-2xl p-4 border border-amber-200/80 mb-4 text-center">
              <p className="font-handwriting text-xl sm:text-2xl text-amber-950 font-bold leading-tight">
                "Nuvve Samastham... Nuvve Siddhantham... Nuvvele Neeku Margam!" ✨
              </p>
              <p className="text-xs text-amber-800 font-medium mt-1">
                A powerful anthem dedicated to my sister & best friend — always conquer your dreams, I’ll always be rooting for you! 🌟
              </p>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-end gap-3 pt-2 border-t border-stone-200">
              <a
                href="https://www.youtube.com/watch?v=R9H7lV3Z_Xk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-900 hover:bg-rose-700 text-white text-xs font-bold transition-colors shadow-xs"
              >
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                onClick={() => setIsPlaylistOpen(false)}
                className="px-4 py-1.5 rounded-full bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-bold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Enlarged Photo Zoom Lightbox Modal */}
      {isBrotherPhotoZoomed && (
        <div
          onClick={() => setIsBrotherPhotoZoomed(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-4 sm:p-6 max-w-md w-full border-[3.5px] border-[#2C1A11] shadow-[8px_10px_0px_#2C1A11] relative animate-scale-up"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsBrotherPhotoZoomed(false)}
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#E05C2B] border-2 border-[#2C1A11] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform cursor-pointer z-30"
              title="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Top Washi Tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#E6C25B] border-t border-b border-[#CBA334] rotate-1 shadow-xs z-20 opacity-95"></div>

            {/* Zoomed Image Container */}
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-stone-900 mb-4 border-2 border-[#2C1A11] shadow-inner">
              <img
                src="/assets/brother_photo.png"
                alt="My Brother - Zoomed View"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Polaroid Bottom Caption */}
            <div className="text-center pt-1">
              <p className="font-handwriting text-2xl sm:text-3xl font-bold text-[#2C1A11]">
                my brother 🤜🤛
              </p>
              <p className="text-xs font-semibold text-amber-900/70 mt-1">
                Raksha Bandhan 2026 ✨
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Enlarged Photo Zoom Lightbox Modal - Sister */}
      {isSisterPhotoZoomed && (
        <div
          onClick={() => setIsSisterPhotoZoomed(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-4 sm:p-6 max-w-md w-full border-[3.5px] border-[#2C1A11] shadow-[8px_10px_0px_#2C1A11] relative animate-scale-up"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsSisterPhotoZoomed(false)}
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#E05C2B] border-2 border-[#2C1A11] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform cursor-pointer z-30"
              title="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Top Washi Tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#F472B6] border-t border-b border-[#E11D48] -rotate-1 shadow-xs z-20 opacity-95"></div>

            {/* Zoomed Image Container */}
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-stone-900 mb-4 border-2 border-[#2C1A11] shadow-inner">
              <img
                src="/assets/sister_photo.png"
                alt="Boss Sister - Zoomed View"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Polaroid Bottom Caption */}
            <div className="text-center pt-1">
              <p className="font-handwriting text-2xl sm:text-3xl font-bold text-[#2C1A11]">
                Boss Sister 👑
              </p>
              <p className="text-xs font-semibold text-rose-800/80 mt-1">
                Raksha Bandhan 2026 💖
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Enlarged Photo Zoom Lightbox Modal - Meme */}
      {isMemePhotoZoomed && (
        <div
          onClick={() => setIsMemePhotoZoomed(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-4 sm:p-6 max-w-md w-full border-[3.5px] border-[#2C1A11] shadow-[8px_10px_0px_#2C1A11] relative animate-scale-up"
          >
            {/* Close Button */}
            <button
              onClick={() => setIsMemePhotoZoomed(false)}
              className="absolute -top-3 -right-3 w-9 h-9 rounded-full bg-[#E05C2B] border-2 border-[#2C1A11] text-white flex items-center justify-center shadow-md hover:scale-110 transition-transform cursor-pointer z-30"
              title="Close Preview"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Top Washi Tape */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-6 bg-[#FEF08A] border-t border-b border-[#EAB308] rotate-1 shadow-xs z-20 opacity-95"></div>

            {/* Zoomed Image Container */}
            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-stone-900 mb-4 border-2 border-[#2C1A11] shadow-inner">
              <img
                src="/assets/cat_slap_meme.png"
                alt="us???? meme - Zoomed View"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Polaroid Bottom Caption */}
            <div className="text-center pt-1">
              <p className="font-handwriting text-2xl sm:text-3xl font-bold text-[#2C1A11]">
                us???? 🥺🥊
              </p>
              <p className="text-xs font-semibold text-amber-900/70 mt-1">
                Peak Sibling Dynamic 😹✨
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
