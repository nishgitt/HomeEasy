import React from 'react';
import { 
  Flame, 
  ChefHat, 
  ShieldCheck, 
  MapPin, 
  Heart, 
  ArrowRight,
  Instagram,
  Twitter,
  Mail
} from 'lucide-react';

export default function CookedFooter({ onSelectLocality, onOpenChefOnboarding }) {
  const coverageAreas = [
    "Indiranagar", "Koramangala", "HSR Layout", 
    "Whitefield", "Bandra West", "Juhu", 
    "Powai", "Jayanagar"
  ];

  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Onboarding Callout Card */}
        <div className="bg-gradient-to-r from-orange-950 via-stone-900 to-stone-900 border border-orange-500/30 rounded-3xl p-6 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 text-orange-400 font-black text-xs uppercase tracking-wider">
              <ChefHat className="w-4 h-4" />
              <span>Cooked Kitchen Network</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Are you a passionate home cook?
            </h3>
            <p className="text-xs sm:text-sm text-stone-400 max-w-xl font-normal">
              Turn your family's secret recipes into a thriving micro-business. We handle discovery, delivery logistics, and packaging while you focus purely on cooking.
            </p>
          </div>

          <button
            onClick={() => alert("Thank you for your interest! Cooked Chef Onboarding is live in Bengaluru & Mumbai. Contact partner@cooked.kitchen to get your kitchen verified.")}
            className="bg-orange-600 hover:bg-orange-500 text-white font-black px-6 py-3.5 rounded-2xl text-xs sm:text-sm transition-all shadow-lg shadow-orange-600/30 flex items-center gap-2 flex-shrink-0 active:scale-95"
          >
            <span>Apply as a Home Chef</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Main Footer Columns */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Col 1: Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-orange-600 flex items-center justify-center text-white shadow-md shadow-orange-600/30">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Cook<span className="text-orange-500">ed</span>
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed font-normal">
              Hyperlocal home chef discovery platform. Connecting discerning food lovers with authentic, small-batch heirloom cooking.
            </p>
            <div className="flex items-center gap-3 text-stone-400">
              <a href="#" className="hover:text-orange-400 transition-colors"><Instagram className="w-4 h-4" /></a>
              <a href="#" className="hover:text-orange-400 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="hover:text-orange-400 transition-colors"><Mail className="w-4 h-4" /></a>
            </div>
          </div>

          {/* Col 2: Active Neighborhoods */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-orange-500" />
              Active Neighborhoods
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-xs text-stone-400">
              {coverageAreas.map(area => (
                <button
                  key={area}
                  onClick={() => onSelectLocality && onSelectLocality(area)}
                  className="text-left hover:text-orange-400 transition-colors"
                >
                  {area}
                </button>
              ))}
            </div>
          </div>

          {/* Col 3: Kitchen Standards */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              Hygiene & Quality Standard
            </div>
            <ul className="text-xs text-stone-400 space-y-2">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>100% In-Person Kitchen Inspections</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Cold-Pressed Oils & Organic Ghee</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Zero Artificial Preservatives</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>FSSAI Registered Cooks</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Platform Mission */}
          <div className="space-y-3">
            <div className="text-xs font-bold text-white uppercase tracking-wider">
              Our Food Promise
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              We believe food made with heartfelt intention in a home kitchen will always taste richer than industrial restaurant chains.
            </p>
            <div className="pt-2 text-[11px] text-stone-500 flex items-center gap-1">
              <span>Made with love for home food</span>
              <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" />
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-stone-900 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© 2026 Cooked Technologies, Inc. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-stone-300 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-stone-300 transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-stone-300 transition-colors">FSSAI Compliance</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
