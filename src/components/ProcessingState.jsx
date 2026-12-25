import React, { useEffect, useState } from 'react';
import { Sparkles, Activity, CheckCircle2, Mic, MessageSquare, Scissors } from 'lucide-react';

export default function ProcessingState({ onComplete, videoTitle }) {
  const [progress, setProgress] = useState(15);
  const [currentStage, setCurrentStage] = useState(0);

  const STAGES = [
    { title: "Extracting Audio Waveform", desc: "Analyzing multi-frequency track and speaker stems", icon: Mic },
    { title: "Laughter & Pitch Spike Detection", desc: "Isolating high-frequency laughter bursts (320-480 Hz)", icon: Activity },
    { title: "Chat Reaction & Hype Heatmap", desc: "Scanning chat spikes (KEKW, LULW, LOL, POG)", icon: MessageSquare },
    { title: "Punchline Slicing & Auto-Captions", desc: "Generating timestamp ranges and vertical framing", icon: Scissors },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onComplete, 400);
          return 100;
        }
        const next = prev + 18;
        if (next > 75) setCurrentStage(3);
        else if (next > 50) setCurrentStage(2);
        else if (next > 25) setCurrentStage(1);
        return next;
      });
    }, 450);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div className="py-16 max-w-2xl mx-auto px-4 text-center animate-fadeIn">
      <div className="w-16 h-16 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mx-auto mb-6 shadow-xl animate-pulse">
        <Sparkles className="w-8 h-8" />
      </div>

      <h3 className="text-2xl font-black text-white tracking-tight">
        Analyzing Video for Funny Jokes & Highlights
      </h3>
      <p className="text-sm text-slate-400 mt-2 max-w-md mx-auto line-clamp-1">
        {videoTitle || "Selected video"}
      </p>

      <div className="mt-8 bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl">
        <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
          <span>AI Highlight Clipper Engine</span>
          <span className="text-indigo-400 font-mono font-bold text-sm">{Math.min(100, progress)}%</span>
        </div>

        <div className="w-full h-3 rounded-full bg-slate-950 overflow-hidden p-0.5 border border-slate-800 mb-6">
          <div 
            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-amber-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="space-y-3 text-left">
          {STAGES.map((stg, idx) => {
            const Icon = stg.icon;
            const isDone = currentStage > idx;
            const isCurrent = currentStage === idx;

            return (
              <div 
                key={idx}
                className={`p-3 rounded-2xl border transition-all flex items-center gap-3.5 ${
                  isCurrent 
                    ? 'border-indigo-500/50 bg-indigo-950/20 text-white' 
                    : isDone 
                      ? 'border-slate-800 bg-slate-950/40 text-slate-400' 
                      : 'border-slate-900 bg-transparent text-slate-600'
                }`}
              >
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                  isDone 
                    ? 'bg-emerald-500/20 text-emerald-400' 
                    : isCurrent 
                      ? 'bg-indigo-600 text-white animate-spin' 
                      : 'bg-slate-800 text-slate-600'
                }`}>
                  {isDone ? <CheckCircle2 className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold truncate text-slate-200">
                    {stg.title}
                  </p>
                  <p className="text-[11px] text-slate-400 truncate">
                    {stg.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
