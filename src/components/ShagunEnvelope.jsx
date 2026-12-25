import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Gift, Sparkles, Check, Heart, Shield, Award, Tag } from 'lucide-react';
import { sound } from '../utils/audio';

export default function ShagunEnvelope({ data }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      sound.playTempleBell();
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#FFD700', '#FF6B00', '#D62246', '#FFEAA7']
      });
      setIsOpen(true);
    }
  };

  const perks = [
    { icon: "🛡️", title: "Parent Shield Pass", desc: "Immunity from being ratted out to Mom & Dad (valid 1 year)" },
    { icon: "🍟", title: "Fries Tax Waiver", desc: "Guaranteed 40% non-negotiable share of all takeout food" },
    { icon: "🎬", title: "Remote Control Pass", desc: "Right to choose what movie to watch on Netflix tonight" },
    { icon: "🍦", title: "Sweet Tooth Voucher", desc: "Redeemable for 10 emergency ice cream tubs whenever sad" },
  ];

  return (
    <section id="shagun" className="relative z-10 py-12 px-4 max-w-4xl mx-auto">
      <div className="text-center max-w-xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-100 border border-rose-300 text-rose-900 text-xs font-bold mb-3 shadow-sm">
          <Gift className="w-3.5 h-3.5 text-rose-600" />
          <span>Auspicious Shagun & Sibling Perks</span>
        </div>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-stone-900 font-cinzel">
          The Sacred Shagun Envelope 💌
        </h2>
        <p className="text-xs sm:text-sm text-stone-600 mt-2">
          Every sacred Rakhi deserves an auspicious token of gratitude, fun vouchers, and lifetime perks!
        </p>
      </div>

      <div className="max-w-xl mx-auto">
        {!isOpen ? (
          /* Sealed Envelope View */
          <div
            onClick={handleOpenEnvelope}
            className="group cursor-pointer relative bg-gradient-to-br from-rose-700 via-rose-800 to-amber-900 rounded-3xl p-8 sm:p-12 shadow-2xl border-4 border-amber-400 text-center overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-glow-crimson"
          >
            {/* Silk Texture Pattern & Ribbon */}
            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-10 bg-gradient-to-r from-amber-400 via-yellow-200 to-amber-500 shadow-md flex items-center justify-center opacity-90"></div>
            
            {/* Center Royal Gold Wax Seal */}
            <div className="relative z-10 w-24 h-24 sm:w-28 sm:h-28 mx-auto rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-600 p-1.5 shadow-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <div className="w-full h-full bg-rose-900 rounded-full border-2 border-amber-300 flex flex-col items-center justify-center text-amber-300 shadow-inner">
                <span className="text-3xl sm:text-4xl animate-bounce-subtle">🪢</span>
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-amber-200 font-cinzel">
                  SEALED
                </span>
              </div>
            </div>

            <div className="relative z-10 mt-8">
              <h3 className="text-xl sm:text-2xl font-bold text-white font-cinzel mb-1 tracking-wide">
                Special Shagun for {data.receiverName}
              </h3>
              <p className="text-amber-200 text-xs sm:text-sm font-medium mb-4">
                Sent with love by {data.senderName}
              </p>
              
              <div className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-stone-950 font-extrabold text-xs sm:text-sm shadow-lg group-hover:shadow-glow-gold transition-all animate-pulse-glow">
                <Sparkles className="w-4 h-4 text-amber-900" />
                <span>Tap to Break Seal & Open Shagun</span>
              </div>
            </div>
          </div>
        ) : (
          /* Opened Shagun Certificate & Perks Voucher */
          <div className="bg-gradient-to-b from-amber-50 via-white to-amber-50 rounded-3xl p-6 sm:p-8 border-2 border-amber-400 shadow-2xl animate-fade-in relative overflow-hidden">
            {/* Top Ribbon Badge */}
            <div className="flex items-center justify-between border-b border-amber-200/80 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center text-rose-700 font-bold">
                  🎁
                </div>
                <div>
                  <h3 className="font-cinzel font-bold text-lg text-[#990024]">
                    Official Shagun & Blessings
                  </h3>
                  <p className="text-[11px] text-stone-500 font-medium">
                    Issued exclusively on Raksha Bandhan
                  </p>
                </div>
              </div>

              <span className="px-3 py-1 bg-emerald-100 text-emerald-800 border border-emerald-300 text-xs font-bold rounded-full">
                ✓ Unboxed
              </span>
            </div>

            {/* Auspicious Shagun Cash Highlight */}
            <div className="bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600 rounded-2xl p-6 text-white text-center shadow-md mb-6 relative overflow-hidden">
              <div className="absolute top-2 right-2 text-2xl opacity-25">🪙</div>
              <div className="absolute bottom-2 left-2 text-2xl opacity-25">🪙</div>

              <span className="text-xs font-extrabold uppercase tracking-widest text-amber-200">
                Auspicious Shagun Blessing
              </span>
              <div className="text-4xl sm:text-5xl font-extrabold font-cinzel my-2 tracking-tight drop-shadow">
                {data.shagunAmount || "₹1,001"}
              </div>
              <p className="text-xs text-amber-100 font-medium">
                + Infinite Lifetime Love, Blessings & Protection
              </p>
            </div>

            {/* Sibling Exclusive Perk Coupons */}
            <div className="mb-6">
              <h4 className="font-cinzel font-bold text-sm text-stone-800 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Tag className="w-4 h-4 text-amber-600" />
                <span>Unlocked Sibling Perks & Vouchers</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {perks.map((p, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-white border border-amber-200/80 shadow-sm flex items-start gap-3 hover:border-amber-400 transition-colors"
                  >
                    <span className="text-2xl">{p.icon}</span>
                    <div>
                      <h5 className="text-xs font-bold text-stone-900">{p.title}</h5>
                      <p className="text-[11px] text-stone-600 leading-tight mt-0.5">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sibling Stamp Signoff */}
            <div className="border-t border-amber-200/80 pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <div>
                <p className="text-xs text-stone-500">Seal of Affection:</p>
                <p className="font-handwriting text-2xl text-rose-700 font-bold -rotate-2">
                  With all my heart, {data.senderName} ❤️
                </p>
              </div>

              <button
                onClick={() => {
                  sound.playClickSound();
                  setIsOpen(false);
                }}
                className="text-xs text-stone-500 hover:text-rose-700 underline font-semibold transition-colors"
              >
                Close & Seal Envelope
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
