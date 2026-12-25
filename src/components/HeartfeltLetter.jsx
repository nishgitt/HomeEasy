import React from 'react';
import { Heart, Sparkles } from 'lucide-react';

export default function HeartfeltLetter({ data }) {
  return (
    <section id="letter" className="relative z-10 py-12 px-4 max-w-3xl mx-auto">
      {/* Letter Header */}
      <div className="text-center max-w-xl mx-auto mb-8">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 font-cinzel">
          A Letter for You, Pakodi 💌
        </h2>
      </div>

      {/* Parchment Styled Letter Container */}
      <div className="letter-paper rounded-3xl p-6 sm:p-10 border-2 border-amber-300/80 shadow-2xl relative">
        
        {/* Top Heart Badge */}
        <div className="flex items-center justify-between border-b border-amber-200 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🌹</span>
            <span className="font-cinzel text-xs font-bold text-stone-600 tracking-wider uppercase">
              Raksha Bandhan 2026
            </span>
          </div>
        </div>

        {/* Letter Title */}
        <h3 className="font-handwriting text-2xl sm:text-3xl text-stone-900 font-bold mb-4">
          {data.letterTitle || `Dear ${data.receiverName},`}
        </h3>

        {/* Letter Body */}
        <div className="font-handwriting text-xl sm:text-2xl text-stone-800 leading-relaxed whitespace-pre-line mb-8">
          {data.letterBody}
        </div>

        {/* Signoff */}
        <div className="border-t border-amber-200/80 pt-4 text-right">
          <p className="font-handwriting text-3xl sm:text-4xl text-rose-700 font-bold mt-1">
            {data.senderName} ❤️
          </p>
        </div>
      </div>
    </section>
  );
}
