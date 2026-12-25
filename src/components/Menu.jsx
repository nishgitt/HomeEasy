import React, { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';
import { Search, Sparkles, X, Plus, Info, Check } from 'lucide-react';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [modalItem, setModalItem] = useState(null);
  const [addedItemIds, setAddedItemIds] = useState([]);

  const tagsList = ['Bestseller', 'Chef Special', 'Vegan', 'Single Origin', 'Daily Baked'];

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTag = selectedTag === '' || item.tags.includes(selectedTag);

    return matchesCategory && matchesSearch && matchesTag;
  });

  const handleQuickAdd = (id) => {
    setAddedItemIds((prev) => [...prev, id]);
    setTimeout(() => {
      setAddedItemIds((prev) => prev.filter((itemId) => itemId !== id));
    }, 2000);
  };

  return (
    <section id="menu" className="py-20 bg-cream-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs uppercase tracking-widest font-bold text-terracotta-600 bg-terracotta-50 px-3 py-1 rounded-full inline-block border border-terracotta-200">
            Handcrafted Flavors
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-espresso-800">
            Our Artisanal Menu
          </h2>
          <p className="text-espresso-600 font-light text-base">
            From single-origin pour-overs to 48-hour fermented sourdough toasts and fresh pastries.
          </p>
        </div>

        {/* Search & Tag Filter Bar */}
        <div className="max-w-4xl mx-auto mb-10 space-y-4">
          <div className="flex flex-col sm:flex-row items-center gap-4">
            
            {/* Search Input */}
            <div className="relative w-full">
              <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-espresso-400" />
              <input
                type="text"
                placeholder="Search coffee, sourdough, croissant..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-sand-200 rounded-full text-sm text-espresso-800 placeholder-espresso-400 focus:outline-none focus:ring-2 focus:ring-terracotta-400 shadow-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-espresso-400 hover:text-espresso-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Tag Badges */}
            <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-2 sm:pb-0 scrollbar-none">
              <button
                onClick={() => setSelectedTag('')}
                className={`text-xs font-semibold px-3 py-2 rounded-full whitespace-nowrap transition-all ${
                  selectedTag === ''
                    ? 'bg-espresso-800 text-cream-50'
                    : 'bg-sand-100 text-espresso-600 hover:bg-sand-200'
                }`}
              >
                All Filter
              </button>
              {tagsList.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(selectedTag === tag ? '' : tag)}
                  className={`text-xs font-semibold px-3 py-2 rounded-full whitespace-nowrap transition-all ${
                    selectedTag === tag
                      ? 'bg-terracotta-500 text-cream-50'
                      : 'bg-sand-100 text-espresso-600 hover:bg-sand-200'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

          </div>

          {/* Category Tabs */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-2 border-b border-sand-200 scrollbar-none">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-terracotta-500 text-cream-50 shadow-md scale-105'
                    : 'bg-transparent text-espresso-600 hover:text-terracotta-600 hover:bg-sand-100'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Cards Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-dashed border-sand-300 max-w-md mx-auto">
            <p className="text-espresso-600 font-serif text-lg">No delicious items match your search.</p>
            <button
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
                setSelectedTag('');
              }}
              className="mt-4 text-xs font-semibold text-terracotta-600 underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl overflow-hidden border border-sand-200 shadow-warm hover:shadow-warm-hover transition-all duration-300 flex flex-col group"
              >
                {/* Image Header */}
                <div className="relative h-48 overflow-hidden bg-sand-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 flex flex-wrap gap-1">
                    {item.tags.map((t) => (
                      <span
                        key={t}
                        className="bg-espresso-900/80 backdrop-blur-md text-cream-50 text-[10px] font-semibold px-2.5 py-0.5 rounded-full"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => setModalItem(item)}
                    className="absolute bottom-3 right-3 bg-white/90 hover:bg-white text-espresso-800 p-2 rounded-full shadow-md backdrop-blur-md transition-all"
                    title="View Item Info"
                  >
                    <Info className="w-4 h-4" />
                  </button>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <div className="flex justify-between items-start gap-2">
                      <h3 className="font-serif text-lg font-bold text-espresso-800 group-hover:text-terracotta-600 transition-colors">
                        {item.name}
                      </h3>
                      <span className="font-bold text-terracotta-600 text-base shrink-0">
                        ₹{item.price}
                      </span>
                    </div>
                    <p className="text-xs text-espresso-600 font-light mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-sand-100 flex items-center justify-between">
                    <span className="text-[11px] text-espresso-500 font-medium">
                      {item.calories}
                    </span>
                    <button
                      onClick={() => handleQuickAdd(item.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5 transition-all ${
                        addedItemIds.includes(item.id)
                          ? 'bg-sage-600 text-cream-50'
                          : 'bg-sand-100 hover:bg-terracotta-500 hover:text-cream-50 text-espresso-800'
                      }`}
                    >
                      {addedItemIds.includes(item.id) ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added to Order</span>
                        </>
                      ) : (
                        <>
                          <Plus className="w-3.5 h-3.5" />
                          <span>Add Item</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Item Quick View Modal */}
      {modalItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full overflow-hidden shadow-2xl relative border border-sand-200">
            <button
              onClick={() => setModalItem(null)}
              className="absolute top-4 right-4 z-10 bg-white/80 hover:bg-white text-espresso-800 p-2 rounded-full shadow-md backdrop-blur-md"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="h-56 relative">
              <img
                src={modalItem.image}
                alt={modalItem.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso-900/80 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-cream-50">
                <div className="flex flex-wrap gap-1 mb-1">
                  {modalItem.tags.map((t) => (
                    <span key={t} className="bg-terracotta-500 text-cream-50 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="font-serif text-2xl font-bold">{modalItem.name}</h3>
              </div>
            </div>
            <div className="p-6 space-y-4 text-espresso-800">
              <div className="flex justify-between items-center text-lg font-bold">
                <span>Price</span>
                <span className="text-terracotta-600">₹{modalItem.price}</span>
              </div>
              <p className="text-sm text-espresso-600 leading-relaxed font-light">
                {modalItem.description}
              </p>
              <div className="bg-sand-100 p-3 rounded-2xl text-xs space-y-1">
                <div className="flex justify-between text-espresso-700">
                  <span className="font-medium">Nutritional Est.:</span>
                  <span className="font-bold">{modalItem.calories}</span>
                </div>
                <div className="flex justify-between text-espresso-700">
                  <span className="font-medium">Preparation:</span>
                  <span>Made fresh to order in our garden kitchen</span>
                </div>
              </div>
              <button
                onClick={() => {
                  handleQuickAdd(modalItem.id);
                  setModalItem(null);
                }}
                className="w-full bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 py-3 rounded-2xl font-semibold shadow-warm transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                <span>Add {modalItem.name} (₹{modalItem.price})</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
