import React from 'react';
import { 
  Sparkles, 
  ChefHat, 
  ShieldCheck, 
  Clock, 
  Flame, 
  Search, 
  Heart, 
  Award, 
  ArrowRight,
  Utensils,
  Leaf,
  CheckCircle2,
  Soup
} from 'lucide-react';

const QUICK_TAGS = [
  { label: '🌿 Gongura Mamsam', search: 'Gongura' },
  { label: '🍗 Natu Kodi Pulusu', search: 'Natu Kodi' },
  { label: '🥞 Pesarattu Upma', search: 'Pesarattu' },
  { label: '🥘 Gutti Vankaya Kura', search: 'Vankaya' },
  { label: '🦐 Royyala Vepudu', search: 'Royyala' },
  { label: '🍲 Nellore Chepala Pulusu', search: 'Chepala' },
  { label: '🍚 Ulava Charu & Cream', search: 'Ulava Charu' },
  { label: '🫓 Pootharekulu & Kaja', search: 'Pootharekulu' },
  { label: '🥟 Ghee Podi Thatte Idli', search: 'Thatte Idli' }
];

export default function CookedHero({ onTagClick, onExploreAll, activeCategory, onSelectCategory }) {
  const categories = [
    { id: 'all', label: 'All Kitchens', emoji: '🍽️' },
    { id: 'breakfast', label: 'Tiffins & Podi', emoji: '🥞' },
    { id: 'biryani', label: 'Biryani & Slow Roasts', emoji: '🥘' },
    { id: 'regional', label: 'Heirloom Regional', emoji: '🍲' },
    { id: 'healthy', label: 'Macro & Pure Veg', emoji: '🥗' },
    { id: 'desserts', label: 'Patisserie & Mithai', emoji: '🧁' },
  ];

  const scrollToDiscovery = () => {
    const el = document.getElementById('discovery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative overflow-hidden pt-6 sm:pt-10 pb-12 sm:pb-16 bg-[#FAF7F2] dark:bg-[#0E0D0B] transition-colors">
      
      {/* Decorative Warm Saffron & Terracotta Ambient Glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[520px] pointer-events-none overflow-hidden -z-10">
        <div className="absolute -top-24 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-amber-400/20 via-orange-500/15 to-red-500/10 dark:from-amber-600/10 dark:via-orange-600/10 dark:to-transparent rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-gradient-to-br from-red-500/15 via-amber-400/20 to-orange-400/15 dark:from-red-900/10 dark:via-amber-800/10 rounded-full blur-3xl" />
        <div className="absolute top-8 left-1/2 -translate-x-1/2 w-[720px] h-[720px] border border-orange-300/20 dark:border-orange-900/20 rounded-full pointer-events-none" />
        <div className="absolute top-24 left-1/2 -translate-x-1/2 w-[540px] h-[540px] border border-dashed border-amber-300/25 dark:border-amber-900/20 rounded-full pointer-events-none" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Hero Header */}
        <div className="text-center max-w-4xl mx-auto space-y-6">
          
          {/* Authentic Indian Heritage Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#F3ECE1] dark:bg-stone-900/90 border border-orange-300/60 dark:border-stone-800 shadow-sm text-xs font-semibold text-orange-950 dark:text-orange-200 transition-colors">
            <span className="text-base">🪔</span>
            <span className="text-orange-700 dark:text-orange-400 font-bold uppercase tracking-wider text-[11px] font-sans">
              Pure Home-Cooked Food
            </span>
            <span className="text-stone-300 dark:text-stone-700">•</span>
            <span className="text-stone-700 dark:text-stone-300 font-medium">Authentic Home Cooks</span>
            <span className="text-stone-300 dark:text-stone-700">•</span>
            <span className="text-emerald-700 dark:text-emerald-400 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5" /> 100% Handcrafted
            </span>
          </div>

          {/* MAIN PROMINENT FOOD-THEMED TELUGU HEADLINE */}
          <div className="relative py-2 space-y-2">
            
            {/* Steaming Aroma Flourish */}
            <div className="flex items-center justify-center gap-2 text-orange-600 dark:text-orange-400 text-sm font-semibold tracking-widest uppercase">
              <span className="h-[1px] w-12 bg-gradient-to-r from-transparent to-orange-400" />
              <span className="flex items-center gap-1.5 font-sans">
                <span>♨️</span>
                <span className="tracking-wider text-xs sm:text-sm font-bold">Made With Heirloom Recipes</span>
                <span>♨️</span>
              </span>
              <span className="h-[1px] w-12 bg-gradient-to-l from-transparent to-orange-400" />
            </div>

            {/* THE HEADLINE: "మీ ఇంట మా ఇంటి వంట" in sculpted food-styled font */}
            <h1 className="font-telugu-food text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-normal leading-[1.15] select-none">
              <span className="bg-gradient-to-r from-red-700 via-orange-600 to-amber-600 dark:from-red-400 dark:via-orange-300 dark:to-amber-300 bg-clip-text text-transparent filter drop-shadow-[0_2px_12px_rgba(234,88,12,0.25)] inline-block hover:scale-[1.01] transition-transform duration-300">
                “మీ ఇంట మా ఇంటి వంట”
              </span>
            </h1>

            {/* Transliteration & English Sub-headline */}
            <div className="space-y-1">
              <div className="text-sm sm:text-base font-bold text-stone-800 dark:text-stone-200 tracking-wide font-sans">
                <span className="text-orange-700 dark:text-orange-400 font-semibold italic">In Your Home, Our Home-Cooked Food</span> — Authentic Neighborhood Kitchens
              </div>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 max-w-2xl mx-auto leading-relaxed font-normal font-sans">
                Discover verified artisanal home cooks across your neighborhood. Prepared in small batches with stone-ground spices, cold-pressed oils, and generational love.
              </p>
            </div>

          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={scrollToDiscovery}
              className="flex items-center gap-2.5 bg-gradient-to-r from-orange-600 via-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white font-bold px-6 py-3.5 rounded-2xl text-xs sm:text-sm shadow-lg shadow-orange-600/30 hover:shadow-orange-600/40 transition-all transform active:scale-95 font-sans"
            >
              <ChefHat className="w-4 h-4" />
              <span>Explore Home Kitchens</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                onExploreAll();
                scrollToDiscovery();
              }}
              className="flex items-center gap-2 bg-white dark:bg-stone-900 hover:bg-orange-50 dark:hover:bg-stone-800 text-stone-800 dark:text-stone-200 font-bold px-5 py-3.5 rounded-2xl text-xs sm:text-sm border border-stone-300/80 dark:border-stone-700 shadow-sm transition-all active:scale-95 font-sans"
            >
              <span>View Today's Fresh Dishes</span>
            </button>
          </div>

          {/* Quick Heritage Dish Search Chips */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs font-bold text-stone-500 dark:text-stone-400 mr-1 flex items-center gap-1 font-sans">
              <Flame className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" /> 
              <span>Popular Telugu Dishes:</span>
            </span>
            {QUICK_TAGS.map((tag) => (
              <button
                key={tag.search}
                onClick={() => {
                  onTagClick(tag.search);
                  scrollToDiscovery();
                }}
                className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/90 dark:bg-stone-900/90 hover:bg-orange-100/80 dark:hover:bg-orange-950/60 text-stone-800 dark:text-stone-200 hover:text-orange-800 dark:hover:text-orange-300 border border-stone-200 dark:border-stone-800 hover:border-orange-300 dark:hover:border-orange-800 shadow-sm transition-all duration-150 active:scale-95 font-sans"
              >
                {tag.label}
              </button>
            ))}
          </div>

        </div>

        {/* 3-Card Visual Indian Food Showcase (ALL ENGLISH) */}
        <div className="mt-12 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          
          {/* Showcase Card 1: Real Handcrafted Home Cooking */}
          <div 
            onClick={() => {
              onTagClick('Gongura');
              scrollToDiscovery();
            }}
            className="group relative rounded-3xl overflow-hidden border border-stone-200/80 dark:border-stone-800 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer bg-stone-900 aspect-[16/10] sm:aspect-[4/3]"
          >
            <img 
              src="/assets/cooking_handicraft.jpg" 
              alt="Handcrafted Indian Home Cooking"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
            <div className="absolute top-3 left-3 bg-orange-600/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm font-sans">
              Handmade & Stuffed
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white space-y-1 font-sans">
              <h3 className="text-lg font-bold leading-snug group-hover:text-orange-200 transition-colors">
                Handmade Curries & Stuffed Specialties
              </h3>
              <p className="text-xs text-stone-300 line-clamp-1">
                Hand-pounded spices, fresh garden vegetables, cold-pressed oils.
              </p>
            </div>
          </div>

          {/* Showcase Card 2: Authentic Mother's Home Kitchen */}
          <div 
            onClick={() => {
              onTagClick('Natu Kodi');
              scrollToDiscovery();
            }}
            className="group relative rounded-3xl overflow-hidden border border-stone-200/80 dark:border-stone-800 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer bg-stone-900 aspect-[16/10] sm:aspect-[4/3]"
          >
            <img 
              src="/assets/chef_lakshmi.jpg" 
              alt="Authentic Indian Home Kitchen"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
            <div className="absolute top-3 left-3 bg-emerald-700/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm font-sans">
              Home Kitchen
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white space-y-1 font-sans">
              <h3 className="text-lg font-bold leading-snug group-hover:text-orange-200 transition-colors">
                Real Home Cooking & Kadai Simmered Curries
              </h3>
              <p className="text-xs text-stone-300 line-clamp-1">
                Cooked on domestic gas stoves with authentic steel spice dabbas.
              </p>
            </div>
          </div>

          {/* Showcase Card 3: Traditional Indian Mother Cooking */}
          <div 
            onClick={() => {
              onTagClick('Biryani');
              scrollToDiscovery();
            }}
            className="group relative rounded-3xl overflow-hidden border border-stone-200/80 dark:border-stone-800 shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer bg-stone-900 aspect-[16/10] sm:aspect-[4/3]"
          >
            <img 
              src="/assets/chef_mother_saree.jpg" 
              alt="Traditional Indian Home Recipes"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
            <div className="absolute top-3 left-3 bg-amber-700/90 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider backdrop-blur-sm font-sans">
              Heirloom Recipes
            </div>
            <div className="absolute bottom-4 left-4 right-4 text-white space-y-1 font-sans">
              <h3 className="text-lg font-bold leading-snug group-hover:text-orange-200 transition-colors">
                Authentic Family Feasts & Pressure Cooker Comfort
              </h3>
              <p className="text-xs text-stone-300 line-clamp-1">
                Pure desi ghee, rich gravies, made with grandmother's love.
              </p>
            </div>
          </div>

        </div>

        {/* 4 Traditional Indian Food Pillars (ALL ENGLISH) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mt-10 max-w-5xl mx-auto">
          
          <div className="bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm p-4 rounded-2xl border border-orange-200/70 dark:border-stone-800 shadow-sm hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-orange-100 dark:bg-orange-950/60 flex items-center justify-center text-orange-700 dark:text-orange-400 mb-2.5 text-lg">
              🪨
            </div>
            <h4 className="text-xs font-bold text-stone-900 dark:text-white font-sans">Stone-Ground Spices</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 leading-normal font-sans">
              Freshly hand-ground whole spices daily preserving aromatic volatile oils.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm p-4 rounded-2xl border border-orange-200/70 dark:border-stone-800 shadow-sm hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/60 flex items-center justify-center text-amber-700 dark:text-amber-400 mb-2.5 text-lg">
              🏺
            </div>
            <h4 className="text-xs font-bold text-stone-900 dark:text-white font-sans">Clay Pot Slow Cooking</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 leading-normal font-sans">
              Slow simmered in natural clay pots and heavy brass handis for deep flavor.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm p-4 rounded-2xl border border-orange-200/70 dark:border-stone-800 shadow-sm hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 flex items-center justify-center text-emerald-700 dark:text-emerald-400 mb-2.5 text-lg">
              🌿
            </div>
            <h4 className="text-xs font-bold text-stone-900 dark:text-white font-sans">Zero Chemicals & Dyes</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 leading-normal font-sans">
              100% natural. No MSG, synthetic colors, or frozen packaged gravies.
            </p>
          </div>

          <div className="bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm p-4 rounded-2xl border border-orange-200/70 dark:border-stone-800 shadow-sm hover:shadow-md transition-all">
            <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/60 flex items-center justify-center text-rose-700 dark:text-rose-400 mb-2.5 text-lg">
              👩‍🍳
            </div>
            <h4 className="text-xs font-bold text-stone-900 dark:text-white font-sans">Verified Local Home Chefs</h4>
            <p className="text-[11px] text-stone-500 dark:text-stone-400 mt-0.5 leading-normal font-sans">
              Inspected local home cooks preparing wholesome honest meals for your family.
            </p>
          </div>

        </div>

        {/* Category Filter Pills Carousel (ALL ENGLISH) */}
        <div className="mt-10 pt-4 border-t border-stone-200/70 dark:border-stone-800">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    onSelectCategory(cat.id);
                    scrollToDiscovery();
                  }}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-200 font-sans ${
                    isActive 
                      ? 'bg-orange-600 text-white shadow-md' 
                      : 'bg-white dark:bg-stone-900 text-stone-700 dark:text-stone-300 hover:bg-orange-50 dark:hover:bg-stone-800 border border-stone-200 dark:border-stone-800 hover:border-orange-300 dark:hover:border-stone-700 shadow-sm'
                  }`}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
