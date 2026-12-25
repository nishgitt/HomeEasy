import React, { useState } from 'react';
import { X, Star, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ReviewModal({ isOpen, onClose, booking, onSubmitReview }) {
  if (!isOpen || !booking) return null;

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [selectedTags, setSelectedTags] = useState(['Punctual Arrival', 'Clean & Tidy Work']);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const TAGS = [
    'Punctual Arrival',
    'Clean & Tidy Work',
    'Polite Behavior',
    'Reasonable Pricing',
    'Genuine Spare Parts',
    'Great Problem Solving'
  ];

  const toggleTag = (t) => {
    setSelectedTags(prev => 
      prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      onSubmitReview({
        providerId: booking.providerId,
        bookingId: booking.id,
        rating,
        comment: comment || 'Punctual, professional, and neatly completed service.',
        tags: selectedTags
      });
      setIsSubmitting(false);
      confetti({ particleCount: 40, spread: 50 });
      onClose();
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/85 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-md bg-white dark:bg-neutral-950 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-900 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-neutral-950 dark:text-white">
              Rate Service Experience
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              {booking.providerName} • {booking.serviceTitle || booking.category}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-neutral-400 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          <div className="text-center py-1">
            <div className="flex items-center justify-center gap-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  className="p-1 hover:scale-110 transition-transform focus:outline-none"
                >
                  <Star 
                    className={`w-7 h-7 transition-colors ${
                      star <= rating 
                        ? 'fill-black text-black dark:fill-white dark:text-white' 
                        : 'text-neutral-200 dark:text-neutral-700'
                    }`} 
                  />
                </button>
              ))}
            </div>
            <p className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 mt-2.5">
              {rating === 5 ? 'Exceptional Service (5/5)' : rating === 4 ? 'Very Good (4/5)' : rating === 3 ? 'Satisfactory (3/5)' : 'Needs Improvement'}
            </p>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-2 uppercase tracking-wider">
              Highlights
            </label>
            <div className="flex flex-wrap gap-1.5">
              {TAGS.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                  <button
                    type="button"
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      isSelected
                        ? 'bg-black text-white dark:bg-white dark:text-black font-semibold shadow-sm'
                        : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-700 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 hover:text-black dark:hover:text-white'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-neutral-700 dark:text-neutral-300 mb-1.5 uppercase tracking-wider">
              Detailed Feedback
            </label>
            <textarea
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Share details regarding timeliness, workmanship, and pricing fairness..."
              className="w-full p-3 text-xs bg-neutral-50 dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-white placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-none focus:border-black dark:focus:border-neutral-500"
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3 rounded-xl bg-black hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs shadow-md transition-all"
          >
            {isSubmitting ? 'Posting Review...' : 'Submit Verified Review'}
          </button>

        </form>

      </div>
    </div>
  );
}
