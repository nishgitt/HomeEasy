import React from 'react';
import { 
  Star, 
  MapPin, 
  Clock, 
  Sparkles, 
  ShieldCheck, 
  UtensilsCrossed, 
  ArrowRight,
  Flame,
  Leaf
} from 'lucide-react';

export default function ChefCard({ chef, onSelectChef, onQuickAddDish, dietaryFilter = 'all' }) {
  const availableItems = (chef.menuItems || []).filter(item => {
    if (dietaryFilter === 'veg') return item.isVeg;
    if (dietaryFilter === 'non-veg') return !item.isVeg;
    return true;
  });
  const previewItems = availableItems.length > 0 ? availableItems.slice(0, 2) : (chef.menuItems || []).slice(0, 2);

  return (
    <div className="bg-white dark:bg-stone-900 rounded-3xl overflow-hidden border border-stone-200/80 dark:border-stone-800 hover:border-orange-300 dark:hover:border-orange-500/60 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col group">
      
      {/* Cover Image & Badges */}
      <div className="relative h-44 sm:h-48 w-full overflow-hidden bg-stone-100 dark:bg-stone-800 cursor-pointer" onClick={() => onSelectChef(chef)}>
        <img 
          src={chef.coverUrl || "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&auto=format&fit=crop&q=80"} 
          alt={chef.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
        
        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          {chef.isVegetarianOnly && (
            <span className="bg-emerald-600/95 text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1 shadow-sm backdrop-blur-md">
              <Leaf className="w-3 h-3" /> Pure Veg Kitchen
            </span>
          )}
          {chef.isVerified && (
            <span className="bg-white/95 text-stone-800 text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 shadow-sm backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5 text-blue-600" /> Hygiene Verified
            </span>
          )}
        </div>

        {/* Rating & Delivery Floating Tag */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1 rounded-full border border-white/10">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>{chef.rating ? chef.rating.toFixed(1) : '4.9'}</span>
          <span className="text-white/60 font-normal">({chef.reviewCount || 40})</span>
        </div>

        {/* Chef Avatar & Name Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3">
          <img 
            src={chef.avatarUrl} 
            alt={chef.name}
            className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-md flex-shrink-0"
          />
          <div className="text-white min-w-0">
            <h3 className="text-lg font-black truncate leading-tight group-hover:text-orange-200 transition-colors">
              {chef.name}
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-stone-200 font-medium">
              <MapPin className="w-3 h-3 text-orange-400 flex-shrink-0" />
              <span className="truncate">{chef.locality}, {chef.city}</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-orange-300 font-semibold">
                <Clock className="w-3 h-3" /> {chef.deliveryTimeEstimate || '30-40m'}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        
        {/* Specialty Tag & Bio */}
        <div>
          <div className="inline-block bg-orange-50 dark:bg-orange-950/60 border border-orange-200/80 dark:border-orange-900/60 text-orange-800 dark:text-orange-300 text-[11px] font-bold px-2.5 py-1 rounded-lg mb-2">
            {chef.specialty}
          </div>
          <p className="text-xs text-stone-600 dark:text-stone-400 line-clamp-2 leading-relaxed">
            {chef.bio}
          </p>
        </div>

        {/* Signature Dishes Preview */}
        {previewItems.length > 0 && (
          <div className="mt-4 pt-3.5 border-t border-stone-100 dark:border-stone-800 space-y-2">
            <div className="text-[10px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider flex items-center justify-between">
              <span>Signature Dishes</span>
              <span>{chef.menuItems?.length || 0} items available</span>
            </div>
            
            <div className="space-y-1.5">
              {previewItems.map((item) => (
                <div 
                  key={item.id}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-orange-50/60 dark:hover:bg-stone-800/80 border border-transparent hover:border-orange-100 dark:hover:border-stone-700 transition-colors text-xs"
                >
                  <div className="flex items-center gap-2 min-w-0 pr-2">
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${item.isVeg ? 'bg-emerald-500' : 'bg-red-500'}`} />
                    <span className="font-semibold text-stone-800 dark:text-stone-200 truncate">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="font-black text-stone-900 dark:text-white">₹{Math.round(item.price)}</span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onQuickAddDish(item, chef);
                      }}
                      className="px-2 py-0.5 rounded-lg bg-orange-100 dark:bg-orange-950/80 hover:bg-orange-600 dark:hover:bg-orange-600 text-orange-800 dark:text-orange-300 hover:text-white font-bold text-[11px] transition-colors"
                      title="Add to order"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Button */}
        <div className="mt-4 pt-2">
          <button
            onClick={() => onSelectChef(chef)}
            className="w-full flex items-center justify-center gap-2 bg-[#142B21] hover:bg-[#1E3E30] dark:bg-emerald-800 dark:hover:bg-emerald-700 text-white py-2.5 px-4 rounded-2xl text-xs font-bold transition-all shadow-sm active:scale-98"
          >
            <span>About the Chef</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

    </div>
  );
}
