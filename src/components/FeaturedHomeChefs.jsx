import React from 'react';
import { Star, MapPin, ArrowRight, Heart, Sparkles, ChefHat } from 'lucide-react';

export default function FeaturedHomeChefs({ 
  chefs = [], 
  onSelectChef 
}) {
  if (!chefs || chefs.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-amber-50/40 via-orange-50/20 to-transparent dark:from-stone-950 dark:via-stone-900/40 dark:to-stone-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100/80 dark:bg-amber-950/60 border border-amber-300/60 dark:border-amber-800/80 text-amber-800 dark:text-amber-300 text-xs font-bold uppercase tracking-wider mb-3 shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            The People Behind the Food
          </div>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-stone-900 dark:text-stone-100 tracking-tight flex items-center justify-center gap-2 font-serif">
            <span>👩‍🍳</span> Meet Your Neighborhood Home Chefs
          </h2>
          
          <p className="mt-2 text-base sm:text-lg text-stone-600 dark:text-stone-300 font-medium">
            Real cooks. Family recipes. Freshly prepared.
          </p>
        </div>

        {/* Chefs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {chefs.slice(0, 6).map((chef) => {
            const displayName = chef.honorific || chef.name;
            const distance = chef.distanceText || `${chef.distanceKm || 1.8} km away`;
            const specialtyLine = chef.specialtyTag || `${chef.specialty || "Home Cooking"} • ${chef.yearsExperience || 12} yrs`;
            const todaySpecialDish = chef.todaySpecialName || (chef.menuItems?.[0]?.name) || "Today's Home Special";
            const todaySpecialPrice = chef.todaySpecialPrice || (chef.menuItems?.[0]?.price) || 220;

            return (
              <div 
                key={chef.id}
                onClick={() => onSelectChef && onSelectChef(chef)}
                className="group relative bg-white dark:bg-stone-900 rounded-3xl p-5 sm:p-6 border border-stone-200/90 dark:border-stone-800 hover:border-amber-400/80 dark:hover:border-amber-500/60 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div>
                  {/* Top Chef Row: Domestic Portrait & Core Bio */}
                  <div className="flex items-start gap-4">
                    <div className="relative w-20 h-20 sm:w-22 sm:h-22 rounded-2xl overflow-hidden shadow-md shrink-0 border-2 border-white dark:border-stone-800 bg-stone-100 dark:bg-stone-800">
                      <img 
                        src={chef.avatarUrl || chef.editorialImage || "/assets/chef_lakshmi.jpg"} 
                        alt={displayName}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-white truncate group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
                          {displayName}
                        </h3>
                        {chef.isVerified && (
                          <span className="inline-flex items-center text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/80 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800">
                            Verified
                          </span>
                        )}
                      </div>

                      {/* Ratings and Reviews */}
                      <div className="flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-300 mt-1 font-medium">
                        <span className="flex items-center gap-0.5 font-bold text-stone-900 dark:text-white">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
                          {chef.rating}
                        </span>
                        <span className="text-stone-400 dark:text-stone-500">({chef.reviewCount || 126})</span>
                      </div>

                      {/* Distance */}
                      <div className="flex items-center gap-1 text-xs text-stone-500 dark:text-stone-400 mt-1 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500 shrink-0" />
                        <span className="truncate">{distance} • {chef.locality}</span>
                      </div>
                    </div>
                  </div>

                  {/* Specialty Quote */}
                  <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800/80">
                    <p className="text-xs sm:text-sm font-semibold text-amber-900 dark:text-amber-200 italic">
                      "{specialtyLine}"
                    </p>
                  </div>

                  {/* Today's Speciality Box */}
                  <div className="mt-4 bg-gradient-to-r from-amber-50/80 via-orange-50/40 to-amber-50/80 dark:from-amber-950/40 dark:via-stone-800/40 dark:to-amber-950/30 border border-amber-200/80 dark:border-amber-900/60 rounded-2xl p-3">
                    <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-amber-800 dark:text-amber-400 mb-1">
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-600" /> Today's Speciality
                      </span>
                      <span className="text-xs font-black text-stone-900 dark:text-stone-100">
                        ₹{Math.round(todaySpecialPrice)}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm font-bold text-stone-800 dark:text-stone-200 line-clamp-1">
                      {todaySpecialDish}
                    </p>
                    {chef.portionsLeftToday && (
                      <p className="text-[10px] text-amber-700 dark:text-amber-400 font-medium mt-0.5">
                        🔥 Only {chef.portionsLeftToday} portions left today
                      </p>
                    )}
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="mt-5 pt-3 flex items-center justify-between text-xs sm:text-sm font-bold text-amber-700 dark:text-amber-400 group-hover:text-amber-900 dark:group-hover:text-amber-300">
                  <span className="flex items-center gap-1">
                    <ChefHat className="w-4 h-4" />
                    <span>{chef.kitchenName || "View Kitchen"}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                    View Kitchen <ArrowRight className="w-4 h-4" />
                  </span>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
