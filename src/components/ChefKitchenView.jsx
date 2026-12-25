import React, { useState } from 'react';
import { 
  X, 
  Star, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  ChefHat, 
  Leaf, 
  Award, 
  Heart,
  MessageSquare,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  ArrowLeft,
  Calendar,
  UtensilsCrossed,
  PhoneCall,
  Check
} from 'lucide-react';
import DishCard from './DishCard';

export default function ChefKitchenView({ 
  chef, 
  onClose, 
  cartItems = [], 
  onAddToCart, 
  onRemoveFromCart,
  initialTab = 'about'
}) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [activeTab, setActiveTab] = useState(initialTab); // 'about' | 'menu' | 'reviews'
  const [inquirySent, setInquirySent] = useState(false);
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [inquiryDate, setInquiryDate] = useState('');
  const [inquiryGuests, setInquiryGuests] = useState('4-6 Guests');
  const [inquiryNotes, setInquiryNotes] = useState('');

  if (!chef) return null;

  // Extract unique categories from menu items
  const menuItems = chef.menuItems || [];
  const categories = ['all', ...Array.from(new Set(menuItems.map(item => item.category).filter(Boolean)))];

  const filteredItems = menuItems.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  const getItemQuantity = (itemId) => {
    const found = cartItems.find(c => c.menuItemId === itemId);
    return found ? found.quantity : 0;
  };

  // Mock reviews for the chef if not present
  const reviews = chef.reviews && chef.reviews.length > 0 ? chef.reviews : [
    {
      id: 1,
      author: "Pooja Hegde",
      customerName: "Pooja Hegde",
      rating: 5,
      comment: "Tastes just like home cooked comfort! The spice blend is extraordinary and not overly oily like restaurant food.",
      timeAgo: "2 days ago"
    },
    {
      id: 2,
      author: "Rohan Varma",
      customerName: "Rohan Varma",
      rating: 5,
      comment: "You can genuinely tell this is small batch cooking. Arrived piping hot with clean, eco-friendly packaging.",
      timeAgo: "1 week ago"
    },
    {
      id: 3,
      author: "Meera Krishnan",
      customerName: "Meera Krishnan",
      rating: 4.8,
      comment: "Ordered for a family weekend lunch. Everyone was praising the authentic flavors. Highly recommend!",
      timeAgo: "2 weeks ago"
    }
  ];

  // Helper to split chef name gracefully into two lines for editorial typography
  const renderEditorialName = (fullName = '') => {
    const parts = fullName.trim().split(' ');
    if (parts.length > 1) {
      return (
        <>
          <span className="block">{parts[0]}</span>
          <span className="block">{parts.slice(1).join(' ')}</span>
        </>
      );
    }
    return fullName;
  };

  const handleSendInquiry = (e) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => {
      setShowInquiryModal(false);
      setInquirySent(false);
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
      <div className="min-h-screen px-2 sm:px-4 py-4 sm:py-8 flex items-start justify-center">
        
        {/* Main Editorial Canvas */}
        <div className="bg-[#F5F2EB] dark:bg-[#151412] text-[#142B21] dark:text-[#EAE6DF] w-full max-w-6xl rounded-3xl sm:rounded-[40px] overflow-hidden shadow-2xl border border-stone-300/60 dark:border-stone-800 relative flex flex-col transition-colors">
          
          {/* Top Floating Navigation Bar */}
          <div className="px-5 sm:px-10 pt-6 pb-2 flex items-center justify-between z-30">
            <button
              onClick={onClose}
              className="flex items-center gap-2 bg-[#EAE5DA]/80 dark:bg-stone-900/80 hover:bg-[#E2DDD0] dark:hover:bg-stone-800 text-[#142B21] dark:text-stone-200 px-4 py-2 rounded-full text-xs font-bold tracking-wide transition-all border border-stone-300/70 dark:border-stone-700 shadow-sm active:scale-95"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Neighborhood</span>
            </button>

            <button
              onClick={onClose}
              className="w-10 h-10 rounded-full bg-[#EAE5DA]/80 dark:bg-stone-900/80 hover:bg-[#E2DDD0] dark:hover:bg-stone-800 text-[#142B21] dark:text-stone-200 flex items-center justify-center transition-all border border-stone-300/70 dark:border-stone-700 shadow-sm active:scale-95"
              aria-label="Close profile"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* EDITORIAL HERO SECTION (Matching User's Reference Layout) */}
          <div className="px-6 sm:px-12 md:px-16 pt-6 pb-12 sm:pb-16 border-b border-stone-300/60 dark:border-stone-800/80">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              
              {/* Left Column: Giant Italic Serif Name & Badges */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                
                {/* Locality & Verification Tag */}
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-[#3D5A4C] dark:text-[#8AA897] uppercase">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
                    {chef.locality}, {chef.city}
                  </span>
                  <span>•</span>
                  <span>{chef.specialty}</span>
                  {chef.isVerified && (
                    <>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-400 normal-case font-bold">
                        <ShieldCheck className="w-3.5 h-3.5" /> Hygiene Verified
                      </span>
                    </>
                  )}
                </div>

                {/* Giant Editorial Heading (First name line 1, Last name line 2) */}
                <h1 className="font-editorial italic text-6xl sm:text-7xl md:text-8xl lg:text-[96px] text-[#142B21] dark:text-[#D5E9DE] tracking-tight leading-[0.88] select-none font-normal">
                  {renderEditorialName(chef.name)}
                </h1>

                {/* Quick Handle & Experience */}
                <div className="flex items-center gap-3 text-sm text-[#4E6356] dark:text-[#9FB7A9]">
                  <span className="font-mono text-xs">{chef.handle}</span>
                  <span>•</span>
                  <span className="flex items-center gap-1 font-bold text-amber-700 dark:text-amber-400">
                    <Star className="w-4 h-4 fill-current" />
                    {chef.rating ? chef.rating.toFixed(1) : '5.0'} ({chef.reviewCount || 340} reviews)
                  </span>
                  <span>•</span>
                  <span>{chef.yearsExperience || 16}+ Years Heritage</span>
                </div>

              </div>

              {/* Right Column: Editorial Chef Portrait (Indian chef holding dish) */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[340px] sm:max-w-[400px] aspect-[3/4] rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl border border-stone-300/80 dark:border-stone-800 bg-[#E8E3D7] dark:bg-stone-900 group">
                  <img 
                    src={chef.editorialImage || chef.avatarUrl} 
                    alt={chef.name}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = chef.avatarUrl || "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80";
                    }}
                  />
                  {chef.isVegetarianOnly && (
                    <div className="absolute top-3 left-3 bg-emerald-700 text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md backdrop-blur-sm flex items-center gap-1">
                      <Leaf className="w-3 h-3" /> Pure Vegetarian
                    </div>
                  )}
                </div>
              </div>

            </div>

            {/* Bottom Row of Hero: Subtitles on Left, Editorial Quote on Right */}
            <div className="mt-8 pt-6 border-t border-stone-300/40 dark:border-stone-800/60 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
              
              {/* Bottom Left: Disciplines / Service Tags */}
              <div className="md:col-span-5 space-y-1 text-xs sm:text-sm font-semibold tracking-[0.25em] text-[#3D5A4C] dark:text-[#8AA897] uppercase">
                {(chef.serviceTags || ["PRIVATE CHEF", "NUTRITION", "EVENTS"]).map((tag, idx) => (
                  <div key={idx} className="transition-colors hover:text-[#142B21] dark:hover:text-white cursor-default">
                    {tag}
                  </div>
                ))}
              </div>

              {/* Bottom Right: Editorial Mission / Quote */}
              <div className="md:col-span-7 md:flex md:justify-end">
                <p className="text-xs sm:text-sm text-[#4E6356] dark:text-[#A0B8AA] leading-relaxed max-w-lg font-normal">
                  {chef.editorialQuote || "Healthy, flavour-first cooking for busy people — planned, shopped, and cooked for you in your own kitchen."}
                </p>
              </div>

            </div>

          </div>

          {/* Navigation Sub-Tabs */}
          <div className="bg-[#EFECE3] dark:bg-[#1A1916] border-b border-stone-300/70 dark:border-stone-800 px-6 sm:px-12 flex items-center gap-8 sticky top-0 z-20 transition-colors">
            <button
              onClick={() => setActiveTab('about')}
              className={`py-4 text-sm font-bold tracking-wide border-b-2 transition-all flex items-center gap-2 ${
                activeTab === 'about'
                  ? 'border-[#142B21] dark:border-[#D5E9DE] text-[#142B21] dark:text-white'
                  : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              <span>About the Chef</span>
            </button>
            <button
              onClick={() => setActiveTab('menu')}
              className={`py-4 text-sm font-bold tracking-wide border-b-2 transition-all flex items-center gap-2 ${
                activeTab === 'menu'
                  ? 'border-[#142B21] dark:border-[#D5E9DE] text-[#142B21] dark:text-white'
                  : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              <span>Fresh Menu ({menuItems.length})</span>
            </button>
            <button
              onClick={() => setActiveTab('reviews')}
              className={`py-4 text-sm font-bold tracking-wide border-b-2 transition-all flex items-center gap-2 ${
                activeTab === 'reviews'
                  ? 'border-[#142B21] dark:border-[#D5E9DE] text-[#142B21] dark:text-white'
                  : 'border-transparent text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
              }`}
            >
              <span>Verified Reviews ({reviews.length})</span>
            </button>
          </div>

          {/* TAB CONTENTS */}
          <div className="p-6 sm:p-12 flex-1">
            
            {/* TAB 1: ABOUT THE CHEF */}
            {activeTab === 'about' && (
              <div className="space-y-10">
                
                {/* Culinary Heritage & Philosophy Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  
                  <div className="lg:col-span-7 space-y-6">
                    <div className="space-y-3">
                      <span className="text-xs font-bold tracking-widest text-[#3D5A4C] dark:text-[#8AA897] uppercase">
                        The Culinary Journey
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-serif italic text-[#142B21] dark:text-[#D5E9DE]">
                        Preserving authentic generational flavors with honesty and craft.
                      </h2>
                    </div>

                    <p className="text-sm sm:text-base text-[#4E6356] dark:text-[#B0C6B8] leading-relaxed font-normal">
                      {chef.bio}
                    </p>

                    <p className="text-sm text-[#4E6356] dark:text-[#9EB5A7] leading-relaxed font-normal">
                      Every morning before sunrise, whole spices are gently roasted on iron griddles and ground using traditional stone mills to seal their volatile aromatic oils. Dishes are cooked in small, disciplined batches in seasoned brass handis and clay pots, ensuring the exact same depth of flavor you would experience in a warm family home.
                    </p>

                    {/* Standards Pillars */}
                    <div className="grid sm:grid-cols-2 gap-4 pt-2">
                      <div className="bg-[#EDE8DC] dark:bg-stone-900/60 p-5 rounded-2xl border border-stone-300/60 dark:border-stone-800 space-y-1.5">
                        <div className="flex items-center gap-2 font-bold text-sm text-[#142B21] dark:text-[#D5E9DE]">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                          Zero Chemical Additives
                        </div>
                        <p className="text-xs text-[#4E6356] dark:text-stone-400">
                          Strictly no MSG, artificial food colorings, or pre-made bulk gravies.
                        </p>
                      </div>

                      <div className="bg-[#EDE8DC] dark:bg-stone-900/60 p-5 rounded-2xl border border-stone-300/60 dark:border-stone-800 space-y-1.5">
                        <div className="flex items-center gap-2 font-bold text-sm text-[#142B21] dark:text-[#D5E9DE]">
                          <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400 flex-shrink-0" />
                          Slow Small-Batch Craft
                        </div>
                        <p className="text-xs text-[#4E6356] dark:text-stone-400">
                          Pre-portioned daily limits to prevent food waste and guarantee freshness.
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right Side: Private Dining & Booking Card */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="bg-[#E8E2D2] dark:bg-stone-900 p-6 sm:p-8 rounded-3xl border border-stone-300/80 dark:border-stone-800 space-y-5">
                      <div className="space-y-1">
                        <span className="text-[10px] font-black tracking-widest text-[#3D5A4C] dark:text-[#8AA897] uppercase">
                          Private Dining & In-Home Cooking
                        </span>
                        <h3 className="text-xl font-bold text-[#142B21] dark:text-white">
                          Book {chef.name.split(' ')[0]} for Your Kitchen
                        </h3>
                        <p className="text-xs text-[#4E6356] dark:text-stone-400 leading-relaxed">
                          Experience bespoke culinary menus cooked live at your home for celebrations, intimate family dinners, or curated nutritional meal plans.
                        </p>
                      </div>

                      <div className="space-y-2.5 text-xs text-[#3D5A4C] dark:text-stone-300">
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Customized menu consultation</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Pantry shopping & fresh market sourcing</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-600" />
                          <span>Full post-cooking kitchen cleanup included</span>
                        </div>
                      </div>

                      <button
                        onClick={() => setShowInquiryModal(true)}
                        className="w-full bg-[#142B21] hover:bg-[#1C3B2E] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white font-bold py-3 px-4 rounded-2xl text-xs tracking-wider uppercase transition-all shadow-md active:scale-98"
                      >
                        Inquire About Private Dining
                      </button>

                      <div className="text-center">
                        <span className="text-[11px] text-[#607769] dark:text-stone-400">
                          Average response within 2 hours
                        </span>
                      </div>
                    </div>

                    {/* Delivery & Ordering Quick Info */}
                    <div className="p-5 rounded-2xl bg-[#EDE8DC] dark:bg-stone-900/40 border border-stone-300/60 dark:border-stone-800 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-bold text-[#142B21] dark:text-stone-200">Neighborhood Delivery</div>
                        <div className="text-[#4E6356] dark:text-stone-400">{chef.deliveryTimeEstimate || '25-35 mins'} • Min order ₹{chef.minOrderAmount || 140}</div>
                      </div>
                      <button
                        onClick={() => setActiveTab('menu')}
                        className="bg-white dark:bg-stone-800 text-[#142B21] dark:text-white px-3.5 py-1.5 rounded-xl font-bold border border-stone-300 dark:border-stone-700 hover:bg-[#FAF8F5] transition-all"
                      >
                        Order Dishes →
                      </button>
                    </div>
                  </div>

                </div>

                {/* Signature Dishes Preview on About Tab */}
                <div className="pt-8 border-t border-stone-300/60 dark:border-stone-800/80 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-bold tracking-widest text-[#3D5A4C] dark:text-[#8AA897] uppercase">
                        Signature Creations
                      </span>
                      <h3 className="text-2xl font-serif italic text-[#142B21] dark:text-[#D5E9DE]">
                        Fresh From {chef.name.split(' ')[0]}'s Kitchen Today
                      </h3>
                    </div>
                    <button
                      onClick={() => setActiveTab('menu')}
                      className="text-xs font-bold text-[#142B21] dark:text-[#D5E9DE] hover:underline flex items-center gap-1"
                    >
                      <span>View All ({menuItems.length})</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {menuItems.slice(0, 3).map(dish => (
                      <DishCard
                        key={dish.id}
                        dish={dish}
                        chef={chef}
                        quantity={getItemQuantity(dish.id)}
                        onAdd={(d) => onAddToCart(d, chef)}
                        onRemove={(d) => onRemoveFromCart(d)}
                      />
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: FRESH MENU */}
            {activeTab === 'menu' && (
              <div className="space-y-8">
                
                {/* Category Pills */}
                {categories.length > 2 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
                    {categories.map(cat => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`text-xs font-bold px-4 py-2 rounded-full capitalize whitespace-nowrap transition-all ${
                          activeCategory === cat
                            ? 'bg-[#142B21] text-white shadow-sm dark:bg-emerald-700'
                            : 'bg-[#EAE5DA] dark:bg-stone-900 text-[#142B21] dark:text-stone-300 hover:bg-[#E2DDD0] dark:hover:bg-stone-800 border border-stone-300/60 dark:border-stone-800'
                        }`}
                      >
                        {cat === 'all' ? 'All Dishes' : cat}
                      </button>
                    ))}
                  </div>
                )}

                {/* Dishes Grid */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredItems.map(dish => (
                    <DishCard
                      key={dish.id}
                      dish={dish}
                      chef={chef}
                      quantity={getItemQuantity(dish.id)}
                      onAdd={(d) => onAddToCart(d, chef)}
                      onRemove={(d) => onRemoveFromCart(d)}
                    />
                  ))}
                </div>

              </div>
            )}

            {/* TAB 3: VERIFIED REVIEWS */}
            {activeTab === 'reviews' && (
              <div className="max-w-3xl space-y-6">
                <div className="flex items-center justify-between pb-4 border-b border-stone-300/70 dark:border-stone-800">
                  <div className="flex items-center gap-3">
                    <Star className="w-7 h-7 fill-amber-500 text-amber-500" />
                    <div>
                      <div className="text-3xl font-bold text-[#142B21] dark:text-white">
                        {chef.rating ? chef.rating.toFixed(1) : '5.0'}
                      </div>
                      <div className="text-xs text-[#4E6356] dark:text-stone-400">
                        Based on {chef.reviewCount || 342} verified neighborhood orders
                      </div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4 pt-2">
                  {reviews.map(rev => (
                    <div 
                      key={rev.id} 
                      className="bg-[#EDE8DC] dark:bg-stone-900/70 p-6 rounded-2xl border border-stone-300/70 dark:border-stone-800 space-y-2.5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="font-bold text-[#142B21] dark:text-stone-100 text-sm">
                          {rev.customerName || rev.author}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                          <div className="flex text-amber-500">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <Star key={i} className="w-3.5 h-3.5 fill-current" />
                            ))}
                          </div>
                          <span>{rev.timeAgo || rev.createdAt || 'Recently'}</span>
                        </div>
                      </div>

                      {rev.orderedDishName && (
                        <div className="text-[11px] font-semibold text-orange-700 dark:text-orange-400">
                          Ordered: {rev.orderedDishName}
                        </div>
                      )}

                      <p className="text-xs sm:text-sm text-[#3E5246] dark:text-stone-300 leading-relaxed font-normal">
                        "{rev.comment}"
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      </div>

      {/* Private Chef Inquiry Modal */}
      {showInquiryModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#FAF8F5] dark:bg-stone-900 border border-stone-300 dark:border-stone-800 rounded-3xl max-w-md w-full p-6 space-y-4 shadow-2xl relative">
            <button
              onClick={() => setShowInquiryModal(false)}
              className="absolute top-4 right-4 text-stone-500 hover:text-stone-800 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#3D5A4C]">
                Private Chef Booking
              </span>
              <h3 className="text-xl font-bold text-[#142B21] dark:text-white">
                Inquire with {chef.name}
              </h3>
              <p className="text-xs text-stone-600 dark:text-stone-400">
                Submit your proposed date and gathering size. The chef will review dietary preferences and get back to you with menu options.
              </p>
            </div>

            {inquirySent ? (
              <div className="py-8 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <div className="font-bold text-[#142B21] dark:text-white text-base">Inquiry Submitted!</div>
                <p className="text-xs text-stone-500">
                  {chef.name} has received your request and will contact you via WhatsApp / phone shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSendInquiry} className="space-y-3.5">
                <div>
                  <label className="block text-xs font-bold text-[#142B21] dark:text-stone-300 mb-1">
                    Preferred Date
                  </label>
                  <input
                    type="date"
                    required
                    value={inquiryDate}
                    onChange={(e) => setInquiryDate(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-800 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#142B21] dark:text-stone-300 mb-1">
                    Guest Count
                  </label>
                  <select
                    value={inquiryGuests}
                    onChange={(e) => setInquiryGuests(e.target.value)}
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-800 dark:text-white"
                  >
                    <option>2 Guests (Intimate Dinner)</option>
                    <option>4-6 Guests (Family Meal)</option>
                    <option>8-12 Guests (Celebration / Feast)</option>
                    <option>15+ Guests (Event Catering)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#142B21] dark:text-stone-300 mb-1">
                    Dietary Notes / Occasion
                  </label>
                  <textarea
                    rows="3"
                    value={inquiryNotes}
                    onChange={(e) => setInquiryNotes(e.target.value)}
                    placeholder="E.g., Low spice, pure ghee, anniversary dinner in Jubilee Hills..."
                    className="w-full text-xs p-2.5 rounded-xl border border-stone-300 dark:border-stone-700 bg-white dark:bg-stone-800 text-stone-800 dark:text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#142B21] hover:bg-[#1C3B2E] dark:bg-emerald-700 dark:hover:bg-emerald-600 text-white text-xs font-bold py-3 rounded-xl uppercase tracking-wider transition-all shadow-md"
                >
                  Confirm & Send Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
