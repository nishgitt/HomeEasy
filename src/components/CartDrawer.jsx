import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Sparkles, 
  Clock, 
  MapPin, 
  Phone, 
  User, 
  FileText,
  HeartHandshake,
  CheckCircle2
} from 'lucide-react';
import confetti from 'canvas-confetti';

export default function CartDrawer({ 
  isOpen, 
  onClose, 
  cartItems = [], 
  onUpdateQuantity, 
  onClearCart, 
  onOrderPlaced,
  selectedLocality
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [deliveryInstructions, setDeliveryInstructions] = useState('');
  const [chefTip, setChefTip] = useState(20);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  if (!isOpen) return null;

  const subtotal = cartItems.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  const deliveryFee = subtotal > 300 ? 0 : 35;
  const total = subtotal + deliveryFee + chefTip;

  const primaryChefName = cartItems[0]?.chefName || "Neighborhood Home Chef";
  const primaryChefId = cartItems[0]?.chefId || 1;

  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setFormError('Please fill in your name, phone number, and delivery address.');
      return;
    }

    setFormError('');
    setIsSubmitting(true);

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (e) {}

    const orderPayload = {
      chefId: primaryChefId,
      chefName: primaryChefName,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      customerAddress: customerAddress.trim(),
      deliveryInstructions: deliveryInstructions.trim(),
      scheduledTime: "Instant Prep & Hot Delivery",
      deliveryFee,
      items: cartItems.map(it => ({
        menuItemId: it.menuItemId,
        dishName: it.dishName,
        unitPrice: it.unitPrice,
        quantity: it.quantity
      }))
    };

    await onOrderPlaced(orderPayload);
    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        
        <div className="w-screen max-w-md bg-[#FAF8F5] dark:bg-stone-950 border-l border-stone-200 dark:border-stone-800 shadow-2xl flex flex-col justify-between transition-colors">
          
          {/* Drawer Header */}
          <div className="p-5 sm:p-6 bg-white dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between transition-colors">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-orange-100 dark:bg-orange-950/60 flex items-center justify-center text-orange-700 dark:text-orange-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-black text-stone-900 dark:text-white text-lg leading-tight">
                  Your Food Bag
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400 font-medium">
                  {cartItems.reduce((c, i) => c + i.quantity, 0)} items from {primaryChefName}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-stone-100 dark:bg-stone-800 hover:bg-stone-200 dark:hover:bg-stone-700 flex items-center justify-center text-stone-600 dark:text-stone-300 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Drawer Scrollable Content */}
          <div className="p-5 sm:p-6 flex-1 overflow-y-auto space-y-6">
            
            {/* Free Delivery Meter */}
            {subtotal > 0 && (
              <div className="p-3 bg-amber-50 dark:bg-amber-950/40 rounded-2xl border border-amber-200 dark:border-amber-800/60 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between">
                <span className="font-bold flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  {subtotal >= 300 
                    ? '🎉 You unlocked FREE Neighborhood Delivery!' 
                    : `Add ₹${300 - subtotal} more for FREE Delivery`}
                </span>
                <span className="font-black text-amber-700 dark:text-amber-400 text-xs">
                  {subtotal >= 300 ? 'FREE' : '₹35'}
                </span>
              </div>
            )}

            {/* Cart Items List */}
            {cartItems.length === 0 ? (
              <div className="text-center py-14 space-y-3">
                <div className="w-16 h-16 rounded-full bg-stone-100 dark:bg-stone-800 mx-auto flex items-center justify-center text-stone-400">
                  <ShoppingBag className="w-8 h-8" />
                </div>
                <h4 className="font-bold text-stone-800 dark:text-stone-200 text-sm">Your bag is empty</h4>
                <p className="text-xs text-stone-500 dark:text-stone-400 max-w-xs mx-auto">
                  Explore passionate local chefs and add authentic handmade dishes to your bag.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="text-[11px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider flex items-center justify-between">
                  <span>Selected Dishes</span>
                  <button 
                    onClick={onClearCart}
                    className="text-stone-400 hover:text-red-600 text-[11px] flex items-center gap-1 transition-colors"
                  >
                    <Trash2 className="w-3 h-3" /> Clear all
                  </button>
                </div>

                <div className="divide-y divide-stone-100 dark:divide-stone-800 bg-white dark:bg-stone-900 rounded-2xl border border-stone-200 dark:border-stone-800 p-2 shadow-sm">
                  {cartItems.map((item) => (
                    <div key={item.menuItemId} className="py-3 px-2 flex items-center justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <div className="font-bold text-xs text-stone-900 dark:text-stone-100 truncate">
                          {item.dishName}
                        </div>
                        <div className="text-xs text-stone-500 dark:text-stone-400 font-semibold mt-0.5">
                          ₹{Math.round(item.unitPrice)} each
                        </div>
                      </div>

                      {/* Quantity Stepper */}
                      <div className="flex items-center gap-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-2 py-1 flex-shrink-0">
                        <button
                          onClick={() => onUpdateQuantity(item.menuItemId, item.quantity - 1)}
                          className="text-stone-600 dark:text-stone-400 hover:text-orange-600 dark:hover:text-orange-400"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-black text-stone-900 dark:text-white w-4 text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(item.menuItemId, item.quantity + 1)}
                          className="text-stone-600 dark:text-stone-400 hover:text-orange-600 dark:hover:text-orange-400"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-xs font-black text-stone-900 dark:text-white text-right min-w-[50px]">
                        ₹{Math.round(item.unitPrice * item.quantity)}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Chef Appreciation Tip */}
            {cartItems.length > 0 && (
              <div className="bg-white dark:bg-stone-900 p-4 rounded-2xl border border-stone-200 dark:border-stone-800 space-y-2 shadow-sm">
                <div className="flex items-center justify-between text-xs font-bold text-stone-800 dark:text-stone-200">
                  <span className="flex items-center gap-1.5 text-stone-800 dark:text-stone-200">
                    <HeartHandshake className="w-4 h-4 text-orange-600" />
                    Home Chef Appreciation Tip
                  </span>
                  <span className="text-orange-600 dark:text-orange-400 font-black">₹{chefTip}</span>
                </div>
                <p className="text-[11px] text-stone-500 dark:text-stone-400 font-normal">
                  100% of this tip goes straight to the chef as encouragement.
                </p>
                <div className="flex items-center gap-2 pt-1">
                  {[0, 20, 40, 75].map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => setChefTip(amt)}
                      className={`flex-1 py-1.5 rounded-xl text-xs font-bold transition-all ${
                        chefTip === amt
                          ? 'bg-orange-600 text-white shadow-sm'
                          : 'bg-stone-50 dark:bg-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700'
                      }`}
                    >
                      {amt === 0 ? 'No tip' : `₹${amt}`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customer Details Form */}
            {cartItems.length > 0 && (
              <form id="checkout-form" onSubmit={handleCheckout} className="space-y-3 pt-2">
                <div className="text-[11px] font-bold text-stone-400 dark:text-stone-500 uppercase tracking-wider">
                  Delivery Details
                </div>

                {formError && (
                  <div className="text-xs text-red-600 bg-red-50 dark:bg-red-950/40 p-2.5 rounded-xl border border-red-200 dark:border-red-800 font-medium">
                    {formError}
                  </div>
                )}

                <div className="space-y-2">
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Your Full Name"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-medium text-stone-800 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10"
                      required
                    />
                  </div>

                  <div className="relative">
                    <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      placeholder="Mobile Phone (for delivery OTP)"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-medium text-stone-800 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10"
                      required
                    />
                  </div>

                  <div className="relative">
                    <MapPin className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                    <textarea
                      placeholder={`Delivery Flat / House / Street (${selectedLocality !== 'all' ? selectedLocality : 'Neighborhood'})`}
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                      rows={2}
                      className="w-full pl-9 pr-3 py-2 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-medium text-stone-800 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10 resize-none"
                      required
                    />
                  </div>

                  <div className="relative">
                    <FileText className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      placeholder="Chef Notes (e.g., Less spicy, leave at security)"
                      value={deliveryInstructions}
                      onChange={(e) => setDeliveryInstructions(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-xl text-xs font-medium text-stone-800 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-500/10"
                    />
                  </div>
                </div>

              </form>
            )}

          </div>

          {/* Drawer Footer & Total */}
          {cartItems.length > 0 && (
            <div className="p-5 sm:p-6 bg-white dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 space-y-4 transition-colors">
              
              {/* Bill Details */}
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-stone-500 dark:text-stone-400 font-medium">
                  <span>Item Subtotal</span>
                  <span>₹{Math.round(subtotal)}</span>
                </div>
                <div className="flex justify-between text-stone-500 dark:text-stone-400 font-medium">
                  <span>Neighborhood Delivery</span>
                  <span>{deliveryFee === 0 ? <span className="text-emerald-600 dark:text-emerald-400 font-bold">FREE</span> : `₹${deliveryFee}`}</span>
                </div>
                {chefTip > 0 && (
                  <div className="flex justify-between text-stone-500 dark:text-stone-400 font-medium">
                    <span>Chef Appreciation</span>
                    <span>₹{chefTip}</span>
                  </div>
                )}
                <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex justify-between text-stone-900 dark:text-white font-black text-sm">
                  <span>Total to Pay</span>
                  <span className="text-base text-orange-600 dark:text-orange-400">₹{Math.round(total)}</span>
                </div>
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                form="checkout-form"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white font-black py-3.5 px-6 rounded-2xl shadow-lg shadow-orange-600/25 flex items-center justify-center gap-2 text-sm transition-all active:scale-95 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <span>Transmitting to Chef's Pan...</span>
                ) : (
                  <>
                    <span>Place Order (₹{Math.round(total)})</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
