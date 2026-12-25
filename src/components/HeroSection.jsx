import React, { useState } from 'react';
import { 
  Calculator, 
  ArrowRight, 
  ShieldCheck, 
  RotateCcw, 
  Star, 
  Sparkles,
  ChevronDown
} from 'lucide-react';

export default function HeroSection({ 
  onStartCustomQuote
}) {
  const [quoteService, setQuoteService] = useState('Regular home clean');
  const [quoteBedrooms, setQuoteBedrooms] = useState('2 BHK');
  const [quoteBathrooms, setQuoteBathrooms] = useState('1');

  const calculatePrice = () => {
    let base = 699;
    if (quoteService === 'Deep clean & sanitize') base = 1299;
    if (quoteService === 'End of tenancy clean') base = 1899;
    if (quoteService === 'Carpet & sofa wash') base = 799;
    if (quoteService === 'Electrical & AC repairs') base = 399;
    if (quoteService === 'Plumbing inspection') base = 299;

    const bedMultiplier = quoteBedrooms === '1 BHK' ? 0 : quoteBedrooms === '2 BHK' ? 200 : quoteBedrooms === '3 BHK' ? 400 : 700;
    const bathMultiplier = quoteBathrooms === '1' ? 0 : quoteBathrooms === '2' ? 150 : 300;
    
    return base + bedMultiplier + bathMultiplier;
  };

  const estimatedPrice = calculatePrice();

  const handleCustomiseQuote = () => {
    if (onStartCustomQuote) {
      onStartCustomQuote({
        service: quoteService,
        bedrooms: quoteBedrooms,
        bathrooms: quoteBathrooms,
        estimatedPrice: estimatedPrice
      });
    } else {
      const el = document.getElementById('services-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F7FCFA] to-[#EAF5F2] dark:from-[#091F19] dark:via-[#071914] dark:to-[#04120E] pt-8 sm:pt-14 pb-16 sm:pb-24 border-b border-[#E3EFEA] dark:border-[#153B30] transition-colors">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#D5EFE7]/30 dark:bg-[#0E5042]/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white dark:bg-[#0E2821] border border-[#E3EFEA] dark:border-[#1A4438] shadow-xs text-xs font-medium text-[#1A3029] dark:text-[#E2F3EE]">
              <span className="bg-[#FBBF24] text-[#0C2B24] font-extrabold px-2 py-0.5 rounded-full text-[11px] leading-tight shadow-xs">
                4.9
              </span>
              <div className="flex items-center gap-0.5 text-[#F59E0B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#FBBF24] text-[#FBBF24]" />
                ))}
              </div>
              <span className="text-[#0C2B24] dark:text-neutral-300 font-semibold ml-0.5">
                1,280 verified Andhra Pradesh reviews
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-[#0C2B24] dark:text-white tracking-tight leading-[1.12]">
              Come home to{' '}
              <span className="relative inline-block mx-1">
                <span className="relative z-10">fresh</span>
                <span className="absolute bottom-1 sm:bottom-2 left-0 right-0 h-3.5 sm:h-4 bg-[#F6C644] -rotate-1 rounded-xs -z-0"></span>
              </span>. We’ll do the scrubbing.
            </h1>

            <p className="text-base sm:text-lg text-[#324B43] dark:text-[#B4D5CB] leading-relaxed max-w-xl font-normal">
              Vetted, insured cleaners and technicians for regular home cleans, deep cleans, electrical and AC repair across Visakhapatnam, Vijayawada, Guntur, and all Andhra Pradesh. Price your service in a minute and pick a verified pro.
            </p>

            <div 
              id="pricing-calculator"
              className="bg-white dark:bg-[#0C241E] rounded-3xl p-6 sm:p-7 shadow-xl shadow-teal-950/5 border border-[#E3EFEA] dark:border-[#1A4438] max-w-xl transition-all"
            >
              <div className="flex items-start gap-3 mb-5">
                <div className="w-8 h-8 rounded-xl bg-[#EAF5F2] dark:bg-[#143D32] text-[#0E5042] dark:text-[#8DE0CA] flex items-center justify-center shrink-0 mt-0.5">
                  <Calculator className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-base font-black text-[#0C2B24] dark:text-white tracking-tight">
                    Instant quote
                  </h3>
                  <p className="text-xs text-[#526B63] dark:text-[#9DB9B0] mt-0.5">
                    Choose a service and home size. Standard fixed rates with zero hidden charges.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 mb-6">
                <div className="sm:col-span-6">
                  <label className="block text-[11px] font-bold text-[#526B63] dark:text-[#9DB9B0] uppercase tracking-wider mb-1.5">
                    Service
                  </label>
                  <div className="relative">
                    <select
                      value={quoteService}
                      onChange={(e) => setQuoteService(e.target.value)}
                      className="w-full appearance-none bg-white dark:bg-[#0E2821] text-[#0C2B24] dark:text-white text-xs sm:text-sm font-semibold rounded-2xl px-3.5 py-3 border border-[#D5E4DE] dark:border-[#1E4D3E] focus:outline-none focus:ring-2 focus:ring-[#0E5042] pr-8 shadow-2xs"
                    >
                      <option value="Regular home clean">Regular home clean</option>
                      <option value="Deep clean & sanitize">Deep clean & sanitize</option>
                      <option value="End of tenancy clean">End of tenancy clean</option>
                      <option value="Carpet & sofa wash">Carpet & sofa wash</option>
                      <option value="Electrical & AC repairs">Electrical & AC repairs</option>
                      <option value="Plumbing inspection">Plumbing inspection</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#526B63] dark:text-[#9DB9B0] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <label className="block text-[11px] font-bold text-[#526B63] dark:text-[#9DB9B0] uppercase tracking-wider mb-1.5">
                    House Size
                  </label>
                  <div className="relative">
                    <select
                      value={quoteBedrooms}
                      onChange={(e) => setQuoteBedrooms(e.target.value)}
                      className="w-full appearance-none bg-white dark:bg-[#0E2821] text-[#0C2B24] dark:text-white text-xs sm:text-sm font-semibold rounded-2xl px-3.5 py-3 border border-[#D5E4DE] dark:border-[#1E4D3E] focus:outline-none focus:ring-2 focus:ring-[#0E5042] pr-8 shadow-2xs"
                    >
                      <option value="1 BHK">1 BHK</option>
                      <option value="2 BHK">2 BHK</option>
                      <option value="3 BHK">3 BHK</option>
                      <option value="4+ BHK">4+ BHK / Villa</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#526B63] dark:text-[#9DB9B0] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="sm:col-span-3">
                  <label className="block text-[11px] font-bold text-[#526B63] dark:text-[#9DB9B0] uppercase tracking-wider mb-1.5">
                    Bathrooms
                  </label>
                  <div className="relative">
                    <select
                      value={quoteBathrooms}
                      onChange={(e) => setQuoteBathrooms(e.target.value)}
                      className="w-full appearance-none bg-white dark:bg-[#0E2821] text-[#0C2B24] dark:text-white text-xs sm:text-sm font-semibold rounded-2xl px-3.5 py-3 border border-[#D5E4DE] dark:border-[#1E4D3E] focus:outline-none focus:ring-2 focus:ring-[#0E5042] pr-8 shadow-2xs"
                    >
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3+</option>
                    </select>
                    <ChevronDown className="w-4 h-4 text-[#526B63] dark:text-[#9DB9B0] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EAF2EE] dark:border-[#1A4036] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-[#69847C] dark:text-[#9DB9B0]">
                    ESTIMATED FROM
                  </span>
                  <div className="flex items-baseline gap-1 mt-0.5">
                    <span className="text-2xl sm:text-3xl font-black text-[#0C2B24] dark:text-white">
                      ₹{estimatedPrice}
                    </span>
                    <span className="text-xs text-[#526B63] dark:text-[#9DB9B0]">
                      incl. GST, fixed rates
                    </span>
                  </div>
                </div>

                <button
                  onClick={handleCustomiseQuote}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#0E5042] hover:bg-[#0A3C31] text-white font-bold text-xs sm:text-sm shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 group active:scale-95"
                >
                  <span>Customise my quote</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative flex justify-center">
            <div className="absolute -top-3 -right-2 text-[#F6C644] animate-pulse pointer-events-none">
              <Sparkles className="w-8 h-8 fill-[#F6C644]" />
            </div>

            <div className="relative w-full max-w-[420px] aspect-[4/5] rounded-t-[180px] sm:rounded-t-[220px] rounded-b-[40px] overflow-hidden shadow-2xl border-4 sm:border-8 border-white dark:border-[#12362C] bg-white dark:bg-[#0E2821] flex flex-col gap-1.5 p-1.5">
              <div className="relative w-full h-[58%] rounded-t-[170px] sm:rounded-t-[210px] rounded-b-2xl overflow-hidden group bg-[#EAF5F2]">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80"
                  alt="Verified Professional Home Cleaner in uniform with cleaning supplies"
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent pointer-events-none" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between">
                  <span className="bg-white/95 dark:bg-black/80 backdrop-blur-xs text-[#0C2B24] dark:text-white text-[11px] font-extrabold px-2.5 py-1 rounded-full shadow-xs flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                    Deep Cleaning Specialists
                  </span>
                  <span className="bg-[#FBBF24] text-[#0C2B24] text-[10px] font-black px-2 py-0.5 rounded-full shadow-xs">
                    ★ 4.97
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-1.5 h-[42%]">
                <div className="relative h-full rounded-2xl rounded-bl-[32px] overflow-hidden group bg-[#EAF5F2]">
                  <img
                    src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&w=600&q=80"
                    alt="Licensed Senior Electrician with safety tester and tools"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <span className="block text-[10px] font-black text-white truncate bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-md text-center shadow-xs">
                      ⚡ Electrical & AC Pros
                    </span>
                  </div>
                </div>

                <div className="relative h-full rounded-2xl rounded-br-[32px] overflow-hidden group bg-[#EAF5F2]">
                  <img
                    src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=600&q=80"
                    alt="Master Plumber & Repair Specialist with wrench"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="eager"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
                  <div className="absolute bottom-2 left-2 right-2">
                    <span className="block text-[10px] font-black text-white truncate bg-black/60 backdrop-blur-xs px-2 py-0.5 rounded-md text-center shadow-xs">
                      🔧 Master Plumbers
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute top-10 sm:top-14 -left-3 sm:-left-6 bg-white/95 dark:bg-[#0A261E]/95 backdrop-blur-md px-4 py-2.5 sm:py-3 rounded-2xl shadow-xl border border-[#E3EFEA] dark:border-[#1A4438] flex items-center gap-3 animate-fadeIn">
              <div className="w-9 h-9 rounded-xl bg-[#EAF5F2] dark:bg-[#143D32] text-[#0E5042] dark:text-[#8DE0CA] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-[#0E5042] dark:text-[#8DE0CA]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-[#0C2B24] dark:text-white leading-tight">
                  Insured to ₹25 Lakhs
                </p>
                <p className="text-[10px] sm:text-[11px] text-[#526B63] dark:text-[#9DB9B0] leading-tight">
                  on every single service
                </p>
              </div>
            </div>

            <div className="absolute bottom-6 sm:bottom-10 -right-2 sm:-right-4 bg-white/95 dark:bg-[#0A261E]/95 backdrop-blur-md px-4 py-2.5 sm:py-3 rounded-2xl shadow-xl border border-[#E3EFEA] dark:border-[#1A4438] flex items-center gap-3 animate-fadeIn">
              <div className="w-9 h-9 rounded-xl bg-[#FFF7E0] dark:bg-[#332A10] text-[#D97706] dark:text-[#FBBF24] flex items-center justify-center shrink-0">
                <RotateCcw className="w-5 h-5 text-[#D97706] dark:text-[#FBBF24]" />
              </div>
              <div>
                <p className="text-xs sm:text-sm font-extrabold text-[#0C2B24] dark:text-white leading-tight">
                  48-hour re-clean
                </p>
                <p className="text-[10px] sm:text-[11px] text-[#526B63] dark:text-[#9DB9B0] leading-tight">
                  if anything is missed
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
