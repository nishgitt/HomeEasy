import React, { useState } from 'react';
import { GALLERY_IMAGES } from '../data/galleryData';
import { Maximize2, X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeImageIndex, setActiveImageIndex] = useState(null);

  const categories = ['All', 'Ambience', 'Coffee', 'Food', 'Vibe', 'Bakery'];

  const filteredGallery =
    selectedCategory === 'All'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === selectedCategory);

  const handlePrev = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((prev) => (prev === 0 ? filteredGallery.length - 1 : prev - 1));
    }
  };

  const handleNext = () => {
    if (activeImageIndex !== null) {
      setActiveImageIndex((prev) => (prev === filteredGallery.length - 1 ? 0 : prev + 1));
    }
  };

  return (
    <section id="gallery" className="py-20 bg-sand-100/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs uppercase tracking-widest font-bold text-terracotta-600 bg-terracotta-50 px-3 py-1 rounded-full inline-block border border-terracotta-200">
            Visual Story
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-espresso-800">
            Life at Autumn Leaf
          </h2>
          <p className="text-espresso-600 font-light text-base">
            Take a peak inside our warm cozy space, garden courtyard, and handcrafted creations.
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap justify-center gap-2 pt-4">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`text-xs font-semibold px-4 py-2 rounded-full transition-all ${
                  selectedCategory === cat
                    ? 'bg-terracotta-500 text-cream-50 shadow-md'
                    : 'bg-white text-espresso-600 border border-sand-200 hover:bg-sand-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((img, idx) => (
            <div
              key={img.id}
              onClick={() => setActiveImageIndex(idx)}
              className="group relative h-72 rounded-3xl overflow-hidden shadow-warm cursor-pointer bg-espresso-900 border border-sand-200"
            >
              <img
                src={img.url}
                alt={img.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-95 group-hover:opacity-100"
              />
              
              {/* Dark Hover Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/90 via-espresso-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 text-cream-50">
                <span className="text-[10px] uppercase font-bold tracking-widest text-terracotta-300">
                  {img.category}
                </span>
                <h3 className="font-serif text-xl font-bold">{img.title}</h3>
                <p className="text-xs text-cream-100/80 font-light mt-1 line-clamp-2">
                  {img.description}
                </p>
                <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-terracotta-300">
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Click to expand</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {activeImageIndex !== null && filteredGallery[activeImageIndex] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-900/90 backdrop-blur-md animate-fade-in">
          <button
            onClick={() => setActiveImageIndex(null)}
            className="absolute top-6 right-6 text-cream-50 hover:text-terracotta-400 p-2 rounded-full bg-cream-50/10 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Prev Button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 text-cream-50 hover:text-terracotta-400 p-3 rounded-full bg-cream-50/10 backdrop-blur-md transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 text-cream-50 hover:text-terracotta-400 p-3 rounded-full bg-cream-50/10 backdrop-blur-md transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="max-w-4xl w-full text-center space-y-4">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl max-h-[70vh] bg-black">
              <img
                src={filteredGallery[activeImageIndex].url}
                alt={filteredGallery[activeImageIndex].title}
                className="w-full h-full object-contain max-h-[70vh] mx-auto"
              />
            </div>
            <div className="text-cream-50 max-w-xl mx-auto space-y-1">
              <h3 className="font-serif text-2xl font-bold">
                {filteredGallery[activeImageIndex].title}
              </h3>
              <p className="text-sm text-cream-200/80 font-light">
                {filteredGallery[activeImageIndex].description}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
