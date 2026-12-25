import React from 'react';
import { Plus, Minus, Star, MapPin, ChefHat, Sparkles } from 'lucide-react';

export default function FoodCard({ 
  dish, 
  chef, 
  onAdd, 
  onRemove, 
  quantity = 0,
  onSelectChef,
  compact = false
}) {
  const isVeg = dish.isVeg !== undefined ? dish.isVeg : true;
  const kitchenName = dish.kitchenName || chef?.kitchenName || `${dish.chefHonorific || dish.chefName || chef?.name || "Home"}'s Kitchen`;
  const rating = dish.chefRating || chef?.rating || 4.8;
  const distance = dish.distanceText || (dish.distanceKm ? `${dish.distanceKm} km` : (chef?.distanceText || '1.8 km'));
  const locality = dish.chefLocality || chef?.locality || 'Neighborhood';

  return (
    <div className="bg-white dark:bg-stone-900 rounded-2xl overflow-hidden border border-stone-200/90 dark:border-stone-800 hover:border-amber-400/70 dark:hover:border-amber-500/50 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between group">
      
      {/* Top: Image Section */}
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 dark:bg-stone-800">
          <img 
            src={dish.imageUrl || "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&auto=format&fit=crop&q=80"} 
            alt={dish.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/10 pointer-events-none" />

          {/* Dietary Indicator (Veg / Non-Veg Standard FSSAI dot) */}
          <div className="absolute top-2.5 left-2.5 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md p-1 rounded shadow-sm border border-stone-200/50 dark:border-stone-700">
            <div className={`w-3 h-3 border-[1.5px] flex items-center justify-center rounded-sm ${isVeg ? 'border-emerald-600' : 'border-red-600'}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
            </div>
          </div>

          {/* Badges: Today's Special or Portions left */}
          <div className="absolute top-2.5 right-2.5 flex flex-col gap-1 items-end">
            {dish.isTodaySpecial && (
              <span className="bg-amber-600/95 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm backdrop-blur-md flex items-center gap-0.5">
                <Sparkles className="w-2.5 h-2.5 text-amber-200" /> Today's Pot
              </span>
            )}
            {dish.portionsLeft && dish.portionsLeft <= 4 && (
              <span className="bg-rose-600/90 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-sm backdrop-blur-md">
                Only {dish.portionsLeft} left
              </span>
            )}
          </div>

          {/* Distance overlay chip */}
          <div className="absolute bottom-2 left-2.5">
            <span className="inline-flex items-center gap-1 bg-black/65 backdrop-blur-md text-white text-[11px] font-medium px-2 py-0.5 rounded-md">
              <MapPin className="w-3 h-3 text-amber-400" />
              {distance}
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-3.5 pb-2">
          {/* Dish Name */}
          <h4 className="text-sm sm:text-base font-bold text-stone-900 dark:text-stone-100 line-clamp-1 group-hover:text-amber-700 dark:group-hover:text-amber-400 transition-colors">
            {dish.name}
          </h4>

          {/* Kitchen / Home Cook Name */}
          <button
            type="button"
            onClick={() => onSelectChef && onSelectChef(chef || { id: dish.chefId, name: dish.chefName, locality, kitchenName })}
            className="flex items-center gap-1.5 text-xs text-stone-600 dark:text-stone-400 hover:text-amber-600 dark:hover:text-amber-400 mt-1 transition-colors text-left group/k"
          >
            <ChefHat className="w-3.5 h-3.5 text-amber-600 dark:text-amber-500 shrink-0" />
            <span className="font-semibold truncate group-hover/k:underline">{kitchenName}</span>
          </button>

          {/* Rating and Locality Line */}
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400 mt-1.5 font-medium">
            <span className="flex items-center gap-0.5 text-stone-800 dark:text-stone-200 font-bold">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" />
              {rating}
            </span>
            <span className="text-stone-300 dark:text-stone-600">•</span>
            <span className="truncate">{locality}</span>
          </div>
        </div>
      </div>

      {/* Card Footer: Price & Add Button */}
      <div className="p-3.5 pt-2 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between mt-1">
        <div className="flex items-baseline gap-1">
          <span className="text-base sm:text-lg font-black text-stone-900 dark:text-white">
            ₹{Math.round(dish.price)}
          </span>
          <span className="text-[10px] text-stone-400 dark:text-stone-500 font-medium">/ pot</span>
        </div>

        {/* Quantity Controls / Add Button */}
        {quantity > 0 ? (
          <div className="flex items-center gap-1.5 bg-amber-600 text-white rounded-xl px-1.5 py-1 shadow-sm">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onRemove(dish);
              }}
              className="w-6 h-6 flex items-center justify-center rounded-lg bg-amber-700 hover:bg-amber-800 transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-4 text-center text-xs font-black">{quantity}</span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                onAdd(dish, chef);
              }}
              className="w-6 h-6 flex items-center justify-center rounded-lg bg-amber-700 hover:bg-amber-800 transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>
        ) : (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAdd(dish, chef);
            }}
            className="flex items-center justify-center gap-1 bg-amber-50 dark:bg-amber-950/60 hover:bg-amber-600 text-amber-800 dark:text-amber-300 hover:text-white border border-amber-300/80 dark:border-amber-800 hover:border-transparent px-3 py-1.5 rounded-xl text-xs font-bold transition-all duration-150 shadow-sm active:scale-95"
            aria-label={`Add ${dish.name} to cart`}
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Add</span>
          </button>
        )}
      </div>

    </div>
  );
}
