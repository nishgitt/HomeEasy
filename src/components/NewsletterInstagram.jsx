import React, { useState } from 'react';
import { Instagram, Send, CheckCircle2 } from 'lucide-react';

export default function NewsletterInstagram() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const instaPhotos = [
    { id: 1, url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&w=400&q=80', caption: 'Latte art vibes ☕' },
    { id: 2, url: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=400&q=80', caption: 'Fresh sourdough toast 🥑' },
    { id: 3, url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=400&q=80', caption: 'Garden afternoons 🌿' },
    { id: 4, url: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=400&q=80', caption: 'Butter croissant batch 🥐' },
    { id: 5, url: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=400&q=80', caption: 'Spanish Cortado magic 🍂' },
  ];

  const handleSubscribe = (e) => {
    e.preventDefault();
    console.log('Newsletter Subscription:', email);
    setSubscribed(true);
  };

  return (
    <section className="bg-sand-100/60 pt-16 pb-12 overflow-hidden">
      
      {/* Instagram Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-2 mb-8">
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-terracotta-600 hover:text-terracotta-700 font-bold text-sm bg-terracotta-50 px-4 py-1.5 rounded-full border border-terracotta-200 transition-colors"
        >
          <Instagram className="w-4 h-4" />
          <span>Follow @autumnleaf.cafe on Instagram</span>
        </a>
        <h3 className="font-serif text-2xl sm:text-3xl font-bold text-espresso-800">
          Tag Us in Your Coffee Moments
        </h3>
      </div>

      {/* Grid Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 max-w-7xl mx-auto px-4 mb-16">
        {instaPhotos.map((photo) => (
          <a
            key={photo.id}
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative h-48 rounded-2xl overflow-hidden shadow-sm bg-espresso-900"
          >
            <img
              src={photo.url}
              alt={photo.caption}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 opacity-90 group-hover:opacity-100"
            />
            <div className="absolute inset-0 bg-espresso-900/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-cream-50 p-2 text-center">
              <Instagram className="w-6 h-6 mb-1 text-terracotta-300" />
              <span className="text-xs font-medium">{photo.caption}</span>
            </div>
          </a>
        ))}
      </div>

      {/* Newsletter Strip */}
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-espresso-800 text-cream-50 rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden text-center space-y-6">
          <div className="max-w-xl mx-auto space-y-2">
            <h3 className="font-serif text-2xl sm:text-4xl font-bold text-cream-50">
              Join The Coffee Club
            </h3>
            <p className="text-sm text-cream-200/80 font-light">
              Subscribe to get secret weekend menu specials, sourdough baking schedules, and 10% off your first visit!
            </p>
          </div>

          {subscribed ? (
            <div className="bg-sage-600/30 text-sage-200 border border-sage-500/40 p-4 rounded-2xl max-w-md mx-auto flex items-center justify-center gap-2 text-sm font-medium animate-fade-in">
              <CheckCircle2 className="w-5 h-5 text-sage-400" />
              <span>You're subscribed! Welcome to Autumn Leaf Café family.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                required
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 bg-white/10 border border-white/20 rounded-full text-sm text-cream-50 placeholder-cream-200/50 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
              />
              <button
                type="submit"
                className="bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 px-6 py-3 rounded-full text-sm font-semibold shadow-warm transition-all flex items-center justify-center gap-2"
              >
                <span>Subscribe</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>

    </section>
  );
}
