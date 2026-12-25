import React, { useState } from 'react';
import { 
  X, 
  CreditCard, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  Printer, 
  BadgeCheck, 
  Check, 
  RotateCcw 
} from 'lucide-react';

export default function BookingModal({ provider, isOpen, onClose, onBookingConfirmed, prefillQuote }) {
  if (!isOpen || !provider) return null;

  const [step, setStep] = useState('select_service');
  const [selectedService, setSelectedService] = useState(() => {
    if (prefillQuote && prefillQuote.service) {
      return { name: prefillQuote.service, price: prefillQuote.estimatedPrice || 899 };
    }
    return (provider.servicesOffered && provider.servicesOffered[0]) || { name: 'Regular Home Clean', price: 899 };
  });
  const [scheduledDate, setScheduledDate] = useState('Tomorrow, 9:00 AM');
  const [timeSlot, setTimeSlot] = useState('09:00 AM - 12:00 PM');
  const [address, setAddress] = useState('Flat 402, Sai Balaji Enclave, MVP Colony, Visakhapatnam, AP');
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  const basePrice = selectedService.price || 899;
  const platformSafetyFee = 49;
  const tax = Math.round(basePrice * 0.05);
  const totalAmount = basePrice + platformSafetyFee + tax;

  const handleProceedToPayment = (e) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleCompletePayment = () => {
    setIsProcessing(true);

    setTimeout(() => {
      const newBooking = {
        id: `HE-${Math.floor(10000 + Math.random() * 90000)}`,
        customerName: "Nishanth",
        customerPhone: "+91 94401 22334",
        customerAddress: address,
        providerId: provider.id,
        providerName: provider.name,
        providerPhone: provider.phone,
        category: provider.category,
        serviceTitle: selectedService.name,
        scheduledDate,
        timeSlot,
        status: "CONFIRMED",
        totalAmount,
        paymentStatus: "PAID",
        paymentMethod: paymentMethod === 'upi' ? 'UPI (Google Pay / PhonePe)' : 'Debit / Credit Card (Razorpay)'
      };

      setConfirmedBooking(newBooking);
      setIsProcessing(false);
      setStep('confirmed');
      onBookingConfirmed(newBooking);
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-white dark:bg-[#0C241E] rounded-3xl shadow-2xl border border-[#E3EFEA] dark:border-[#1A4438] text-[#1A3029] dark:text-white overflow-hidden flex flex-col max-h-[90vh]">
        <div className="px-6 py-5 border-b border-[#E3EFEA] dark:border-[#1A4036] flex items-center justify-between bg-[#F8FCFA] dark:bg-[#0A231C]">
          <div className="flex items-center gap-3.5">
            <img
              src={provider.avatarUrl}
              alt={provider.name}
              className="w-11 h-11 rounded-2xl object-cover border-2 border-[#E3EFEA] dark:border-[#1A4438]"
            />
            <div>
              <h3 className="text-sm font-black text-[#0C2B24] dark:text-white flex items-center gap-1.5">
                <span>{provider.name}</span>
                <BadgeCheck className="w-4 h-4 text-[#0E5042] dark:text-[#8DE0CA]" />
              </h3>
              <p className="text-xs text-[#526B63] dark:text-[#9DB9B0]">
                {provider.tradeTitle || 'Certified Pro'} • {provider.locality}, {provider.city} • ₹25L Insured
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full text-neutral-400 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-[#12362C] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-4">
          {step === 'select_service' && (
            <form onSubmit={handleProceedToPayment} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#0C2B24] dark:text-[#E2F3EE] mb-2 uppercase tracking-wider">
                  1. Service Package
                </label>
                <div className="space-y-2">
                  {[
                    { id: 'srv1', name: 'Regular Home Clean', price: 899, time: '2-3 hours' },
                    { id: 'srv2', name: 'Deep Clean & Sanitize', price: 1499, time: '4-5 hours' },
                    { id: 'srv3', name: 'Carpet & Sofa Wash', price: 799, time: '2 hours' },
                    { id: 'srv4', name: 'End of Tenancy Clean', price: 2499, time: 'Full day' },
                    { id: 'srv5', name: 'Visiting Inspection & Minor Fix', price: 299, time: '45 mins' },
                  ].map(srv => {
                    const isSelected = selectedService.name === srv.name;
                    return (
                      <div
                        key={srv.id}
                        onClick={() => setSelectedService(srv)}
                        className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                          isSelected
                            ? 'border-[#0E5042] bg-[#EAF5F2] text-[#0C3E34] ring-1 ring-[#0E5042] dark:bg-[#153D32] dark:text-white dark:border-[#8DE0CA]'
                            : 'border-[#E3EFEA] dark:border-[#1A4438] bg-white dark:bg-[#0E2821] hover:bg-[#F8FCFA] text-[#1A3029] dark:text-[#E2F3EE]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                            isSelected 
                              ? 'border-[#0E5042] bg-[#0E5042] text-white dark:border-[#8DE0CA] dark:bg-[#8DE0CA] dark:text-black' 
                              : 'border-neutral-300 dark:border-neutral-600'
                          }`}>
                            {isSelected && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-[#0C2B24] dark:text-white">{srv.name}</p>
                            <p className="text-[10px] text-[#526B63] dark:text-[#9DB9B0]">Approx. {srv.time}</p>
                          </div>
                        </div>
                        <span className="text-xs font-black text-[#0C2B24] dark:text-white">₹{srv.price}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-xs font-bold text-[#0C2B24] dark:text-[#E2F3EE] mb-1.5 uppercase tracking-wider">
                    2. Date
                  </label>
                  <select
                    value={scheduledDate}
                    onChange={(e) => setScheduledDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white dark:bg-[#0E2821] rounded-2xl border border-[#D5E4DE] dark:border-[#1A4036] text-[#0C2B24] dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-[#0E5042]"
                  >
                    <option value="Today, Afternoon">Today, Afternoon</option>
                    <option value="Tomorrow, 9:00 AM">Tomorrow, 9:00 AM</option>
                    <option value="Wednesday, 10:00 AM">Wednesday, 10:00 AM</option>
                    <option value="Saturday, 8:00 AM">Saturday, 8:00 AM</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#0C2B24] dark:text-[#E2F3EE] mb-1.5 uppercase tracking-wider">
                    3. Arrival Window
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-xs bg-white dark:bg-[#0E2821] rounded-2xl border border-[#D5E4DE] dark:border-[#1A4036] text-[#0C2B24] dark:text-white font-semibold focus:outline-none focus:ring-2 focus:ring-[#0E5042]"
                  >
                    <option value="09:00 AM - 12:00 PM">Morning (09 - 12 PM)</option>
                    <option value="01:00 PM - 04:00 PM">Afternoon (01 - 04 PM)</option>
                    <option value="04:00 PM - 07:00 PM">Late Afternoon (04 - 07 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0C2B24] dark:text-[#E2F3EE] mb-1.5 uppercase tracking-wider">
                  4. Service Address in Andhra Pradesh
                </label>
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Flat no, Street, Locality (e.g. MVP Colony, Visakhapatnam)"
                  className="w-full px-3.5 py-2.5 text-xs bg-white dark:bg-[#0E2821] rounded-2xl border border-[#D5E4DE] dark:border-[#1A4438] text-[#0C2B24] dark:text-white focus:outline-none focus:ring-2 focus:ring-[#0E5042]"
                />
              </div>

              <div className="p-4 rounded-2xl bg-[#F8FCFA] dark:bg-[#0E2821] border border-[#E3EFEA] dark:border-[#1A4438] text-xs space-y-2">
                <div className="flex justify-between text-[#526B63] dark:text-[#9DB9B0]">
                  <span>{selectedService.name}</span>
                  <span className="font-bold text-[#0C2B24] dark:text-white">₹{basePrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#526B63] dark:text-[#9DB9B0]">
                  <span>₹25 Lakhs Insurance & Platform Fee</span>
                  <span className="font-bold text-[#0C2B24] dark:text-white">₹{platformSafetyFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#526B63] dark:text-[#9DB9B0]">
                  <span>GST (5%)</span>
                  <span className="font-bold text-[#0C2B24] dark:text-white">₹{tax.toFixed(2)}</span>
                </div>
                <div className="pt-2 border-t border-[#E3EFEA] dark:border-[#1A4036] flex justify-between font-black text-sm text-[#0C2B24] dark:text-white">
                  <span>Total Payable</span>
                  <span className="text-[#0E5042] dark:text-[#8DE0CA]">₹{totalAmount.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 p-3 rounded-2xl bg-[#EAF5F2] dark:bg-[#12362C] text-[#0C3E34] dark:text-[#D1ECE5] text-[11px] font-bold">
                <RotateCcw className="w-4 h-4 text-[#0E5042] dark:text-[#8DE0CA] shrink-0" />
                <span>48-Hour Re-clean Guarantee: If you’re not delighted, we re-clean for free.</span>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-[#0E5042] hover:bg-[#0A3C31] text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <span>Continue to Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          {step === 'payment' && (
            <div className="space-y-4">
              <div className="text-center pb-2">
                <span className="text-xs uppercase tracking-wider font-bold text-[#69847C]">Total Payable (INR)</span>
                <p className="text-3xl font-black text-[#0C2B24] dark:text-white mt-0.5">
                  ₹{totalAmount.toFixed(2)}
                </p>
                <span className="inline-flex items-center gap-1 text-[11px] text-[#0E5042] dark:text-[#8DE0CA] font-bold mt-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> 256-Bit Bank-Grade Encryption
                </span>
              </div>

              <div className="space-y-2">
                <div
                  onClick={() => setPaymentMethod('upi')}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    paymentMethod === 'upi' 
                      ? 'border-[#0E5042] bg-[#EAF5F2] text-[#0C3E34] ring-1 ring-[#0E5042] dark:bg-[#153D32] dark:text-white' 
                      : 'border-[#E3EFEA] dark:border-[#1A4438] bg-white dark:bg-[#0E2821]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#EAF5F2] dark:bg-[#143D32] text-[#0E5042] dark:text-[#8DE0CA] flex items-center justify-center font-bold text-xs">
                      UPI
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0C2B24] dark:text-white">UPI Payment</p>
                      <p className="text-[10px] text-[#526B63] dark:text-[#9DB9B0]">Google Pay, PhonePe, Paytm, QR</p>
                    </div>
                  </div>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    paymentMethod === 'upi' ? 'border-[#0E5042] bg-[#0E5042]' : 'border-neutral-300'
                  }`}>
                    {paymentMethod === 'upi' && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                </div>

                <div
                  onClick={() => setPaymentMethod('card')}
                  className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                    paymentMethod === 'card' 
                      ? 'border-[#0E5042] bg-[#EAF5F2] text-[#0C3E34] ring-1 ring-[#0E5042] dark:bg-[#153D32] dark:text-white' 
                      : 'border-[#E3EFEA] dark:border-[#1A4438] bg-white dark:bg-[#0E2821]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#EAF5F2] dark:bg-[#143D32] text-[#0E5042] dark:text-[#8DE0CA] flex items-center justify-center">
                      <CreditCard className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#0C2B24] dark:text-white">Debit / Credit Card</p>
                      <p className="text-[10px] text-[#526B63] dark:text-[#9DB9B0]">Visa, Mastercard, RuPay</p>
                    </div>
                  </div>
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    paymentMethod === 'card' ? 'border-[#0E5042] bg-[#0E5042]' : 'border-neutral-300'
                  }`}>
                    {paymentMethod === 'card' && <div className="w-1.5 h-1.5 bg-white rounded-full" />}
                  </div>
                </div>
              </div>

              <button
                type="button"
                disabled={isProcessing}
                onClick={handleCompletePayment}
                className="w-full py-3.5 rounded-full bg-[#0E5042] hover:bg-[#0A3C31] disabled:bg-neutral-300 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                {isProcessing ? 'Confirming Appointment...' : `Pay ₹${totalAmount.toFixed(2)} & Reserve Service`}
              </button>

              <button
                type="button"
                onClick={() => setStep('select_service')}
                className="w-full text-center text-xs text-[#526B63] hover:text-[#0C2B24] dark:hover:text-white pt-1 font-semibold transition-colors"
              >
                ← Back to Service Details
              </button>
            </div>
          )}

          {step === 'confirmed' && confirmedBooking && (
            <div className="space-y-4 text-center">
              <div className="w-14 h-14 rounded-full bg-[#EAF5F2] dark:bg-[#143D32] text-[#0E5042] dark:text-[#8DE0CA] flex items-center justify-center mx-auto border border-[#B6D9CF]">
                <CheckCircle2 className="w-8 h-8 text-[#0E5042] dark:text-[#8DE0CA]" />
              </div>

              <div>
                <h4 className="text-lg font-black text-[#0C2B24] dark:text-white">
                  Appointment Confirmed!
                </h4>
                <p className="text-xs text-[#526B63] dark:text-[#9DB9B0] mt-0.5">
                  Home Easy ID: <span className="font-mono font-bold text-[#0E5042] dark:text-[#8DE0CA]">{confirmedBooking.id}</span>
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#F8FCFA] dark:bg-[#0E2821] border border-[#E3EFEA] dark:border-[#1A4438] text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-[#526B63] dark:text-[#9DB9B0]">Assigned Professional:</span>
                  <span className="font-bold text-[#0C2B24] dark:text-white">{confirmedBooking.providerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526B63] dark:text-[#9DB9B0]">Service:</span>
                  <span className="font-bold text-[#0C2B24] dark:text-white">{confirmedBooking.serviceTitle}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526B63] dark:text-[#9DB9B0]">Scheduled Slot:</span>
                  <span className="font-bold text-[#0C2B24] dark:text-white">{confirmedBooking.scheduledDate} ({confirmedBooking.timeSlot})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526B63] dark:text-[#9DB9B0]">Address:</span>
                  <span className="font-bold text-[#0C2B24] dark:text-white truncate max-w-[200px]">{confirmedBooking.customerAddress}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#526B63] dark:text-[#9DB9B0]">Total Paid:</span>
                  <span className="font-black text-[#0E5042] dark:text-[#8DE0CA]">₹{confirmedBooking.totalAmount}</span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="flex-1 py-3 rounded-full border border-[#D5E4DE] bg-white dark:bg-[#0E2821] text-[#0C2B24] dark:text-white text-xs font-bold hover:bg-[#F8FCFA] flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Printer className="w-3.5 h-3.5" />
                  Print Receipt
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-3 rounded-full bg-[#0E5042] hover:bg-[#0A3C31] text-white text-xs font-bold transition-colors"
                >
                  Done
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
