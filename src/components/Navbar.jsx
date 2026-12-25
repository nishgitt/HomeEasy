import React from 'react';
import { Scissors, Download, Sun, Moon, Sparkles, Video } from 'lucide-react';

export default function Navbar({ 
  savedClipsCount = 0, 
  onOpenSavedDrawer,
  darkMode,
  setDarkMode,
  onResetToInput
}) {
  return (
    <header className="sticky top-0 z-40 bg-[#0B0F17]/95 dark:bg-[#0B0F17]/95 backdrop-blur-md border-b border-slate-800 text-slate-100 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <button 
            onClick={onResetToInput}
            className="flex items-center gap-3 text-left group focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <Scissors className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xl font-black tracking-tight text-white">
                  Clip<span className="text-indigo-400">Pulse</span>
                </span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  AI
                </span>
              </div>
              <span className="block text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                Video & Twitch Joke Clipper
              </span>
            </div>
          </button>

          <div className="hidden md:flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs text-slate-300">
              <span className="flex items-center gap-1 font-semibold text-red-400">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                YouTube
              </span>
              <span className="text-slate-600">•</span>
              <span className="flex items-center gap-1 font-semibold text-purple-400">
                <span className="w-2 h-2 rounded-full bg-purple-500" />
                Twitch VODs & Streams
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={onOpenSavedDrawer}
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200 text-xs font-bold transition-all shadow-sm"
            >
              <Download className="w-4 h-4 text-indigo-400" />
              <span>Downloads</span>
              {savedClipsCount > 0 && (
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-black flex items-center justify-center">
                  {savedClipsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 rounded-xl border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 transition-colors"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
