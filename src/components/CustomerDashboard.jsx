import React from 'react';
import { Calendar, Clock, MapPin, BadgeCheck, AlertCircle } from 'lucide-react';

export default function CustomerDashboard({ bookings, onOpenEmergency }) {
  return (
    <div className="py-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 bg-[#F8FCFA] dark:bg-[#081C17] text-[#1A3029] dark:text-white transition-colors">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#E3EFEA] dark:border-[#153B30]">
        <div>
          <h2 className="text-2xl font-black text-[#0C2B24] dark:text-white tracking-tight">
            My Service Appointments
          </h2>
          <p className="text-xs sm:text-sm text-[#526B63] dark:text-[#9DB9B0] mt-0.5">
            Track active service visits and view digital receipts.
          </p>
        </div>

        <button
          onClick={onOpenEmergency}
          className="self-start sm:self-auto px-4 py-2.5 rounded-full bg-[#0E5042] hover:bg-[#0A3C31] text-white font-bold text-xs shadow-sm flex items-center gap-1.5 transition-all"
        >
          <AlertCircle className="w-3.5 h-3.5" />
          <span>Need 30-Min Emergency Repair?</span>
        </button>
      </div>

      <div className="space-y-4">
        {bookings.length === 0 ? (
          <div className="py-16 text-center bg-white dark:bg-[#0E2821] rounded-3xl border border-[#E3EFEA] dark:border-[#1A4438] p-8 shadow-xs">
            <Calendar className="w-8 h-8 text-[#526B63] mx-auto mb-2" />
            <h4 className="text-sm font-bold text-[#0C2B24] dark:text-white">No appointments scheduled</h4>
            <p className="text-xs text-[#526B63] mt-0.5">Explore certified technicians to book your first service.</p>
          </div>
        ) : (
          bookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white dark:bg-[#0E2821] rounded-3xl p-5 sm:p-6 border border-[#E3EFEA] dark:border-[#1A4438] shadow-xs space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#EAF2EE] dark:border-[#153B30] text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-[#0C2B24] dark:text-white">{booking.id}</span>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#EAF5F2] text-[#0C3E34] dark:bg-[#153D32] dark:text-[#E2F3EE]">
                    {booking.status}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-[#526B63]">Total:</span>
                  <span className="font-black text-sm text-[#0C2B24] dark:text-white">
                    ₹{booking.totalAmount}
                  </span>
                  <span className="text-[10px] text-[#0E5042] font-bold bg-[#EAF5F2] dark:bg-[#153D32] px-2 py-0.5 rounded-full">
                    Paid Online
                  </span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black text-[#0C2B24] dark:text-white">
                      {booking.providerName}
                    </span>
                    <BadgeCheck className="w-4 h-4 text-[#0E5042] dark:text-[#8DE0CA]" />
                  </div>

                  <p className="text-xs font-semibold text-[#324B43] dark:text-[#B4D5CB]">
                    {booking.serviceTitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-[#526B63] dark:text-[#9DB9B0] pt-0.5">
                    <span className="flex items-center gap-1 font-semibold text-[#0C2B24] dark:text-white">
                      <Clock className="w-3.5 h-3.5 text-[#0E5042]" />
                      {booking.scheduledDate} ({booking.timeSlot})
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#0E5042]" />
                      {booking.customerAddress}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
