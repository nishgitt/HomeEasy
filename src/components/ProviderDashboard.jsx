import React, { useState } from 'react';
import { 
  BadgeCheck, 
  Power, 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  Phone, 
  Star, 
  User
} from 'lucide-react';

export default function ProviderDashboard({ 
  provider, 
  bookings, 
  onUpdateBookingStatus, 
  onToggleAvailability,
  onOpenPartnerModal
}) {
  const [isOnline, setIsOnline] = useState(provider?.isAvailable ?? true);

  const handleToggle = () => {
    const next = !isOnline;
    setIsOnline(next);
    if (onToggleAvailability) onToggleAvailability(provider.id, next);
  };

  const myBookings = bookings.filter(b => b.providerId === provider?.id || b.providerName === provider?.name);
  const activeBookings = myBookings.filter(b => b.status === 'CONFIRMED' || b.status === 'IN_PROGRESS');
  const completedBookings = myBookings.filter(b => b.status === 'COMPLETED');

  const totalEarnings = completedBookings.reduce((sum, b) => sum + (b.totalAmount || 399), 0) + 14800;

  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 animate-fadeIn bg-[#FAFAFA] dark:bg-black text-neutral-900 dark:text-white transition-colors">
      
      {/* Partner Banner */}
      <div className="bg-white dark:bg-neutral-950 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-5">
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <img
              src={provider?.avatarUrl || "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=500&auto=format&fit=crop&q=80"}
              alt={provider?.name}
              className="w-16 h-16 rounded-2xl object-cover border border-neutral-200 dark:border-neutral-800"
            />
            <span className="absolute -bottom-1 -right-1 w-5 h-5 bg-black text-white dark:bg-white dark:text-black rounded-full flex items-center justify-center border-2 border-white dark:border-black">
              <BadgeCheck className="w-3.5 h-3.5" />
            </span>
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-bold text-neutral-950 dark:text-white">
                {provider?.name || "Rajesh Kumar"}
              </h2>
              <span className="px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-300 text-xs font-semibold border border-neutral-200 dark:border-neutral-800">
                {provider?.tradeTitle || provider?.category}
              </span>
            </div>

            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
              ID: <strong className="text-neutral-900 dark:text-white">Aadhaar Verified ({provider?.idNumber})</strong> • {provider?.locality || "MVP Colony"}, Andhra Pradesh
            </p>

            <div className="flex items-center gap-3 mt-2 text-xs">
              <span className="flex items-center gap-1 font-bold text-neutral-900 dark:text-white">
                <Star className="w-3.5 h-3.5 fill-black text-black dark:fill-white dark:text-white" />
                {provider?.rating || 4.9} ({provider?.reviewCount || 142} reviews)
              </span>
              <span className="text-neutral-300 dark:text-neutral-700">•</span>
              <span className="text-neutral-700 dark:text-neutral-300 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Police & Background Clear
              </span>
            </div>
          </div>
        </div>

        {/* Dispatch Availability Switch */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 self-start md:self-auto">
          <div>
            <p className="text-xs font-bold text-neutral-900 dark:text-white">
              Dispatch Status
            </p>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400">
              {isOnline ? "Receiving new customer visits" : "Offline / Off Duty"}
            </p>
          </div>

          <button
            onClick={handleToggle}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm ${
              isOnline
                ? 'bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200'
                : 'bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-400 hover:text-black dark:hover:text-white'
            }`}
          >
            <Power className="w-3.5 h-3.5" />
            <span>{isOnline ? 'Online' : 'Offline'}</span>
          </button>
        </div>

      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-neutral-950 p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Completed Visits</span>
          <p className="text-2xl font-bold text-neutral-950 dark:text-white mt-1">
            {completedBookings.length + (provider?.completedJobs || 384)}
          </p>
          <span className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-1 block">99.1% on-time record</span>
        </div>

        <div className="bg-white dark:bg-neutral-950 p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Total Net Payout</span>
          <p className="text-2xl font-bold text-neutral-950 dark:text-white mt-1">
            ₹{totalEarnings.toLocaleString('en-IN')}
          </p>
          <span className="text-[11px] text-neutral-400 dark:text-neutral-500 mt-1 block">Weekly direct bank transfer</span>
        </div>

        <div className="bg-white dark:bg-neutral-950 p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Customer Rating</span>
          <p className="text-2xl font-bold text-neutral-950 dark:text-white mt-1 flex items-center gap-1">
            <Star className="w-5 h-5 fill-black text-black dark:fill-white dark:text-white" />
            {provider?.rating || 4.9}
          </p>
          <span className="text-[11px] text-neutral-400 dark:text-neutral-500 mt-1 block">From 142 verified reviews</span>
        </div>

        <div className="bg-white dark:bg-neutral-950 p-5 rounded-2xl border border-neutral-200 dark:border-neutral-800 shadow-xs">
          <span className="text-xs text-neutral-500 dark:text-neutral-400 font-medium">Scheduled Appointments</span>
          <p className="text-2xl font-bold text-neutral-950 dark:text-white mt-1">
            {activeBookings.length}
          </p>
          <span className="text-[11px] text-neutral-400 dark:text-neutral-500 mt-1 block">Scheduled for today</span>
        </div>
      </div>

      {/* Bookings Queue */}
      <div className="bg-white dark:bg-neutral-950 rounded-2xl p-6 border border-neutral-200 dark:border-neutral-800 shadow-sm space-y-4">
        <div className="flex items-center justify-between pb-4 border-b border-neutral-100 dark:border-neutral-900">
          <div>
            <h3 className="text-base font-bold text-neutral-950 dark:text-white">
              Service Queue & Active Jobs
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Manage client visits, update progress status, and confirm completed repairs.
            </p>
          </div>
          <span className="px-3 py-1 rounded-full bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white text-xs font-bold border border-neutral-200 dark:border-neutral-800">
            {activeBookings.length} Active
          </span>
        </div>

        {activeBookings.length === 0 ? (
          <div className="py-12 text-center text-neutral-400 text-xs">
            No active jobs in your queue. Keep your dispatch status 'Online' to receive nearby customer calls.
          </div>
        ) : (
          <div className="space-y-3">
            {activeBookings.map(b => (
              <div
                key={b.id}
                className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-neutral-900 dark:text-white">{b.id}</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 border border-neutral-300 dark:border-neutral-700">
                      {b.status}
                    </span>
                    {b.isEmergency && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-black text-white dark:bg-white dark:text-black">
                        Priority SOS
                      </span>
                    )}
                  </div>
                  <h4 className="font-bold text-sm text-neutral-950 dark:text-white">
                    {b.serviceTitle || b.serviceDescription}
                  </h4>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-neutral-400" /> {b.customerName}
                    </span>
                    <span className="text-neutral-300 dark:text-neutral-700">•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-neutral-400" /> {b.scheduledDate} ({b.timeSlot})
                    </span>
                    <span className="text-neutral-300 dark:text-neutral-700">•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-neutral-400" /> {b.customerAddress}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    onClick={() => onUpdateBookingStatus(b.id, 'COMPLETED')}
                    className="flex-1 sm:flex-none py-2 px-4 rounded-xl bg-black hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-200 dark:text-black font-bold text-xs transition-colors shadow-sm"
                  >
                    Mark Job Completed
                  </button>
                  <a
                    href={`tel:${b.customerPhone}`}
                    className="p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-800 dark:text-white"
                    title="Call Customer"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
