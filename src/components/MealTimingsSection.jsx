import React, { useMemo } from 'react';
import { 
  Sunrise, 
  Sun, 
  UtensilsCrossed, 
  Croissant,
  Cookie,
  MoonStar,
  Coffee, 
  Moon, 
  Clock, 
  Sparkles, 
  Check, 
  ArrowRight,
  Flame,
  SlidersHorizontal
} from 'lucide-react';

export const MEAL_TIMINGS = [
  {
    id: 'breakfast',
    label: 'Breakfast',
    tagline: 'Sunrise Tiffins & Brews',
    time: '6:00 AM – 11:00 AM',
    Icon: Sunrise,
    iconColor: 'text-amber-500 dark:text-amber-400',
    startHour: 6,
    endHour: 11,
    accentBorder: 'hover:border-amber-400 dark:hover:border-amber-500',
    activeGlow: 'ring-amber-500/40 border-amber-500 shadow-amber-500/20 dark:border-amber-400',
    headerGradient: 'from-amber-500 to-orange-500',
    tagBg: 'bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/60',
    toggleActive: 'bg-amber-500 text-white shadow-md shadow-amber-500/30',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=700&auto=format&fit=crop&q=80',
    popularItems: ['Ghee Thatte Idli', 'Pesarattu Upma', 'Filter Kaapi'],
    categories: ['Tiffins & Podi'],
    keywords: ['idli', 'dosa', 'pesarattu', 'upma', 'tiffin', 'podi', 'coffee', 'breakfast', 'vada', 'chutney', 'sambar']
  },
  {
    id: 'brunch',
    label: 'Brunch',
    tagline: 'Mid-Day Bakes & Sourdough',
    time: '10:30 AM – 1:30 PM',
    Icon: Croissant,
    iconColor: 'text-orange-500 dark:text-orange-400',
    startHour: 10.5,
    endHour: 13.5,
    accentBorder: 'hover:border-orange-400 dark:hover:border-orange-500',
    activeGlow: 'ring-orange-500/40 border-orange-500 shadow-orange-500/20 dark:border-orange-400',
    headerGradient: 'from-orange-500 to-amber-600',
    tagBg: 'bg-orange-100 dark:bg-orange-950/60 text-orange-900 dark:text-orange-300 border-orange-200/80 dark:border-orange-800/60',
    toggleActive: 'bg-orange-500 text-white shadow-md shadow-orange-500/30',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=700&auto=format&fit=crop&q=80',
    popularItems: ['Artisanal Sourdough', 'Millet Crepes', 'Ghee Bobbatlu'],
    categories: ['Patisserie & Mithai', 'Tiffins & Podi'],
    keywords: ['sourdough', 'millet', 'bake', 'crepe', 'brunch', 'bobbatlu', 'pootharekulu', 'sweet', 'pancake', 'mithai']
  },
  {
    id: 'lunch',
    label: 'Lunch',
    tagline: 'Hearty Thalis & Curries',
    time: '12:00 PM – 3:30 PM',
    Icon: Sun,
    iconColor: 'text-red-500 dark:text-red-400',
    startHour: 12,
    endHour: 15.5,
    accentBorder: 'hover:border-red-400 dark:hover:border-red-500',
    activeGlow: 'ring-red-500/40 border-red-500 shadow-red-500/20 dark:border-red-400',
    headerGradient: 'from-red-500 to-orange-600',
    tagBg: 'bg-red-100 dark:bg-red-950/60 text-red-900 dark:text-red-300 border-red-200/80 dark:border-red-800/60',
    toggleActive: 'bg-red-600 text-white shadow-md shadow-red-600/30',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=700&auto=format&fit=crop&q=80',
    popularItems: ['Gongura Mamsam', 'Mudda Pappu Thali', 'Chepala Pulusu'],
    categories: ['Heirloom Regional', 'Biryani & Slow Roasts'],
    keywords: ['thali', 'rice', 'pappu', 'mamsam', 'curry', 'pulusu', 'gongura', 'lunch', 'bagara', 'vankaya']
  },
  {
    id: 'snacks',
    label: 'Snacks',
    tagline: 'Chai, Bajjis & Crisp Roasts',
    time: '4:00 PM – 7:30 PM',
    Icon: Cookie,
    iconColor: 'text-amber-600 dark:text-amber-400',
    startHour: 16,
    endHour: 19.5,
    accentBorder: 'hover:border-amber-500 dark:hover:border-amber-400',
    activeGlow: 'ring-amber-600/40 border-amber-600 shadow-amber-600/20 dark:border-amber-400',
    headerGradient: 'from-amber-600 to-orange-700',
    tagBg: 'bg-amber-100 dark:bg-amber-950/60 text-amber-900 dark:text-amber-300 border-amber-200/80 dark:border-amber-800/60',
    toggleActive: 'bg-amber-600 text-white shadow-md shadow-amber-600/30',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700&auto=format&fit=crop&q=80',
    popularItems: ['Mirapakaya Vepudu', 'Hot Punugulu', 'Madatha Kaja'],
    categories: ['Starters & Roasts', 'Patisserie & Mithai', 'Tiffins & Podi'],
    keywords: ['vepudu', 'roast', 'snack', 'bajji', 'punugulu', 'chai', 'tea', 'pakoda', 'kaja', 'starter', 'crispy']
  },
  {
    id: 'dinner',
    label: 'Dinner',
    tagline: 'Slow Handis & Sangati',
    time: '7:30 PM – 11:30 PM',
    Icon: MoonStar,
    iconColor: 'text-indigo-500 dark:text-amber-300',
    startHour: 19.5,
    endHour: 23.5,
    accentBorder: 'hover:border-stone-500 dark:hover:border-stone-400',
    activeGlow: 'ring-stone-700/40 border-stone-700 shadow-stone-900/20 dark:border-amber-500',
    headerGradient: 'from-stone-800 to-orange-950',
    tagBg: 'bg-stone-800 dark:bg-stone-800 text-amber-300 border-stone-700',
    toggleActive: 'bg-stone-900 dark:bg-amber-500 text-white dark:text-stone-950 shadow-md',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=700&auto=format&fit=crop&q=80',
    popularItems: ['Mutton Dum Biryani', 'Natu Kodi Sangati', 'Royyala Vepudu'],
    categories: ['Biryani & Slow Roasts', 'Heirloom Regional', 'Starters & Roasts'],
    keywords: ['biryani', 'natu kodi', 'sangati', 'dinner', 'gosht', 'mutton', 'dum', 'royyala', 'curry', 'handi']
  }
];

export default function MealTimingsSection({ selectedMeal, onSelectMeal, isDarkMode, onToggleDarkMode }) {
  // Determine current active meal period dynamically
  const currentHour = useMemo(() => {
    const now = new Date();
    return now.getHours() + (now.getMinutes() / 60);
  }, []);

  const activeNowMealId = useMemo(() => {
    const found = MEAL_TIMINGS.find(m => currentHour >= m.startHour && currentHour < m.endHour);
    return found ? found.id : 'dinner';
  }, [currentHour]);

  const handleToggleMeal = (mealId) => {
    if (selectedMeal === mealId) {
      onSelectMeal('all');
    } else {
      onSelectMeal(mealId);
      const discoveryEl = document.getElementById('discovery');
      if (discoveryEl) {
        discoveryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      
      {/* Header Container */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-5">
        <div>
          {/* Section Pill Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100/90 dark:bg-orange-950/60 border border-orange-200 dark:border-orange-800/70 text-[11px] font-extrabold uppercase tracking-wider text-orange-900 dark:text-orange-300 mb-2">
            <Clock className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400 animate-pulse" />
            <span>Curated Meal Windows</span>
            <span className="text-orange-300 dark:text-stone-600">•</span>
            <span className="text-stone-600 dark:text-stone-400 font-semibold">Ordered Fresh Hot</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-black text-stone-900 dark:text-white tracking-tight">
            Meal Timings & Daily Windows
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1 max-w-xl">
            Choose a dining window to view small-batch dishes prepared hot on demand by local home chefs.
          </p>
        </div>

        {/* Clear / All Toggle Button */}
        {selectedMeal !== 'all' && (
          <button
            onClick={() => onSelectMeal('all')}
            className="self-start md:self-auto text-xs font-bold text-orange-700 dark:text-orange-400 hover:text-orange-950 dark:hover:text-orange-300 bg-white dark:bg-stone-900 hover:bg-orange-50 dark:hover:bg-stone-800 border border-orange-200 dark:border-stone-800 px-3.5 py-2 rounded-2xl shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>Show All Meals</span>
            <span className="w-4 h-4 rounded-full bg-orange-200 dark:bg-stone-800 text-orange-800 dark:text-orange-400 flex items-center justify-center text-[10px]">✕</span>
          </button>
        )}
      </div>

      {/* QUICK TOGGLE BUTTONS FOR BREAKFAST, BRUNCH, LUNCH, SNACKS, DINNER + DARK MODE OPTION */}
      <div className="mb-6 p-2 rounded-2xl bg-white dark:bg-stone-900 border border-stone-200/80 dark:border-stone-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-2.5 transition-colors">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5 flex-1 min-w-0">
          <div className="text-xs font-black text-stone-500 dark:text-stone-400 uppercase tracking-wider px-2.5 flex items-center gap-1.5 flex-shrink-0">
            <SlidersHorizontal className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
            <span className="hidden sm:inline">Toggle Meal:</span>
          </div>

          {/* All Meals Toggle Button */}
          <button
            onClick={() => onSelectMeal('all')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 flex-shrink-0 ${
              selectedMeal === 'all'
                ? 'bg-orange-600 text-white shadow-md shadow-orange-600/30'
                : 'bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 text-stone-700 dark:text-stone-300'
            }`}
          >
            <UtensilsCrossed className={`w-3.5 h-3.5 ${selectedMeal === 'all' ? 'text-white' : 'text-orange-600 dark:text-orange-400'}`} />
            <span>All Meals</span>
          </button>

          {/* Individual Meal Toggle Buttons with Vector SVG Icons */}
          {MEAL_TIMINGS.map((meal) => {
            const isSelected = selectedMeal === meal.id;
            const isCurrentActive = activeNowMealId === meal.id;
            const MealIcon = meal.Icon;

            return (
              <button
                key={meal.id}
                onClick={() => handleToggleMeal(meal.id)}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all duration-200 flex-shrink-0 relative ${
                  isSelected
                    ? `${meal.toggleActive} ring-2 ring-orange-500/50 scale-[1.03]`
                    : 'bg-stone-100 dark:bg-stone-800 hover:bg-orange-50 dark:hover:bg-stone-750 text-stone-700 dark:text-stone-300 border border-transparent hover:border-orange-200 dark:hover:border-stone-700'
                }`}
              >
                <MealIcon className={`w-4 h-4 ${isSelected ? 'text-white' : meal.iconColor}`} />
                <span>{meal.label}</span>

                {isCurrentActive && (
                  <span className="flex h-2 w-2 relative" title="Currently Active Window">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                  </span>
                )}

                {isSelected && (
                  <span className="w-4 h-4 rounded-full bg-white/25 flex items-center justify-center text-[10px] ml-0.5">
                    ✓
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Prominent Dark Mode Option right in this toggle bar */}
        {onToggleDarkMode && (
          <div className="flex items-center justify-end border-t md:border-t-0 md:border-l border-stone-100 dark:border-stone-800 pt-2 md:pt-0 md:pl-3 flex-shrink-0">
            <button
              onClick={onToggleDarkMode}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all border shadow-sm active:scale-95 ${
                isDarkMode
                  ? 'bg-stone-950 border-amber-500/40 text-amber-300 hover:bg-stone-850'
                  : 'bg-stone-100 border-stone-200 text-stone-700 hover:bg-stone-200'
              }`}
              title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle dark mode option"
            >
              {isDarkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
                  <span>Dark Mode</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-extrabold border border-emerald-500/30">
                    ON
                  </span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-stone-600" />
                  <span>Dark Mode</span>
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-stone-200 text-stone-600 font-extrabold">
                    OFF
                  </span>
                </>
              )}
            </button>
          </div>
        )}
      </div>

      {/* 5 Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4">
        {MEAL_TIMINGS.map((meal) => {
          const isSelected = selectedMeal === meal.id;
          const isCurrentActive = activeNowMealId === meal.id;
          const MealIcon = meal.Icon;

          return (
            <div
              key={meal.id}
              onClick={() => handleToggleMeal(meal.id)}
              className={`group relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-300 flex flex-col justify-between border ${
                isSelected
                  ? `border-orange-500 ring-4 ${meal.activeGlow} shadow-xl scale-[1.02] bg-white dark:bg-stone-900`
                  : `border-stone-200/90 dark:border-stone-800 bg-white dark:bg-stone-900 ${meal.accentBorder} shadow-sm hover:shadow-lg hover:-translate-y-1`
              }`}
            >
              {/* Card Image Banner */}
              <div className="relative h-36 w-full overflow-hidden">
                <img
                  src={meal.image}
                  alt={meal.label}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />

                {/* Top Status Badges */}
                <div className="absolute top-2.5 inset-x-2.5 flex items-center justify-between pointer-events-none">
                  <span className="drop-shadow-md bg-black/50 backdrop-blur-md rounded-xl p-2 flex items-center justify-center text-white">
                    <MealIcon className="w-4 h-4 text-amber-300" />
                  </span>

                  {isCurrentActive ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500 text-white text-[10px] font-black tracking-wide uppercase shadow-lg animate-pulse">
                      <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      Now Serving
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-md text-white/90 text-[10px] font-bold">
                      {meal.time.split('–')[0].trim()}
                    </span>
                  )}
                </div>

                {/* Bottom Image Title */}
                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-black tracking-tight drop-shadow-sm flex items-center gap-1.5">
                      <span>{meal.label}</span>
                    </h3>
                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-orange-600 text-white flex items-center justify-center text-[11px] font-black shadow-md">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-stone-200 font-medium line-clamp-1 drop-shadow-sm">
                    {meal.tagline}
                  </p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-3.5 flex-1 flex flex-col justify-between space-y-3 bg-white dark:bg-stone-900 transition-colors">
                <div>
                  {/* Time Window Row */}
                  <div className="flex items-center gap-1 text-[11px] font-semibold text-stone-500 dark:text-stone-400 mb-2">
                    <Clock className="w-3 h-3 text-orange-500" />
                    <span>{meal.time}</span>
                  </div>

                  {/* Highlights Mini Pills */}
                  <div className="flex flex-wrap gap-1">
                    {meal.popularItems.map((dishName, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 border border-stone-200/70 dark:border-stone-750 truncate max-w-full"
                      >
                        {dishName}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action CTA Row */}
                <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex items-center justify-between">
                  <span className={`text-[11px] font-black transition-colors ${
                    isSelected ? 'text-orange-600 dark:text-orange-400' : 'text-stone-700 dark:text-stone-300 group-hover:text-orange-600 dark:group-hover:text-orange-400'
                  }`}>
                    {isSelected ? '✓ Filter Applied' : 'Explore Dishes'}
                  </span>
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                    isSelected 
                      ? 'bg-orange-600 text-white' 
                      : 'bg-stone-100 dark:bg-stone-800 group-hover:bg-orange-100 dark:group-hover:bg-orange-950/60 text-stone-600 dark:text-stone-300 group-hover:text-orange-600 dark:group-hover:text-orange-400'
                  }`}>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
