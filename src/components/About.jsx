import React from 'react';
import { Leaf, Award, Heart, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-sand-100/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-12 gap-12 items-center">

          {/* Left Collage Images */}
          <div className="md:col-span-6 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-warm">
              <img
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
                alt="Autumn Leaf Cafe Courtyard"
                className="w-full h-[400px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Secondary Floating Image */}
            <div className="absolute -bottom-8 -right-4 sm:right-6 w-48 sm:w-64 z-20 rounded-2xl overflow-hidden border-4 border-cream-50 shadow-2xl hidden sm:block">
              <img
                src="https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&w=500&q=80"
                alt="Artisanal Sourdough Baking"
                className="w-full h-40 object-cover"
              />
            </div>
            {/* Experience Pill */}
            <div className="absolute top-6 left-6 z-20 bg-espresso-800 text-cream-50 px-4 py-3 rounded-2xl shadow-xl flex items-center gap-3">
              <span className="font-serif text-3xl font-bold text-terracotta-400">Est.</span>
              <div>
                <p className="font-serif text-xl font-bold leading-none">2021</p>
                <p className="text-[11px] text-cream-200 uppercase tracking-widest mt-0.5">Thukkuguda</p>
              </div>
            </div>
          </div>

          {/* Right Text Content */}
          <div className="md:col-span-6 space-y-6">
            <div className="space-y-2">
              <span className="text-xs uppercase tracking-widest font-bold text-terracotta-600 bg-terracotta-50 px-3 py-1 rounded-full inline-block border border-terracotta-200">
                Our Story & Philosophy
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-espresso-800 leading-tight">
                A Peaceful Haven Brewed with Passion & Purpose
              </h2>
            </div>

            <p className="text-espresso-600 font-light text-base sm:text-lg leading-relaxed">
              Nestled away from the city hustle in <span className="font-semibold text-espresso-800">Thukkuguda, Telangana</span>, Autumn Leaf Café was born from a simple passion: creating a serene neighborhood space where handcrafted coffee, artisanal sourdough, and lush greenery meet.
            </p>

            <p className="text-espresso-600 font-light text-sm sm:text-base leading-relaxed">
              Every bean is sourced directly from ethical shade-grown estates, while our head baker ferments sourdough for 48 hours to achieve the perfect crackly crust and chewy center. Whether you are driving down for a weekend breakfast or unwinding with a book in our garden courtyard, every visit feels like coming home.
            </p>

            {/* Philosophy Grid */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-sand-200">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-sage-100 text-sage-600 flex items-center justify-center shrink-0 mt-1">
                  <Leaf className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-espresso-800 text-sm">Farm to Table</h4>
                  <p className="text-xs text-espresso-500 font-light mt-0.5">100% locally sourced organic produce.</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-terracotta-100 text-terracotta-600 flex items-center justify-center shrink-0 mt-1">
                  <Award className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-espresso-800 text-sm">Craft Roastery</h4>
                  <p className="text-xs text-espresso-500 font-light mt-0.5">Small-batch roasted micro-lots.</p>
                </div>
              </div>
            </div>

            {/* Value checklist */}
            <div className="space-y-2 pt-2 text-sm text-espresso-700">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0" />
                <span>Spacious garden seating surrounded by lush native foliage</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-terracotta-500 shrink-0" />
                <span>Warm hospitality where customer feedback is actively listened to</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
