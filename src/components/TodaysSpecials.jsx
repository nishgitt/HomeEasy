import React from 'react';
import { Flame, Star, Clock, ChefHat, Plus, Minus, Check, MapPin } from 'lucide-react';

export default function TodaysSpecials({ 
  dishes = [], 
  chefs = [], 
  onAdd, 
  onRemove, 
  quantities = {}, 
  onSelectChef 
}) {
  // Filter dishes that are marked as today's special or top bestsellers
  const todaysSpecials = dishes.filter(d => d.isTodaySpecial || d.isBestseller).slice(0, 4);

  if (!todaysSpecials || todaysSpecials.length === 0) return null;

  return (
    <section className="py-12 sm:py-16 bg-gradient-to-b from-stone-900 via-stone-950 to-stone-900 text-white relative overflow-hidden">
      {/* Subtle warm backdrop glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-600/15 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold uppercase tracking-widest mb-3">
            <Flame className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            Today's Home Specials
          </div>
          
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white tracking-tight flex items-center justify-center gap-2 font-serif">
            <span>🔥</span> Only available today
          </h2>
          
          <p className="mt-2 text-sm sm:text-base text-stone-300 font-medium">
            Cooked in limited small-batch pots for today's meals. Once finished, they're gone until the next batch.
          </p>
        </div>

        {/* Specials Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {todaysSpecials.map((dish) => {
            const parentChef = chefs.find(c => c.id === dish.chefId);
            const kitchenName = dish.kitchenName || parentChef?.kitchenName || `${dish.chefHonorific || parentChef?.honorific || "Home"}'s Kitchen`;
            const portionsLeft = dish.portionsLeft || parentChef?.portionsLeftToday || 3;
            const quantity = quantities[dish.id] || 0;
            const distance = dish.distanceText || (parentChef?.distanceText || "1.8 km away");

            return (
              <div 
                key={dish.id}
                className="bg-stone-800/80 rounded-3xl overflow-hidden border border-stone-700/80 hover:border-amber-500/60 shadow-xl transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  {/* Dish Image */}
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-900">
                    <img 
                      src={dish.imageUrl || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80"} 
                      alt={dish.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30" />

                    {/* Portions countdown badge */}
                    <div className="absolute top-3 left-3">
                      <span className="inline-flex items-center gap-1 bg-red-600/90 backdrop-blur-md text-white text-[11px] font-bold px-2.5 py-1 rounded-full shadow-md animate-pulse">
                        <Flame className="w-3 h-3 fill-white" />
                        Only {portionsLeft} portions left today!
                      </span>
                    </div>

                    {/* Distance badge */}
                    <div className="absolute bottom-2.5 right-3">
                      <span className="inline-flex items-center gap-1 bg-black/60 backdrop-blur-md text-stone-200 text-[11px] font-medium px-2 py-0.5 rounded-md">
                        <MapPin className="w-3 h-3 text-amber-400" />
                        {distance}
                      </span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 sm:p-5">
                    {/* Dish Name */}
                    <h3 className="text-base sm:text-lg font-bold text-white line-clamp-1 group-hover:text-amber-400 transition-colors">
                      {dish.name}
                    </h3>

                    {/* Kitchen Name */}
                    <button
                      type="button"
                      onClick={() => onSelectChef && onSelectChef(parentChef || { id: dish.chefId, name: dish.chefName, kitchenName })}
                      className="flex items-center gap-1.5 text-xs text-amber-400/90 hover:text-amber-300 font-semibold mt-1 transition-colors text-left group/k"
                    >
                      <ChefHat className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="truncate group-hover/k:underline">By {kitchenName}</span>
                    </button>

                    {/* Rating & Portion indicator */}
                    <div className="flex items-center gap-2 text-xs text-stone-300 mt-2 font-medium">
                      <span className="flex items-center gap-0.5 font-bold text-white">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        {dish.chefRating || 4.8}
                      </span>
                      <span className="text-stone-500">•</span>
                      <span className="text-stone-300 truncate">{dish.chefLocality || "Neighborhood"}</span>
                    </div>

                    {/* Short description */}
                    <p className="text-xs text-stone-400 mt-2 line-clamp-2 leading-relaxed">
                      {dish.description}
                    </p>
                  </div>
                </div>

                {/* Footer with Price and Add to Bag */}
                <div className="p-4 sm:p-5 pt-0 border-t border-stone-700/60 mt-2 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider block">Today's Price</span>
                    <span className="text-lg font-black text-white">
                      ₹{Math.round(dish.price)}
                    </span>
                  </div>

                  {quantity > 0 ? (
                    <div className="flex items-center gap-2 bg-amber-500 text-stone-950 font-black rounded-xl px-2 py-1 shadow-md">
                      <button
                        onClick={() => onRemove(dish)}
                        className="w-6 h-6 flex items-center justify-center rounded-lg bg-amber-600 hover:bg-amber-700 text-white transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-4 text-center text-xs font-black">{quantity}</span>
                      <button
                        onClick={() => onAdd(dish, parentChef)}
                        className="w-6 h-6 flex items-center justify-center rounded-lg bg-amber-600 hover:bg-amber-700 text-white transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => onAdd(dish, parentChef)}
                      className="flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 font-black px-4 py-2 rounded-xl text-xs shadow-md shadow-amber-500/20 active:scale-95 transition-all duration-150"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[3]" />
                      <span>Add to Bag</span>
                    </button>
                  )}
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
