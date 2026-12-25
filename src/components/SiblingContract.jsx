import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Scroll, CheckCircle2, ShieldCheck, Sparkles, Fingerprint } from 'lucide-react';
import { sound } from '../utils/audio';

export default function SiblingContract({ data }) {
  const [vows, setVows] = useState(data.vows || []);
  const [isSigned, setIsSigned] = useState(false);

  const toggleVow = (id) => {
    sound.playClickSound();
    setVows(prev => prev.map(v => v.id === id ? { ...v, checked: !v.checked } : v));
  };

  const handleSignContract = () => {
    sound.playTempleBell();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#D62246', '#FFD700', '#FF6B00']
    });
    setIsSigned(true);
  };

  return (
    <section id="treaty" className="relative z-10 py-12 px-4 max-w-4xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-amber-950 text-xs font-bold mb-3 shadow-xs">
          <Scroll className="w-3.5 h-3.5 text-amber-700" />
          <span>Legally Binding Sibling Treaty</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 font-cinzel">
          The Sibling Pact & Vows 📜
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 mt-2">
          Signed on the auspicious day of Raksha Bandhan. Sealed with unconditional love and zero takebacks!
        </p>
      </div>

      {/* Royal Parchment Contract Container */}
      <div className="letter-paper rounded-3xl p-6 sm:p-10 border-4 border-amber-400/90 shadow-2xl relative overflow-hidden">
        
        {/* Background Watermark */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-8xl sm:text-9xl opacity-5 pointer-events-none select-none">
          🪢
        </div>

        {/* Certificate Heading */}
        <div className="text-center border-b-2 border-amber-300/80 pb-6 mb-6">
          <span className="text-[11px] font-extrabold uppercase tracking-widest text-rose-700">
            Certificate of Sibling Protection & Banter
          </span>
          <h3 className="text-xl sm:text-2xl font-black text-stone-900 font-cinzel mt-1">
            Treaty between {data.senderName} & {data.receiverName}
          </h3>
          <p className="text-xs text-stone-600 italic mt-1">
            "We hereby solemnly resolve to annoy each other perpetually while protecting one another fiercely."
          </p>
        </div>

        {/* Interactive Vows Checklist */}
        <div className="space-y-3.5 mb-8">
          {vows.map((vow) => (
            <div
              key={vow.id}
              onClick={() => toggleVow(vow.id)}
              className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 ${
                vow.checked
                  ? 'bg-amber-50/90 border-amber-300 text-stone-900 shadow-xs'
                  : 'bg-white/60 border-stone-200 text-stone-500 line-through'
              }`}
            >
              <div className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                vow.checked
                  ? 'bg-rose-600 border-rose-600 text-white'
                  : 'border-stone-300 bg-white'
              }`}>
                {vow.checked && <CheckCircle2 className="w-3.5 h-3.5" />}
              </div>
              <span className="text-xs sm:text-sm font-semibold leading-relaxed">
                {vow.text}
              </span>
            </div>
          ))}
        </div>

        {/* Signatures & Seal Area */}
        <div className="border-t-2 border-amber-300/80 pt-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          
          {/* Sender Signature */}
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Party 1 (Sister/Sender):</p>
            <p className="font-handwriting text-2xl text-rose-700 font-bold -rotate-3">
              {data.senderName} ✍️
            </p>
          </div>

          {/* Center Digital Stamp / Thumbprint button */}
          <div className="text-center">
            {isSigned ? (
              <div className="relative inline-flex flex-col items-center p-3 rounded-2xl bg-rose-50 border-2 border-rose-400 animate-fade-in">
                <div className="w-12 h-12 rounded-full bg-rose-600 text-white flex items-center justify-center shadow-glow-crimson animate-pulse-glow">
                  <Fingerprint className="w-8 h-8" />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-rose-700 font-cinzel mt-1">
                  SEALED WITH THUMBPRINT
                </span>
                <span className="text-[9px] text-stone-500 font-semibold">
                  100% Legally Binding
                </span>
              </div>
            ) : (
              <button
                onClick={handleSignContract}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-rose-600 to-amber-600 text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                <Fingerprint className="w-4 h-4 text-amber-200" />
                <span>Affix Digital Thumbprint & Seal Pact</span>
              </button>
            )}
          </div>

          {/* Receiver Signature */}
          <div className="text-center sm:text-right">
            <p className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Party 2 (Sibling):</p>
            <p className="font-handwriting text-2xl text-amber-800 font-bold rotate-2">
              {data.receiverName} 🤝
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}
