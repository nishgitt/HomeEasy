import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { Flame, Sparkles, Heart, CheckCircle2, RotateCcw, Award, ChevronRight } from 'lucide-react';
import { sound } from '../utils/audio';
import { RAKHI_DESIGNS, SWEET_OPTIONS } from '../data/rakhiData';

export default function HeroRitual({ data }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [isDiyaLit, setIsDiyaLit] = useState(false);
  const [isTilakApplied, setIsTilakApplied] = useState(false);
  const [isRakhiTied, setIsRakhiTied] = useState(false);
  const [selectedRakhi, setSelectedRakhi] = useState(data.selectedRakhi || 'kundan');
  const [isSweetFed, setIsSweetFed] = useState(false);
  const [selectedSweet, setSelectedSweet] = useState(data.selectedSweet || 'kaju');
  const [isAartiActive, setIsAartiActive] = useState(false);
  const [isCeremonyComplete, setIsCeremonyComplete] = useState(false);

  // Trigger grand celebration confetti
  const triggerCelebration = () => {
    sound.playCelebrationFanfare();
    
    // Confetti cannon
    const count = 200;
    const defaults = { origin: { y: 0.7 } };

    function fire(particleRatio, opts) {
      confetti({
        ...defaults,
        ...opts,
        particleCount: Math.floor(count * particleRatio),
        colors: ['#FF6B00', '#FFAA00', '#D62246', '#FFD700', '#FFF']
      });
    }

    fire(0.25, { spread: 26, startVelocity: 55 });
    fire(0.2, { spread: 60 });
    fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
    fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
    fire(0.1, { spread: 120, startVelocity: 45 });
  };

  // Step 1: Light Diya
  const handleLightDiya = () => {
    setIsDiyaLit(true);
    sound.playDiyaIgnite();
    setTimeout(() => {
      setCurrentStep(2);
    }, 1000);
  };

  // Step 2: Apply Tilak
  const handleApplyTilak = () => {
    setIsTilakApplied(true);
    sound.playTilakSound();
    setTimeout(() => {
      setCurrentStep(3);
    }, 1100);
  };

  // Step 3: Tie Rakhi
  const handleTieRakhi = () => {
    setIsRakhiTied(true);
    sound.playRakhiTie();
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 },
      colors: ['#FF6B00', '#FFD700', '#D62246']
    });
    setTimeout(() => {
      setCurrentStep(4);
    }, 1200);
  };

  // Step 4: Feed Sweet
  const handleFeedSweet = () => {
    setIsSweetFed(true);
    sound.playMithaiBite();
    setTimeout(() => {
      setCurrentStep(5);
    }, 1000);
  };

  // Step 5: Perform Aarti
  const handlePerformAarti = () => {
    setIsAartiActive(true);
    sound.playTempleBell();
    setTimeout(() => {
      setIsCeremonyComplete(true);
      triggerCelebration();
    }, 1800);
  };

  // Reset Ceremony
  const handleReset = () => {
    sound.playClickSound();
    setCurrentStep(1);
    setIsDiyaLit(false);
    setIsTilakApplied(false);
    setIsRakhiTied(false);
    setIsSweetFed(false);
    setIsAartiActive(false);
    setIsCeremonyComplete(false);
  };

  const activeRakhiObj = RAKHI_DESIGNS.find(r => r.id === selectedRakhi) || RAKHI_DESIGNS[0];
  const activeSweetObj = SWEET_OPTIONS.find(s => s.id === selectedSweet) || SWEET_OPTIONS[0];

  const stepsList = [
    { num: 1, label: "Light Diya", emoji: "🪔" },
    { num: 2, label: "Apply Tilak", emoji: "🔴" },
    { num: 3, label: "Tie Rakhi", emoji: "🪢" },
    { num: 4, label: "Feed Sweet", emoji: "🍬" },
    { num: 5, label: "Aarti Blessing", emoji: "🌺" },
  ];

  return (
    <section id="rituals" className="relative z-10 pt-6 pb-12 px-4 max-w-5xl mx-auto">
      {/* Top Auspicious Badge & Greeting */}
      <div className="text-center max-w-2xl mx-auto mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100/90 border border-amber-300 text-amber-950 text-xs sm:text-sm font-semibold mb-4 shadow-xs animate-pulse-glow">
          <Sparkles className="w-4 h-4 text-amber-600" />
          <span>A Sacred Raksha Bandhan Celebration</span>
          <Sparkles className="w-4 h-4 text-rose-600" />
        </div>
        
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-stone-900 tracking-tight font-cinzel leading-tight mb-3">
          Happy Raksha Bandhan, <br className="hidden sm:inline" />
          <span className="gold-gradient-text">
            Nishanth & Aishani!
          </span>
        </h1>
        
        <p className="text-sm sm:text-base text-stone-700 max-w-lg mx-auto font-medium">
          Celebrating the eternal, playful, and unbreakable bond between <span className="font-bold text-rose-700">Aishani</span> and <span className="font-bold text-amber-800">Nishanth</span>.
        </p>
      </div>

      {/* Step Navigation Pill Tracker */}
      <div className="flex items-center justify-center gap-1.5 sm:gap-3 mb-8 overflow-x-auto py-2 px-2">
        {stepsList.map((step) => {
          const isDone = currentStep > step.num || isCeremonyComplete;
          const isCurrent = currentStep === step.num && !isCeremonyComplete;
          return (
            <div
              key={step.num}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
                isDone
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : isCurrent
                  ? 'bg-gradient-to-r from-amber-500 to-rose-500 text-white shadow-md scale-105 ring-2 ring-amber-300'
                  : 'bg-white/80 text-stone-500 border border-stone-200'
              }`}
            >
              <span>{isDone ? '✓' : step.emoji}</span>
              <span className="hidden md:inline">{step.label}</span>
            </div>
          );
        })}
      </div>

      {/* Main Interactive Stage / Thali Container */}
      <div className="relative bg-gradient-to-b from-amber-50/90 via-white/95 to-rose-50/80 rounded-3xl p-4 sm:p-8 border-2 border-amber-300/70 shadow-thali backdrop-blur-xl max-w-3xl mx-auto overflow-hidden">
        
        {/* Ornate Corner Accents */}
        <div className="absolute top-2 left-2 text-amber-400 text-xl select-none">⚜️</div>
        <div className="absolute top-2 right-2 text-amber-400 text-xl select-none">⚜️</div>
        <div className="absolute bottom-2 left-2 text-amber-400 text-xl select-none">⚜️</div>
        <div className="absolute bottom-2 right-2 text-amber-400 text-xl select-none">⚜️</div>

        {/* Ceremony Complete Celebration Card */}
        {isCeremonyComplete ? (
          <div className="text-center py-8 px-4 animate-fade-in">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-tr from-amber-400 via-rose-500 to-amber-500 p-1 shadow-glow-gold mb-4 flex items-center justify-center animate-bounce-subtle">
              <div className="w-full h-full bg-white rounded-full flex items-center justify-center text-3xl">
                🪢
              </div>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#990024] font-cinzel mb-2">
              Ceremony Completed with Blessings! 🙏✨
            </h2>
            <p className="text-stone-700 text-sm sm:text-base max-w-md mx-auto mb-6">
              The holy Rakhi has been tied, the Tilak applied, sweet fed, and sacred Aarti performed. May your sibling bond stay unbreakable forever!
            </p>

            <div className="inline-flex flex-wrap items-center justify-center gap-3">
              <a
                href="#shagun"
                onClick={() => sound.playClickSound()}
                className="px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600 text-white font-bold text-sm shadow-md hover:shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center gap-2"
              >
                <span>Open Shagun Envelope</span>
                <ChevronRight className="w-4 h-4" />
              </a>

              <button
                onClick={handleReset}
                className="px-5 py-2.5 rounded-full bg-white text-stone-700 hover:bg-stone-100 border border-stone-300 font-semibold text-sm transition-all flex items-center gap-2"
              >
                <RotateCcw className="w-4 h-4 text-stone-500" />
                <span>Repeat Ceremony</span>
              </button>
            </div>
          </div>
        ) : (
          /* Step-by-Step Interactive Workflow */
          <div className="flex flex-col items-center">
            
            {/* Step Instruction Header */}
            <div className="text-center mb-6">
              <span className="text-xs font-extrabold uppercase tracking-widest text-rose-600 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
                Step {currentStep} of 5
              </span>
              <h2 className="text-xl sm:text-2xl font-bold text-stone-900 font-cinzel mt-2">
                {currentStep === 1 && "Light the Sacred Diya 🪔"}
                {currentStep === 2 && `Apply Holy Tilak & Akshat on ${data.receiverName} 🔴`}
                {currentStep === 3 && `Tie the Auspicious Rakhi on the Wrist 🪢`}
                {currentStep === 4 && `Feed Sweet Mithai to ${data.receiverName} 🍬`}
                {currentStep === 5 && `Perform the Blessing Aarti 🌺`}
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1">
                {currentStep === 1 && "Click on the Diya or the button to spark the holy auspicious flame"}
                {currentStep === 2 && `Click on the forehead to bless with red Chandan, Roli & sacred rice grains`}
                {currentStep === 3 && "Select your favorite Rakhi design below and click to tie it!"}
                {currentStep === 4 && "Pick a traditional sweet and feed it to celebrate the sweetness of siblinghood"}
                {currentStep === 5 && "Rotate the sacred Aarti thali to bestow divine protection and happiness"}
              </p>
            </div>

            {/* Interactive Visual Canvas Area */}
            <div className="relative w-full max-w-md aspect-[4/3] bg-gradient-to-b from-amber-100/50 to-orange-50/50 rounded-2xl border border-amber-200 shadow-inner flex items-center justify-center p-4 mb-6">
              
              {/* Virtual Sibling Avatar & Forehead/Wrist Target */}
              <div className="relative flex flex-col items-center justify-center">
                
                {/* Sibling Avatar Face */}
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-gradient-to-tr from-amber-200 via-rose-100 to-amber-100 border-4 border-amber-400/80 shadow-lg flex flex-col items-center justify-center overflow-hidden">
                  
                  {/* Avatar Sibling Illustration */}
                  <div className="text-6xl sm:text-7xl select-none transform transition-transform duration-300 hover:scale-105">
                    {data.senderRole === 'sister' ? '👦' : '👧'}
                  </div>

                  {/* Tilak mark on forehead */}
                  {isTilakApplied && (
                    <div className="absolute top-7 sm:top-9 flex flex-col items-center animate-fade-in">
                      <div className="w-2.5 h-6 bg-gradient-to-b from-red-600 to-amber-500 rounded-full shadow-glow-crimson"></div>
                      <div className="w-1.5 h-1.5 bg-yellow-100 rounded-full mt-0.5 shadow-sm"></div>
                    </div>
                  )}

                  {/* Sibling Name Badge */}
                  <div className="absolute bottom-1 bg-white/90 text-stone-900 text-[11px] font-bold px-2 py-0.5 rounded-full shadow-sm border border-amber-200">
                    {data.receiverName}
                  </div>
                </div>

                {/* Sibling Wrist & Rakhi Display */}
                <div className="relative -mt-3 z-10 flex flex-col items-center">
                  <div className="w-28 sm:w-36 h-9 bg-gradient-to-r from-amber-200 via-rose-200 to-amber-200 rounded-full border-2 border-amber-300 shadow-md flex items-center justify-center relative overflow-visible">
                    {isRakhiTied ? (
                      <div className="flex items-center gap-1 animate-fade-in">
                        {/* Silk Red Thread */}
                        <div className="absolute inset-x-0 h-1.5 bg-gradient-to-r from-red-600 via-amber-400 to-red-600 rounded-full shadow-sm"></div>
                        
                        {/* Center Rakhi Motif */}
                        <div className="relative z-10 px-2 py-1 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-amber-500 text-white text-xs font-bold shadow-md flex items-center gap-1 animate-pulse-glow">
                          <span>{activeRakhiObj.icon}</span>
                          <span className="text-[10px] hidden sm:inline">{activeRakhiObj.name}</span>
                        </div>
                      </div>
                    ) : (
                      <span className="text-[10px] text-amber-900/60 font-semibold italic">
                        {currentStep === 3 ? "Tap 'Tie Rakhi' below!" : "Wrist"}
                      </span>
                    )}
                  </div>
                </div>

                {/* Aarti Rotation Overlay */}
                {isAartiActive && (
                  <div className="absolute inset-0 border-4 border-dashed border-amber-400 rounded-full animate-spin-slow pointer-events-none opacity-80 shadow-glow-gold"></div>
                )}
              </div>

              {/* Step 1: Diya Widget (clickable) */}
              <div
                onClick={!isDiyaLit ? handleLightDiya : undefined}
                className={`absolute bottom-3 right-4 cursor-pointer p-3 rounded-2xl bg-white/85 backdrop-blur-sm border border-amber-300 shadow-md transition-all ${
                  !isDiyaLit ? 'hover:scale-110 hover:shadow-glow-gold thali-active-ring' : ''
                }`}
                title="Click to Light the Diya"
              >
                <div className="flex flex-col items-center">
                  {isDiyaLit ? (
                    <div className="relative">
                      <div className="text-2xl animate-flame">🔥</div>
                      <div className="w-8 h-4 bg-amber-700 rounded-b-full border-t border-amber-500 -mt-1 shadow-inner"></div>
                      <span className="text-[9px] font-bold text-amber-700">Lit ✨</span>
                    </div>
                  ) : (
                    <div>
                      <div className="w-1.5 h-3 bg-stone-700 mx-auto rounded-t-sm"></div>
                      <div className="w-8 h-4 bg-amber-800 rounded-b-full border-t border-amber-600 shadow-inner"></div>
                      <span className="text-[9px] font-bold text-stone-500">Light Me</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Step 4: Sweet Display */}
              {isSweetFed && (
                <div className="absolute top-4 right-4 bg-white/90 px-3 py-1.5 rounded-full border border-amber-300 shadow-sm flex items-center gap-1.5 animate-bounce-subtle">
                  <span className="text-lg">{activeSweetObj.emoji}</span>
                  <span className="text-xs font-bold text-amber-950">Yummy!</span>
                </div>
              )}
            </div>

            {/* Step Specific Action Controls & Pickers */}
            <div className="w-full">
              
              {/* Step 1 Action */}
              {currentStep === 1 && (
                <div className="text-center">
                  <button
                    onClick={handleLightDiya}
                    className="px-8 py-3 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-bold text-sm sm:text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto"
                  >
                    <Flame className="w-5 h-5 text-yellow-200 animate-pulse" />
                    <span>Strike Match & Light Diya</span>
                  </button>
                </div>
              )}

              {/* Step 2 Action */}
              {currentStep === 2 && (
                <div className="text-center">
                  <button
                    onClick={handleApplyTilak}
                    className="px-8 py-3 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white font-bold text-sm sm:text-base shadow-glow-crimson hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto"
                  >
                    <span className="text-lg">🔴</span>
                    <span>Apply Holy Chandan & Roli Tilak</span>
                  </button>
                </div>
              )}

              {/* Step 3 Action: Rakhi Picker & Tie Button */}
              {currentStep === 3 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {RAKHI_DESIGNS.map((r) => {
                      const isSelected = selectedRakhi === r.id;
                      return (
                        <button
                          key={r.id}
                          onClick={() => {
                            sound.playClickSound();
                            setSelectedRakhi(r.id);
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all ${
                            isSelected
                              ? 'bg-amber-100/90 border-amber-500 ring-2 ring-amber-400/40 shadow-sm'
                              : 'bg-white/80 border-stone-200 hover:bg-stone-50'
                          }`}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xl">{r.icon}</span>
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-amber-200/70 text-amber-900">
                              {r.badge}
                            </span>
                          </div>
                          <p className="text-xs font-bold text-stone-900 leading-tight">{r.name}</p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="text-center pt-2">
                    <button
                      onClick={handleTieRakhi}
                      className="px-8 py-3 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-amber-600 text-white font-bold text-sm sm:text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto"
                    >
                      <Sparkles className="w-5 h-5 text-amber-200" />
                      <span>Tie {activeRakhiObj.name} on Wrist</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 4 Action: Sweet Picker & Feed Button */}
              {currentStep === 4 && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {SWEET_OPTIONS.map((s) => {
                      const isSelected = selectedSweet === s.id;
                      return (
                        <button
                          key={s.id}
                          onClick={() => {
                            sound.playClickSound();
                            setSelectedSweet(s.id);
                          }}
                          className={`p-2.5 rounded-xl border text-left transition-all ${
                            isSelected
                              ? 'bg-amber-100/90 border-amber-500 ring-2 ring-amber-400/40 shadow-sm'
                              : 'bg-white/80 border-stone-200 hover:bg-stone-50'
                          }`}
                        >
                          <div className="text-2xl mb-1">{s.emoji}</div>
                          <p className="text-xs font-bold text-stone-900 leading-tight">{s.name}</p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="text-center pt-2">
                    <button
                      onClick={handleFeedSweet}
                      className="px-8 py-3 rounded-full bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-bold text-sm sm:text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto"
                    >
                      <span className="text-lg">{activeSweetObj.emoji}</span>
                      <span>Feed {activeSweetObj.name} & Celebrate</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Step 5 Action: Aarti Blessing Button */}
              {currentStep === 5 && (
                <div className="text-center">
                  <button
                    onClick={handlePerformAarti}
                    className="px-8 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-rose-600 to-amber-600 text-white font-bold text-sm sm:text-base shadow-glow-gold hover:scale-105 active:scale-95 transition-all flex items-center gap-2 mx-auto"
                  >
                    <span className="text-xl">🌺</span>
                    <span>Perform Aarti & Bestow Blessings</span>
                    <Sparkles className="w-5 h-5 text-yellow-200" />
                  </button>
                </div>
              )}

            </div>

          </div>
        )}

      </div>
    </section>
  );
}
