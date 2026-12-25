import React from 'react';
import { Star, MapPin, Coffee, ArrowRight, Sparkles, Clock, Utensils } from 'lucide-react';

export default function Hero({ onOpenReservation }) {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      
      {/* Hero Background Image with Subtle Vignette & Warm Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=85"
          alt="Autumn Leaf Cafe Interior"
          className="w-full h-full object-cover object-center transform scale-105 animate-pulse-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-espresso-900/90 via-espresso-900/70 to-espresso-900/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream-50 via-transparent to-espresso-900/40" />
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-cream-50">
        <div className="grid md:grid-cols-12 gap-8 items-center">
          
          <div className="md:col-span-8 lg:col-span-7 space-y-6">
            
            {/* Rating & Location Badge */}
            <div className="inline-flex items-center gap-3 bg-cream-50/15 backdrop-blur-md px-4 py-2 rounded-full border border-cream-50/20 text-xs sm:text-sm font-medium tracking-wide">
              <span className="flex items-center gap-1 text-amber-400 font-semibold">
                <Star className="w-4 h-4 fill-amber-400" />
                4.6 (43+ Reviews)
              </span>
              <span className="w-1 h-1 rounded-full bg-cream-50/40" />
              <span className="flex items-center gap-1 text-cream-100">
                <MapPin className="w-3.5 h-3.5 text-terracotta-400" />
                Thukkuguda, Telangana
              </span>
            </div>

            {/* Main Headline */}
            <div className="space-y-3">
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-cream-50">
                Freshly Brewed, <br />
                <span className="italic font-normal text-terracotta-300">Locally Loved.</span>
              </h1>
              <p className="text-base sm:text-lg text-cream-100/90 max-w-xl font-light leading-relaxed">
                Step into <span className="font-semibold text-cream-50">Autumn Leaf Café</span>—a tranquil garden haven serving single-origin artisanal brews, hand-laminated pastries, and freshly fermented sourdough.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="pt-2 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 px-7 py-3.5 rounded-full font-medium shadow-warm hover:shadow-warm-hover transition-all flex items-center gap-2 text-sm sm:text-base group"
              >
                <Coffee className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                <span>View Menu</span>
              </a>
              <button
                onClick={onOpenReservation}
                className="bg-cream-50/15 hover:bg-cream-50/25 text-cream-50 border border-cream-50/30 backdrop-blur-md px-7 py-3.5 rounded-full font-medium transition-all flex items-center gap-2 text-sm sm:text-base"
              >
                <Utensils className="w-4 h-4 text-terracotta-300" />
                <span>Book a Table</span>
              </button>
            </div>

            {/* Feature Highlights Strip */}
            <div className="pt-8 border-t border-cream-50/15 grid grid-cols-3 gap-4 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-sage-500/30 flex items-center justify-center text-sage-300">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-cream-50">Artisanal Sourdough</p>
                  <p className="text-cream-200/70 text-[11px]">Baked Fresh Daily</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-terracotta-500/30 flex items-center justify-center text-terracotta-300">
                  <Coffee className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-cream-50">Single Origin</p>
                  <p className="text-cream-200/70 text-[11px]">Ethically Sourced</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-cream-50/20 flex items-center justify-center text-amber-300">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-semibold text-cream-50">Garden Dining</p>
                  <p className="text-cream-200/70 text-[11px]">Open 8 AM - 10 PM</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Floating Card Preview */}
          <div className="hidden lg:block lg:col-span-5 relative">
            <div className="glass-card p-6 rounded-3xl text-espresso-800 space-y-4 shadow-2xl relative z-10 transform rotate-1 hover:rotate-0 transition-transform duration-500">
              <div className="relative h-48 rounded-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80"
                  alt="Avocado Sourdough Toast"
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 right-3 bg-terracotta-500 text-cream-50 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Guest Favorite
                </span>
              </div>
              <div>
                <div className="flex justify-between items-baseline">
                  <h3 className="font-serif text-xl font-bold">Truffled Avocado Toast</h3>
                  <span className="font-bold text-terracotta-600 text-lg">₹420</span>
                </div>
                <p className="text-xs text-espresso-600 mt-1 font-light">
                  Smashed Hass avocado on naturally fermented 48h sourdough, cherry tomatoes & feta.
                </p>
              </div>
              <div className="pt-2 flex items-center justify-between text-xs text-espresso-500 border-t border-sand-200">
                <span className="flex items-center gap-1">🌿 100% Organic Ingredients</span>
                <a href="#menu" className="font-semibold text-terracotta-600 hover:underline flex items-center gap-1">
                  Order Now <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
}
