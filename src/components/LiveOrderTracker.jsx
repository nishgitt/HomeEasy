import React, { useState, useEffect } from 'react';
import { 
  X, 
  CheckCircle2, 
  Clock, 
  Flame, 
  Bike, 
  Sparkles, 
  MapPin, 
  Phone, 
  ChefHat,
  RefreshCw,
  PartyPopper
} from 'lucide-react';
import confetti from 'canvas-confetti';

const STAGES = [
  { id: 'PLACED', title: 'Order Placed', desc: 'Received by the kitchen', icon: CheckCircle2 },
  { id: 'ACCEPTED', title: 'Chef Accepted', desc: 'Prepping fresh spices & pan', icon: ChefHat },
  { id: 'COOKING', title: 'Cooking Now', desc: 'Simmering in small batches', icon: Flame },
  { id: 'ON_THE_WAY', title: 'On The Way', desc: 'Hot & fresh neighborhood courier', icon: Bike },
  { id: 'DELIVERED', title: 'Delivered', desc: 'Enjoy your home-cooked meal!', icon: Sparkles }
];

export default function LiveOrderTracker({ 
  order, 
  onClose, 
  onSimulateNextStatus 
}) {
  if (!order) return null;

  const currentStatus = (order.status || 'PLACED').toUpperCase();
  const currentStageIndex = STAGES.findIndex(s => s.id === currentStatus);
  const activeIndex = currentStageIndex >= 0 ? currentStageIndex : 0;

  useEffect(() => {
    if (currentStatus === 'DELIVERED') {
      try {
        confetti({
          particleCount: 80,
          spread: 60,
          origin: { y: 0.5 }
        });
      } catch (e) {}
    }
  }, [currentStatus]);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="min-h-screen px-4 py-8 flex items-center justify-center">
        
        <div className="bg-[#FAF8F5] dark:bg-stone-950 w-full max-w-2xl rounded-3xl sm:rounded-[36px] overflow-hidden shadow-2xl border border-stone-200 dark:border-stone-800 relative transition-colors">
          
          {/* Header */}
          <div className="p-6 bg-gradient-to-r from-orange-600 to-orange-500 text-white flex items-center justify-between">
            <div className="space-y-1">
              <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[11px] font-black uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
                Live Kitchen Radar
              </div>
              <h3 className="text-xl sm:text-2xl font-black tracking-tight">
                Order #{order.id} Tracking
              </h3>
              <p className="text-xs text-orange-100 font-medium">
                Cooking with love by <span className="font-bold text-white">{order.chefName}</span>
              </p>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-black/20 hover:bg-black/40 text-white flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* ETA & Status Banner */}
          <div className="p-6 pb-2 border-b border-stone-200/70 dark:border-stone-800 bg-white dark:bg-stone-900 transition-colors">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-orange-50/80 dark:bg-orange-950/40 border border-orange-100 dark:border-orange-800/60">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-orange-600 text-white flex items-center justify-center shadow-md shadow-orange-600/20">
                  <Clock className="w-6 h-6 animate-pulse" />
                </div>
                <div>
                  <div className="text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider">Estimated Delivery</div>
                  <div className="text-xl font-black text-stone-900 dark:text-white">
                    {currentStatus === 'DELIVERED' ? 'Arrived & Enjoyed!' : '25 - 35 Minutes'}
                  </div>
                </div>
              </div>

              {/* Simulation Helper Button */}
              {currentStatus !== 'DELIVERED' && (
                <button
                  onClick={() => onSimulateNextStatus(order.id, currentStatus)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white dark:bg-stone-800 hover:bg-stone-50 dark:hover:bg-stone-700 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-200 text-xs font-bold shadow-sm transition-all active:scale-95"
                  title="Advance order status to next stage (demo feature)"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
                  <span>Advance Status (Demo)</span>
                </button>
              )}
            </div>
          </div>

          {/* 5-Step Pipeline */}
          <div className="p-6 bg-white dark:bg-stone-900 space-y-6 transition-colors">
            <div className="relative pl-6 sm:pl-8 space-y-7 border-l-2 border-orange-200 dark:border-stone-800 ml-4 my-2">
              {STAGES.map((stage, idx) => {
                const isPassed = idx < activeIndex;
                const isCurrent = idx === activeIndex;
                const IconComponent = stage.icon;

                return (
                  <div key={stage.id} className="relative flex items-start justify-between group">
                    
                    {/* Node Dot / Icon */}
                    <div 
                      className={`absolute -left-[35px] sm:-left-[43px] w-9 h-9 rounded-2xl flex items-center justify-center border-2 transition-all ${
                        isCurrent
                          ? 'bg-orange-600 border-orange-600 text-white shadow-lg shadow-orange-600/30 scale-110'
                          : isPassed
                          ? 'bg-emerald-600 border-emerald-600 text-white'
                          : 'bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-300 dark:text-stone-600'
                      }`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>

                    {/* Stage Text */}
                    <div className="pl-3 min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className={`text-sm font-black ${
                          isCurrent ? 'text-orange-600 dark:text-orange-400 text-base' : isPassed ? 'text-stone-900 dark:text-white' : 'text-stone-400 dark:text-stone-600'
                        }`}>
                          {stage.title}
                        </h4>
                        {isCurrent && (
                          <span className="text-[10px] font-black uppercase tracking-wider bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 px-2 py-0.5 rounded-full animate-pulse">
                            Current Stage
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                        {stage.desc}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Summary & Destination */}
          <div className="p-6 bg-stone-50 dark:bg-stone-950/60 border-t border-stone-200 dark:border-stone-800 space-y-4 transition-colors">
            
            {/* Delivery Details */}
            <div className="bg-white dark:bg-stone-900 p-4 rounded-2xl border border-stone-200 dark:border-stone-800 space-y-2 text-xs">
              <div className="flex items-center justify-between text-stone-500 dark:text-stone-400 font-semibold border-b border-stone-100 dark:border-stone-800 pb-2">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-orange-600 dark:text-orange-400" />
                  Delivering to: <strong className="text-stone-800 dark:text-stone-100">{order.customerName}</strong>
                </span>
                <span>{order.customerPhone}</span>
              </div>
              <p className="text-stone-600 dark:text-stone-300">
                {order.customerAddress}
              </p>
              {order.deliveryInstructions && (
                <p className="text-[11px] text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 p-2 rounded-xl border border-amber-100 dark:border-amber-800/50">
                  Note to Chef: "{order.deliveryInstructions}"
                </p>
              )}
            </div>

            {/* Dishes in Order */}
            <div className="bg-white dark:bg-stone-900 p-4 rounded-2xl border border-stone-200 dark:border-stone-800 space-y-2 text-xs">
              <div className="font-bold text-stone-900 dark:text-white border-b border-stone-100 dark:border-stone-800 pb-2 flex justify-between">
                <span>Dishes</span>
                <span>Subtotal: ₹{Math.round(order.subtotal || 0)}</span>
              </div>
              <div className="divide-y divide-stone-100 dark:divide-stone-800">
                {(order.items || []).map((it, idx) => (
                  <div key={idx} className="py-1.5 flex justify-between text-stone-700 dark:text-stone-300">
                    <span>{it.quantity}x {it.dishName}</span>
                    <span className="font-bold text-stone-900 dark:text-white">₹{Math.round(it.totalPrice || (it.unitPrice * it.quantity))}</span>
                  </div>
                ))}
              </div>
              <div className="pt-2 border-t border-stone-100 dark:border-stone-800 flex justify-between font-black text-sm text-stone-900 dark:text-white">
                <span>Total (incl. delivery)</span>
                <span className="text-orange-600 dark:text-orange-400">₹{Math.round(order.total || 0)}</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onClose}
                className="w-full bg-orange-600 hover:bg-orange-500 text-white font-bold py-3 px-4 rounded-2xl text-xs transition-colors shadow-sm"
              >
                Done / Back to Home
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
