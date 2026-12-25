import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Phone, ExternalLink, Calendar, Navigation, CheckCircle2, AlertCircle } from 'lucide-react';

export default function LocationHours({ onOpenReservation }) {
  const [isOpenNow, setIsOpenNow] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  useEffect(() => {
    const checkOpenStatus = () => {
      const now = new Date();
      const day = now.getDay(); // 0: Sun, 1: Mon, 2: Tue, ...
      const hour = now.getHours();

      // Schedule: Closed Monday. Tue-Sun 8 AM to 10 PM (8:00 to 22:00)
      if (day === 1) {
        setIsOpenNow(false);
        setStatusMessage('Closed Today (Monday) • Opens Tue at 8:00 AM');
      } else if (hour >= 8 && hour < 22) {
        setIsOpenNow(true);
        setStatusMessage('OPEN NOW • Closes at 10:00 PM');
      } else {
        setIsOpenNow(false);
        setStatusMessage('CLOSED NOW • Opens at 8:00 AM');
      }
    };

    checkOpenStatus();
    const interval = setInterval(checkOpenStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const hoursSchedule = [
    { day: 'Tuesday – Friday', hours: '8:00 AM – 10:00 PM' },
    { day: 'Saturday – Sunday', hours: '8:00 AM – 10:30 PM' },
    { day: 'Monday', hours: 'Closed for Deep Cleaning' },
  ];

  return (
    <section id="location" className="py-20 bg-sand-100/50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-16">
          <span className="text-xs uppercase tracking-widest font-bold text-terracotta-600 bg-terracotta-50 px-3 py-1 rounded-full inline-block border border-terracotta-200">
            Visit Us
          </span>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-espresso-800">
            Location & Opening Hours
          </h2>
          <p className="text-espresso-600 font-light text-base">
            Easily accessible for a quick drive from Hyderabad city or a cozy weekend hangout.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Opening Hours & Contact Card */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-8 border border-sand-200 shadow-warm flex flex-col justify-between space-y-6">
            
            <div className="space-y-6">
              {/* Dynamic Status Pill */}
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold ${
                  isOpenNow
                    ? 'bg-sage-100 text-sage-800 border border-sage-300'
                    : 'bg-amber-100 text-amber-900 border border-amber-300'
                }`}
              >
                {isOpenNow ? (
                  <CheckCircle2 className="w-4 h-4 text-sage-600" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-amber-600" />
                )}
                <span>{statusMessage}</span>
              </div>

              {/* Hours Schedule Table */}
              <div className="space-y-3 pt-2">
                <h3 className="font-serif text-xl font-bold text-espresso-800 flex items-center gap-2">
                  <Clock className="w-5 h-5 text-terracotta-500" />
                  <span>Opening Hours</span>
                </h3>
                <div className="divide-y divide-sand-100 text-sm">
                  {hoursSchedule.map((item) => (
                    <div key={item.day} className="py-2.5 flex justify-between items-center text-espresso-700">
                      <span className="font-medium">{item.day}</span>
                      <span className={`font-semibold ${item.hours === 'Closed for Deep Cleaning' ? 'text-terracotta-600' : ''}`}>
                        {item.hours}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Address Details */}
              <div className="space-y-3 pt-4 border-t border-sand-200">
                <h3 className="font-serif text-xl font-bold text-espresso-800 flex items-center gap-2">
                  <MapPin className="w-5 h-5 text-terracotta-500" />
                  <span>Our Location</span>
                </h3>
                <p className="text-sm text-espresso-600 leading-relaxed font-light">
                  Thukkuguda, Imamguda, Sreenagar,<br />
                  Telangana 501359, India
                </p>
                <div className="text-xs text-espresso-500 font-mono bg-sand-100 p-2.5 rounded-xl inline-block">
                  Plus Code: 5FVG+G5 Imamguda, Telangana
                </div>
              </div>

              {/* Phone */}
              <div className="pt-2">
                <a
                  href="tel:09533963121"
                  className="flex items-center gap-3 text-sm font-semibold text-espresso-800 hover:text-terracotta-600 transition-colors"
                >
                  <div className="w-9 h-9 rounded-full bg-terracotta-100 text-terracotta-600 flex items-center justify-center">
                    <Phone className="w-4 h-4" />
                  </div>
                  <span>+91 095339 63121</span>
                </a>
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="pt-4 space-y-3">
              <button
                onClick={onOpenReservation}
                className="w-full bg-terracotta-500 hover:bg-terracotta-600 text-cream-50 py-3 rounded-2xl font-medium shadow-md transition-all flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve a Table</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href="https://maps.google.com/?q=Autumn+Leaf+Cafe+Thukkuguda+Imamguda+Telangana"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-sand-100 hover:bg-sand-200 text-espresso-800 py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Navigation className="w-3.5 h-3.5 text-terracotta-500" />
                  <span>Get Directions</span>
                </a>

                <a
                  href="https://www.swiggy.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-amber-500 hover:bg-amber-600 text-white py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Order on Swiggy</span>
                </a>
              </div>
            </div>

          </div>

          {/* Map Preview iframe container */}
          <div className="lg:col-span-7 bg-white rounded-3xl overflow-hidden border border-sand-200 shadow-warm relative min-h-[380px]">
            <iframe
              title="Autumn Leaf Cafe Location Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15243.687298647035!2d78.4716765!3d17.2227181!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcbb71891a27e7d%3A0x6b77cd8ff71cb87a!2sThukkuguda%2C%20Telangana%20501359!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="w-full h-full min-h-[380px] border-0"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
