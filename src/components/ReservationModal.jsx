import React, { useState } from 'react';
import { X, Calendar, Users, Clock, CheckCircle2, Sparkles } from 'lucide-react';

export default function ReservationModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: new Date().toISOString().split('T')[0],
    time: '12:30',
    guests: '2 Guests',
    seating: 'Garden Courtyard',
    notes: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('--- Table Reservation Submitted ---', formData);
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-espresso-900/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl relative border border-sand-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-sand-100 hover:bg-sand-200 text-espresso-800 p-2 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-espresso-800 text-cream-50 p-6 sm:p-8 space-y-1 relative">
          <span className="text-xs uppercase font-bold tracking-widest text-terracotta-300">
            Autumn Leaf Café
          </span>
          <h3 className="font-serif text-2xl font-bold">Book Your Table</h3>
          <p className="text-xs text-cream-200/80 font-light">
            Reserve your cozy spot in our garden courtyard or indoor dining lounge.
          </p>
        </div>

        {/* Form Body */}
        {isSubmitted ? (
          <div className="p-8 text-center space-y-4 animate-fade-in">
            <div className="w-16 h-16 rounded-full bg-sage-100 text-sage-600 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <div className="space-y-1">
              <h4 className="font-serif text-2xl font-bold text-espresso-800">
                Reservation Confirmed!
              </h4>
              <p className="text-sm text-espresso-600 font-light">
                Thank you <span className="font-semibold text-espresso-800">{formData.name}</span>. We've saved a spot for <span className="font-semibold text-espresso-800">{formData.guests}</span> on <span className="font-semibold text-espresso-800">{formData.date}</span> at <span className="font-semibold text-espresso-800">{formData.time}</span> in the <span className="font-semibold text-espresso-800">{formData.seating}</span>.
              </p>
            </div>
            <p className="text-xs text-espresso-500 bg-sand-100 p-3 rounded-xl">
              Check your console log to inspect the submitted reservation object!
            </p>
            <button
              onClick={handleReset}
              className="w-full bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 py-3 rounded-xl font-medium shadow-md transition-all"
            >
              Done & Close
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 sm:p-8 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              <div>
                <label className="block text-xs font-bold uppercase text-espresso-700 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="e.g. Talisha Mehra"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm text-espresso-800 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-espresso-700 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  placeholder="e.g. +91 98765 43210"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm text-espresso-800 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-espresso-700 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm text-espresso-800 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-espresso-700 mb-1">
                  Number of Guests
                </label>
                <select
                  name="guests"
                  value={formData.guests}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm text-espresso-800 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
                >
                  <option value="1 Guest">1 Guest</option>
                  <option value="2 Guests">2 Guests</option>
                  <option value="3-4 Guests">3-4 Guests</option>
                  <option value="5-8 Guests">5-8 Guests (Group)</option>
                  <option value="9+ Guests">9+ Guests (Party)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-espresso-700 mb-1">
                  Reservation Date
                </label>
                <input
                  type="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm text-espresso-800 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase text-espresso-700 mb-1">
                  Time Slot
                </label>
                <select
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full px-3.5 py-2.5 bg-sand-50 border border-sand-200 rounded-xl text-sm text-espresso-800 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
                >
                  <option value="08:30">08:30 AM (Breakfast)</option>
                  <option value="10:00">10:00 AM (Morning Brew)</option>
                  <option value="12:30">12:30 PM (Lunch)</option>
                  <option value="15:30">03:30 PM (High Tea)</option>
                  <option value="19:00">07:00 PM (Dinner)</option>
                  <option value="20:30">08:30 PM (Late Coffee)</option>
                </select>
              </div>

            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-espresso-700 mb-1">
                Seating Area
              </label>
              <div className="grid grid-cols-3 gap-2 text-xs">
                {['Garden Courtyard', 'Indoor AC Lounge', 'Outdoor Balcony'].map((area) => (
                  <button
                    key={area}
                    type="button"
                    onClick={() => setFormData({ ...formData, seating: area })}
                    className={`py-2 px-2 rounded-xl font-medium border text-center transition-all ${
                      formData.seating === area
                        ? 'bg-terracotta-500 text-cream-50 border-terracotta-500 font-bold'
                        : 'bg-sand-50 text-espresso-700 border-sand-200 hover:bg-sand-100'
                    }`}
                  >
                    {area}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-espresso-700 mb-1">
                Special Requests (Optional)
              </label>
              <textarea
                name="notes"
                rows="2"
                placeholder="High chair needed, birthday celebration, dietary needs..."
                value={formData.notes}
                onChange={handleChange}
                className="w-full px-3.5 py-2 bg-sand-50 border border-sand-200 rounded-xl text-sm text-espresso-800 focus:outline-none focus:ring-2 focus:ring-terracotta-400"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 py-3 rounded-2xl font-bold text-base shadow-warm transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-5 h-5" />
              <span>Confirm Table Reservation</span>
            </button>

          </form>
        )}

      </div>
    </div>
  );
}
