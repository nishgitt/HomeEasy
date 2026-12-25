import React, { useState } from 'react';
import { Camera, Heart, Sparkles, Image as ImageIcon, ZoomIn, X } from 'lucide-react';
import { sound } from '../utils/audio';

export default function SiblingMemories({ memories }) {
  const [activePhoto, setActivePhoto] = useState(null);

  const rotations = ['-rotate-2', 'rotate-1', '-rotate-1', 'rotate-2'];

  const handlePhotoClick = (mem) => {
    sound.playClickSound();
    setActivePhoto(mem);
  };

  return (
    <section id="memories" className="relative z-10 py-12 px-4 max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-10">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold mb-3 shadow-xs">
          <Camera className="w-3.5 h-3.5 text-amber-700" />
          <span>Our Chaotic & Sweet Scrapbook</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 font-cinzel">
          Anthey ika selavu ✨
        </h2>
      </div>

      {/* Polaroid Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6 items-start">
        {memories.map((mem, index) => {
          const rot = rotations[index % rotations.length];
          return (
            <div
              key={mem.id || index}
              onClick={() => handlePhotoClick(mem)}
              className={`group cursor-pointer bg-white p-3.5 pb-6 rounded-2xl shadow-md hover:shadow-2xl border border-stone-200/90 transform transition-all duration-300 hover:-translate-y-2 hover:rotate-0 ${rot} relative`}
            >
              {/* Cute Washi Tape effect */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-20 h-6 bg-amber-200/80 backdrop-blur-xs border-y border-amber-300/60 rotate-2 shadow-xs z-10"></div>

              {/* Photo Container */}
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-stone-100 mb-3 border border-stone-100">
                <img
                  src={mem.image}
                  alt={mem.caption}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Tag pill */}
                {mem.tag && (
                  <span className="absolute top-2 right-2 bg-black/60 backdrop-blur-md text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {mem.tag}
                  </span>
                )}

                {/* Hover overlay hint */}
                <div className="absolute inset-0 bg-stone-900/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="p-2 rounded-full bg-white/90 text-stone-900 text-xs font-bold shadow-md flex items-center gap-1">
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>View Memory</span>
                  </span>
                </div>
              </div>

              {/* Caption & Date */}
              <div className="text-center px-1">
                <p className="font-handwriting text-xl sm:text-2xl text-stone-900 font-bold leading-tight">
                  "{mem.caption}"
                </p>
                {mem.date && (
                  <p className="text-[11px] font-semibold text-amber-700/80 uppercase tracking-widest mt-1">
                    {mem.date}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Fullscreen Photo Modal */}
      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl p-4 sm:p-6 max-w-lg w-full shadow-2xl border-4 border-amber-300 relative animate-scale-up"
          >
            <button
              onClick={() => setActivePhoto(null)}
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-stone-900 text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="rounded-2xl overflow-hidden aspect-[4/3] bg-stone-100 mb-4 border border-stone-200">
              <img
                src={activePhoto.image}
                alt={activePhoto.caption}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="text-center">
              <span className="text-xs font-bold text-rose-600 uppercase tracking-widest">
                {activePhoto.date || "Timeless Memory"}
              </span>
              <h3 className="font-handwriting text-2xl sm:text-3xl text-stone-900 font-bold mt-1">
                "{activePhoto.caption}"
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
