import React from 'react';
import { 
  Plus, 
  Minus, 
  Flame, 
  Clock, 
  Users, 
  Sparkles, 
  MapPin, 
  ChefHat 
} from 'lucide-react';

export default function DishCard({ 
  dish, 
  chef, 
  onAdd, 
  onRemove, 
  quantity = 0,
  onSelectChef
}) {
  const isVeg = dish.isVeg !== undefined ? dish.isVeg : true;
  const chefName = dish.chefName || chef?.name || "Local Home Chef";
  const chefLocality = dish.chefLocality || chef?.locality || "Neighborhood";

  return (
    <div className="bg-white dark:bg-stone-900 rounded-3xl overflow-hidden border border-stone-200/80 dark:border-stone-800 hover:border-orange-300 dark:hover:border-orange-500/60 shadow-sm hover:shadow-lg transition-all duration-200 flex flex-col justify-between group">
      
      <div>
        {/* Dish Image Container */}
        <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-stone-100 dark:bg-stone-800">
          <img 
            src={dish.imageUrl || "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&auto=format&fit=crop&q=80"} 
            alt={dish.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

          {/* Dietary Badge (Veg / Non-Veg Standard Icon) */}
          <div className="absolute top-3 left-3 bg-white/95 dark:bg-stone-900/95 backdrop-blur-md p-1.5 rounded-lg shadow-sm border border-black/5 dark:border-white/10">
            <div className={`w-3.5 h-3.5 border-2 flex items-center justify-center ${isVeg ? 'border-emerald-600' : 'border-red-600'}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${isVeg ? 'bg-emerald-600' : 'bg-red-600'}`} />
            </div>
          </div>

          {/* Tags (Bestseller / Spicy) */}
          <div className="absolute top-3 right-3 flex items-center gap-1.5">
            {dish.isBestseller && (
              <span className="bg-amber-500/95 text-white text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm backdrop-blur-md">
                <Sparkles className="w-3 h-3" /> BESTSELLER
              </span>
            )}
            {dish.isSpicy && (
              <span className="bg-red-600/95 text-white text-[10px] font-black px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm backdrop-blur-md">
                <Flame className="w-3 h-3" /> SPICY
              </span>
            )}
          </div>

          {/* Prep time & Portion badge */}
          <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-[11px] text-white/90 font-medium">
            <span className="flex items-center gap-1 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-md">
              <Clock className="w-3 h-3 text-orange-400" />
              {dish.prepTime || '20m prep'}
            </span>
            {dish.portionSize && (
              <span className="flex items-center gap-1 bg-black/50 backdrop-blur-md px-2 py-0.5 rounded-md">
                <Users className="w-3 h-3 text-amber-400" />
                {dish.portionSize}
              </span>
            )}
          </div>

        </div>

        {/* Details Content */}
        <div className="p-4">
          
          {/* Chef Attribution Link */}
          {(dish.chefId || chef) && (
            <button
              onClick={() => onSelectChef && onSelectChef(chef || { id: dish.chefId, name: chefName, locality: chefLocality })}
              className="flex items-center gap-1.5 text-[11px] font-bold text-orange-700 dark:text-orange-400 hover:text-orange-900 dark:hover:text-orange-300 mb-1.5 transition-colors group/chef"
            >
              <ChefHat className="w-3.5 h-3.5 text-orange-600 dark:text-orange-500" />
              <span className="truncate group-hover/chef:underline">{chefName}</span>
              <span className="text-stone-300 dark:text-stone-600">•</span>
              <span className="text-stone-500 dark:text-stone-400 font-normal">{chefLocality}</span>
            </button>
          )}

          {/* Dish Title */}
          <h4 className="text-base font-black text-stone-900 dark:text-white leading-snug group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
            {dish.name}
          </h4>

          {/* Dish Description */}
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-1 line-clamp-2 leading-relaxed font-normal">
            {dish.description}
          </p>

          {/* Dietary Tags (e.g., Gluten-Free, Keto) */}
          {dish.dietaryTags && (
            <div className="mt-2.5 flex flex-wrap gap-1">
              {dish.dietaryTags.split(',').map((tag, idx) => (
                <span 
                  key={idx}
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 border border-stone-200/60 dark:border-stone-700"
                >
                  {tag.trim()}
                </span>
              ))}
            </div>
          )}

        </div>
      </div>

      {/* Footer: Price & Add Button */}
      <div className="p-4 pt-0 border-t border-stone-100 dark:border-stone-800 mt-2 flex items-center justify-between">
        
        <div>
          <div className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider">Price</div>
          <div className="text-lg font-black text-stone-900 dark:text-white">
            ₹{Math.round(dish.price)}
          </div>
        </div>

        {/* Quantity Controls */}
        {quantity > 0 ? (
          <div className="flex items-center gap-2 bg-orange-600 text-white rounded-2xl px-2 py-1 shadow-md shadow-orange-600/20">
            <button
              onClick={() => onRemove(dish)}
              className="w-7 h-7 flex items-center justify-center rounded-xl bg-orange-700 hover:bg-orange-800 transition-colors"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="w-5 text-center text-sm font-black">{quantity}</span>
            <button
              onClick={() => onAdd(dish, chef)}
              className="w-7 h-7 flex items-center justify-center rounded-xl bg-orange-700 hover:bg-orange-800 transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => onAdd(dish, chef)}
            className="flex items-center gap-1.5 bg-orange-50 dark:bg-orange-950/80 hover:bg-orange-600 text-orange-700 dark:text-orange-300 hover:text-white border border-orange-200 dark:border-orange-900 hover:border-transparent px-4 py-2 rounded-2xl text-xs font-black transition-all duration-150 shadow-sm active:scale-95"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        )}

      </div>

    </div>
  );
}
