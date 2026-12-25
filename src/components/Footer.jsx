import React from 'react';
import { Scissors, ShieldCheck, Video, Download, Sparkles } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#090D14] border-t border-slate-800 text-slate-400 text-xs py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800/80">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-bold">
                <Scissors className="w-4 h-4" />
              </div>
              <span className="text-lg font-black text-white">
                Clip<span className="text-indigo-400">Pulse</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Automated video highlight and joke clipping platform for content creators, meme channels, and streamers. Compatible with YouTube VODs and Twitch broadcasts.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-200">
              Highlight Types
            </h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>Stand-up Comedy Jokes & Punchlines</li>
              <li>Twitch Jumpscares & Streamer Wheezes</li>
              <li>Podcast Banter & Funny Rants</li>
              <li>1v4 Clutch Gaming Plays</li>
              <li>Viral Soundbites for TikTok & Shorts</li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-200">
              Export Formats
            </h4>
            <ul className="space-y-1.5 text-slate-400">
              <li>9:16 Vertical Short (1080x1920)</li>
              <li>16:9 Landscape Video (1920x1080)</li>
              <li>60 FPS High-Bitrate H.264 MP4</li>
              <li>Auto-Generated Burned-In Captions</li>
              <li>Fast Lossless Client-Side Download</li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-200">
              Free & Creator Friendly
            </h4>
            <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 space-y-1.5">
              <div className="flex items-center gap-1.5 font-bold text-slate-200">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Zero Watermarks</span>
              </div>
              <p className="text-[11px] text-slate-400">
                All downloaded MP4 clips are 100% clean, unwatermarked, and ready to upload directly to Shorts, TikTok, or Reels.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-slate-500 text-[11px]">
          <p>© 2026 ClipPulse AI Video Technologies. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="hover:text-slate-300 cursor-pointer transition-colors">Privacy Policy</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer transition-colors">Terms of Service</span>
            <span>•</span>
            <span className="hover:text-slate-300 cursor-pointer transition-colors">Fair Use Guidelines</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
