import React from 'react';
import { 
  ShieldCheck, 
  Star, 
  MapPin, 
  Phone, 
  Calendar, 
  BadgeCheck, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Droplets, 
  Layers 
} from 'lucide-react';

export default function RecommendationSection({ 
  providers, 
  sortBy, 
  setSortBy, 
  onQuickBook, 
  isLoading 
}) {
  const FEATURED_SERVICES = [
    {
      id: 'regular',
      title: 'Regular Home Clean',
      subtitle: 'Weekly or bi-weekly upkeep',
      price: '₹899',
      unit: '/ session',
      icon: Droplets,
      highlights: ['Dusting, wiping & vacuuming all rooms', 'Kitchen countertops, hobs & sink polish', 'Complete bathroom sanitization', 'Bed making & surface decluttering'],
      badge: 'Most Popular'
    },
    {
      id: 'deep',
      title: 'Deep Clean & Sanitize',
      subtitle: 'Thorough top-to-bottom scrub',
      price: '₹1,499',
      unit: '/ session',
      icon: Sparkles,
      highlights: ['Chimney & exhaust fan degreasing', 'Lime-scale descaling & tile grout cleaning', 'Interior windows, skirting & doorframes', 'Inside kitchen cabinets & fridge wipe'],
      badge: 'Recommended'
    },
    {
      id: 'carpet',
      title: 'Carpet & Sofa Wash',
      subtitle: 'Hot-water extraction & stain lift',
      price: '₹799',
      unit: '/ 2 rooms',
      icon: Layers,
      highlights: ['Deep fiber hot-water steam injection', 'Tough food stain & odor neutralization', 'Eco-friendly hypoallergenic formula', 'Quick 2-hour dry technology'],
      badge: 'Fabric Safe'
    },
    {
      id: 'tenancy',
      title: 'End of Tenancy Clean',
      subtitle: 'Full deposit back guarantee',
      price: '₹2,499',
      unit: '/ clean',
      icon: ShieldCheck,
      highlights: ['Landlord & tenant checklist approved', '48-hour free re-clean warranty', 'Full kitchen, balcony & bathroom detail', 'Printable agency inspection invoice'],
      badge: '100% Guaranteed'
    }
  ];

  const SORT_OPTIONS = [
    { id: 'recommended', label: 'Top Recommended' },
    { id: 'rating', label: 'Highest Rated' },
    { id: 'price_low', label: 'Lowest Price' },
  ];

  return (
    <div className="bg-[#F8FCFA] dark:bg-[#081C17] py-14 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <section id="services-section">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#EAF5F2] dark:bg-[#12362C] text-[#0C3E34] dark:text-[#8DE0CA] text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Transparent Andhra Pradesh Rate Cards</span>
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-[#0C2B24] dark:text-white tracking-tight">
              Tailored services for homes across Andhra Pradesh
            </h2>
            <p className="text-sm sm:text-base text-[#526B63] dark:text-[#9DB9B0] mt-2">
              All services include non-toxic cleaning agents, verified background-checked pros, and our 48-hour re-clean warranty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURED_SERVICES.map((srv) => {
              const Icon = srv.icon;
              return (
                <div 
                  key={srv.id}
                  id={srv.id === 'carpet' ? 'carpet-upholstery' : undefined}
                  className="bg-white dark:bg-[#0E2821] rounded-3xl p-6 border border-[#E3EFEA] dark:border-[#1A4438] shadow-lg shadow-teal-950/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-10 h-10 rounded-2xl bg-[#EAF5F2] dark:bg-[#143D32] text-[#0E5042] dark:text-[#8DE0CA] flex items-center justify-center">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#EAF5F2] text-[#0C3E34] dark:bg-[#163D32] dark:text-[#8DE0CA]">
                        {srv.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-black text-[#0C2B24] dark:text-white">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-[#526B63] dark:text-[#9DB9B0] mt-0.5 mb-4">
                      {srv.subtitle}
                    </p>

                    <div className="flex items-baseline gap-1 mb-5">
                      <span className="text-3xl font-black text-[#0C2B24] dark:text-white">
                        {srv.price}
                      </span>
                      <span className="text-xs text-[#526B63] dark:text-[#9DB9B0]">
                        {srv.unit}
                      </span>
                    </div>

                    <div className="space-y-2 pt-4 border-t border-[#EAF2EE] dark:border-[#1A4036]">
                      {srv.highlights.map((h, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-[#324B43] dark:text-[#D1ECE5]">
                          <CheckCircle2 className="w-4 h-4 text-[#0E5042] dark:text-[#8DE0CA] shrink-0 mt-0.5" />
                          <span className="leading-snug">{h}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const firstPro = providers[0];
                      if (firstPro) onQuickBook(firstPro);
                    }}
                    className="mt-6 w-full py-3 rounded-full bg-[#0E5042] hover:bg-[#0A3C31] text-white text-xs font-bold shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-1.5"
                  >
                    <span>Book {srv.title}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <section className="pt-6 border-t border-[#E3EFEA] dark:border-[#153B30]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl sm:text-3xl font-black text-[#0C2B24] dark:text-white tracking-tight">
                  Vetted AP Technicians & Cleaners
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-[#D5EFE7] text-[#0C3E34] text-xs font-bold">
                  ₹25L Insured
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#526B63] dark:text-[#9DB9B0] mt-1">
                Aadhaar-verified specialists across Visakhapatnam, Vijayawada, Guntur, Tirupati, and all of Andhra Pradesh.
              </p>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none text-xs">
              <span className="text-[#69847C] dark:text-[#9DB9B0] font-semibold hidden sm:inline mr-1">Sort:</span>
              {SORT_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setSortBy(opt.id)}
                  className={`px-3.5 py-1.5 rounded-full font-bold transition-all whitespace-nowrap ${
                    sortBy === opt.id
                      ? 'bg-[#0E5042] text-white shadow-xs'
                      : 'bg-white dark:bg-[#0E2821] text-[#0C2B24] dark:text-neutral-300 hover:bg-[#EAF5F2] border border-[#E3EFEA] dark:border-[#1A4438]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {isLoading ? (
            <div className="py-20 text-center">
              <div className="w-8 h-8 border-2 border-[#0E5042] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
              <p className="text-xs text-[#526B63] font-medium">Matching verified AP pros...</p>
            </div>
          ) : providers.length === 0 ? (
            <div className="py-16 text-center bg-white dark:bg-[#0E2821] rounded-3xl border border-[#E3EFEA] dark:border-[#1A4438] p-8">
              <ShieldCheck className="w-8 h-8 text-[#526B63] mx-auto mb-2" />
              <h3 className="text-sm font-bold text-[#0C2B24] dark:text-white">No professionals found in this area</h3>
              <p className="text-xs text-[#526B63] mt-1">Select 'Andhra Pradesh (All Cities)' from the top bar.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {providers.map(provider => (
                <div
                  key={provider.id}
                  className="bg-white dark:bg-[#0E2821] rounded-3xl border border-[#E3EFEA] dark:border-[#1A4438] hover:shadow-xl hover:border-[#B6D9CF] dark:hover:border-[#22574A] flex flex-col justify-between overflow-hidden transition-all duration-200"
                >
                  <div className="p-6 pb-4">
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EAF5F2] dark:bg-[#143D32] text-[#0C3E34] dark:text-[#8DE0CA] text-[11px] font-bold">
                        <BadgeCheck className="w-3.5 h-3.5 text-[#0E5042] dark:text-[#8DE0CA]" />
                        <span>Aadhaar & Police Cleared</span>
                      </span>

                      <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0E5042] dark:text-[#8DE0CA]">
                        <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                        <span>Available Now</span>
                      </span>
                    </div>

                    <div className="flex items-start gap-4">
                      <img
                        src={provider.avatarUrl}
                        alt={provider.name}
                        className="w-14 h-14 rounded-2xl object-cover border-2 border-[#E3EFEA] dark:border-[#1A4438] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <h3 className="font-black text-base text-[#0C2B24] dark:text-white truncate">
                          {provider.name}
                        </h3>
                        <p className="text-xs text-[#526B63] dark:text-[#9DB9B0] font-medium truncate">
                          {provider.tradeTitle || provider.category} • {provider.experienceYears}+ Yrs Exp
                        </p>

                        <div className="flex items-center gap-2 mt-1.5 text-xs">
                          <span className="inline-flex items-center gap-1 font-extrabold text-[#0C2B24] dark:text-white bg-[#FFF7E0] dark:bg-[#332A10] px-2 py-0.5 rounded-full text-[11px]">
                            <Star className="w-3 h-3 fill-[#FBBF24] text-[#FBBF24]" />
                            {provider.rating.toFixed(1)}
                            <span className="text-[#69847C] dark:text-[#9DB9B0] font-normal">({provider.reviewCount})</span>
                          </span>
                          <span className="text-[#D5E4DE] dark:text-[#1A4036]">•</span>
                          <span className="text-[#526B63] dark:text-[#9DB9B0] flex items-center gap-1 text-[11px] truncate">
                            <MapPin className="w-3 h-3 text-[#0E5042] dark:text-[#8DE0CA] shrink-0" />
                            {provider.locality}, {provider.city}
                          </span>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-xs text-[#324B43] dark:text-[#B4D5CB] line-clamp-2 leading-relaxed">
                      {provider.bio}
                    </p>

                    <div className="mt-4 p-3.5 rounded-2xl bg-[#F7FAF8] dark:bg-[#12362C]/50 border border-[#E3EFEA] dark:border-[#1A4438]">
                      <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[#69847C] dark:text-[#9DB9B0] mb-2">
                        <span>Standard Service</span>
                        <span>Fixed Price</span>
                      </div>
                      <div className="space-y-1.5">
                        {(provider.servicesOffered || []).slice(0, 2).map((srv, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs text-[#1A3029] dark:text-[#E2F3EE]">
                            <span className="truncate pr-2 font-medium">• {srv.name}</span>
                            <span className="font-black text-[#0C2B24] dark:text-white shrink-0">₹{srv.price}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-[#F8FCFA] dark:bg-[#0A231C] border-t border-[#E3EFEA] dark:border-[#1A4438] flex items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] text-[#69847C] dark:text-[#9DB9B0] block font-medium">Standard Visiting Fee</span>
                      <div className="flex items-baseline gap-1">
                        <span className="text-lg font-black text-[#0C2B24] dark:text-white">₹{provider.startingPrice || 199}</span>
                        <span className="text-[10px] text-[#69847C]">fixed</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={`tel:${provider.phone}`}
                        className="p-2.5 rounded-full border border-[#E3EFEA] dark:border-[#1A4438] bg-white dark:bg-[#0E2821] hover:bg-[#EAF5F2] text-[#0E5042] dark:text-[#8DE0CA] transition-colors"
                        title="Call pro directly"
                      >
                        <Phone className="w-4 h-4" />
                      </a>

                      <button
                        onClick={() => onQuickBook(provider)}
                        className="py-2.5 px-5 rounded-full bg-[#0E5042] hover:bg-[#0A3C31] text-white font-bold text-xs shadow-xs hover:shadow-md transition-all flex items-center gap-1.5 active:scale-95"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Book Pro</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
