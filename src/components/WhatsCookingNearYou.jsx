import React, { useState, useMemo } from 'react';
import { Flame, MapPin, Navigation, Compass } from 'lucide-react';
import FoodCard from './FoodCard';

export default function WhatsCookingNearYou({ 
  dishes = [], 
  chefs = [], 
  onAdd, 
  onRemove, 
  quantities = {}, 
  onSelectChef 
}) {
  const [selectedLocality, setSelectedLocality] = useState('All');

  // Extract unique localities from chefs/dishes
  const localities = useMemo(() => {
    const set = new Set();
    chefs.forEach(c => {
      if (c.locality) set.add(c.locality);
    });
    dishes.forEach(d => {
      if (d.chefLocality) set.add(d.chefLocality);
    });
    return ['All', ...Array.from(set)];
  }, [chefs, dishes]);

  // Filter and sort dishes by locality and distance
  const nearbyDishes = useMemo(() => {
    let filtered = dishes.filter(dish => {
      if (selectedLocality === 'All') return true;
      return (dish.chefLocality || '').toLowerCase() === selectedLocality.toLowerCase();
    });

    // Sort by distance (closest first)
    return filtered.sort((a, b) => {
      const distA = a.distanceKm || 2.0;
      const distB = b.distanceKm || 2.0;
      return distA - distB;
    });
  }, [dishes, selectedLocality]);

  return (
    <section className="py-12 sm:py-16 bg-white dark:bg-stone-900/60 border-t border-b border-stone-200/70 dark:border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header with Title and Locality Selector */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100/80 dark:bg-orange-950/60 border border-orange-300/60 dark:border-orange-800/80 text-orange-800 dark:text-orange-300 text-xs font-bold uppercase tracking-wider mb-2.5">
              <Navigation className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
              Hyperlocal Neighborhood Kitchens
            </div>
            
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-stone-900 dark:text-stone-100 tracking-tight flex items-center gap-2">
              <span>🔥</span> Fresh Around You
            </h2>
            
            <p className="mt-1 text-sm sm:text-base text-stone-600 dark:text-stone-300 font-medium">
              Authentic home meals cooked within 4 kilometers of your doorstep.
            </p>
          </div>

          {/* Locality Switcher Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none max-w-full">
            {localities.map((loc) => {
              const isActive = selectedLocality.toLowerCase() === loc.toLowerCase();
              return (
                <button
                  key={loc}
                  onClick={() => setSelectedLocality(loc)}
                  className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all duration-150 flex items-center gap-1.5 shrink-0 ${
                    isActive
                      ? 'bg-amber-600 text-white shadow-md shadow-amber-600/20 scale-102'
                      : 'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-700'
                  }`}
                >
                  <MapPin className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-stone-400'}`} />
                  {loc === 'All' ? 'All Localities' : loc}
                </button>
              );
            })}
          </div>
        </div>

        {/* Locality Status Bar */}
        <div className="flex items-center justify-between bg-amber-50/60 dark:bg-stone-800/50 rounded-xl px-4 py-2.5 border border-amber-200/50 dark:border-stone-700/60 mb-8 text-xs font-semibold text-amber-900 dark:text-amber-200">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Showing kitchens active in: <strong>{selectedLocality === 'All' ? 'All Neighborhoods' : selectedLocality}</strong>
          </span>
          <span className="text-stone-500 dark:text-stone-400 font-medium">
            {nearbyDishes.length} dishes ready to simmer
          </span>
        </div>

        {/* Compact Food Cards Grid */}
        {nearbyDishes.length > 0 ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {nearbyDishes.slice(0, 8).map((dish) => {
              const parentChef = chefs.find(c => c.id === dish.chefId);
              return (
                <FoodCard
                  key={dish.id}
                  dish={dish}
                  chef={parentChef}
                  quantity={quantities[dish.id] || 0}
                  onAdd={onAdd}
                  onRemove={onRemove}
                  onSelectChef={onSelectChef}
                />
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12 bg-stone-50 dark:bg-stone-800/30 rounded-2xl border border-dashed border-stone-300 dark:border-stone-700">
            <Compass className="w-8 h-8 text-stone-400 mx-auto mb-2" />
            <p className="text-sm font-bold text-stone-700 dark:text-stone-300">
              No kitchens currently active in {selectedLocality}
            </p>
            <p className="text-xs text-stone-500 mt-1">
              Select another locality above or view all neighborhood kitchens.
            </p>
          </div>
        )}

      </div>
    </section>
  );
}
