import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/testimonialsData';
import { Star, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="testimonials" className="py-20 bg-cream-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 bg-amber-50 text-amber-800 border border-amber-200 px-4 py-1.5 rounded-full text-xs font-semibold">
            <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
            <span>4.6 Rating from 43+ Google Reviews</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-espresso-800">
            Loved by Guests & Coffee Lovers
          </h2>
          <p className="text-espresso-600 font-light text-base">
            Read what local guides and coffee enthusiasts say about their visits to Autumn Leaf Café.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative">
          
          <div className="bg-white rounded-3xl p-8 sm:p-12 border border-sand-200 shadow-warm relative">
            <Quote className="w-12 h-12 text-terracotta-200 absolute top-6 right-8 opacity-60" />
            
            <div className="space-y-6">
              {/* Star Rating */}
              <div className="flex items-center gap-1">
                {[...Array(TESTIMONIALS[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
                <span className="ml-2 text-xs font-bold text-espresso-500 bg-sand-100 px-2.5 py-0.5 rounded-md">
                  {TESTIMONIALS[currentIndex].date}
                </span>
              </div>

              {/* Review Highlight Badge */}
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-terracotta-600 bg-terracotta-50 px-3 py-1 rounded-full">
                "{TESTIMONIALS[currentIndex].highlight}"
              </span>

              {/* Review Text */}
              <p className="font-serif text-lg sm:text-2xl text-espresso-800 italic leading-relaxed font-normal">
                "{TESTIMONIALS[currentIndex].comment}"
              </p>

              {/* User Bio */}
              <div className="flex items-center gap-4 pt-4 border-t border-sand-100">
                <img
                  src={TESTIMONIALS[currentIndex].avatar}
                  alt={TESTIMONIALS[currentIndex].name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-terracotta-400"
                />
                <div>
                  <h4 className="font-bold text-espresso-900 text-base flex items-center gap-1">
                    {TESTIMONIALS[currentIndex].name}
                    <CheckCircle className="w-4 h-4 text-sage-600 inline" />
                  </h4>
                  <p className="text-xs text-espresso-500 font-light">
                    {TESTIMONIALS[currentIndex].role}
                  </p>
                </div>
              </div>

            </div>

          </div>

          {/* Carousel Arrows */}
          <div className="flex justify-between items-center mt-6">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    currentIndex === idx ? 'w-8 bg-terracotta-500' : 'w-2.5 bg-sand-300'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white border border-sand-200 text-espresso-800 hover:bg-terracotta-500 hover:text-cream-50 flex items-center justify-center transition-all shadow-sm"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-white border border-sand-200 text-espresso-800 hover:bg-terracotta-500 hover:text-cream-50 flex items-center justify-center transition-all shadow-sm"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
