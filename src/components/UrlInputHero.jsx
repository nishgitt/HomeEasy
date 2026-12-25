import React from 'react';
import { 
  Link, 
  Sparkles, 
  ArrowRight, 
  Play, 
  Film, 
  Smile, 
  Flame, 
  Layers, 
  CheckCircle2,
  Video
} from 'lucide-react';

export default function UrlInputHero({
  videoUrl,
  setVideoUrl,
  onAnalyze,
  onSelectSample,
  clipFilter,
  setClipFilter,
  targetRatio,
  setTargetRatio,
  samples
}) {
  return (
    <section className="relative overflow-hidden py-12 sm:py-16 border-b border-slate-800 bg-[#0B0F17]">
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-semibold text-slate-300 mb-6 shadow-sm">
          <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
          <span>AI Audio Laughter & Twitch Chat Peak Detection</span>
          <span className="text-slate-600">•</span>
          <span className="text-indigo-400 font-bold">100% Free Export</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15]">
          Clip the <span className="text-amber-400 underline decoration-amber-500/40 decoration-wavy">Funniest Jokes</span> &{' '}
          <span className="text-indigo-400">Key Moments</span> from Any Video.
        </h1>

        <p className="mt-4 sm:mt-5 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          Paste any YouTube or Twitch stream link. Our AI analyzes pitch spikes, laughter bursts, and chat reactions to extract viral punchlines and key moments with instant MP4 download options.
        </p>

        <div className="mt-8 max-w-3xl mx-auto bg-slate-900/90 border border-slate-800 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md">
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              onAnalyze();
            }}
            className="flex flex-col sm:flex-row items-center gap-2.5"
          >
            <div className="relative flex-1 w-full flex items-center">
              <Link className="w-5 h-5 text-slate-500 ml-3.5 shrink-0" />
              <input
                type="text"
                required
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                placeholder="Paste YouTube or Twitch URL (e.g. youtube.com/watch?v=... or twitch.tv/videos/...)"
                className="w-full px-3.5 py-3.5 text-xs sm:text-sm bg-transparent text-white placeholder:text-slate-500 focus:outline-none"
              />
              {videoUrl && (
                <button
                  type="button"
                  onClick={() => setVideoUrl('')}
                  className="text-xs text-slate-500 hover:text-white mr-3 px-2 py-1 rounded"
                >
                  Clear
                </button>
              )}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 shrink-0 active:scale-95"
            >
              <span>Auto-Clip Video</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <div className="mt-4 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-bold text-[11px] uppercase tracking-wider">Focus:</span>
              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setClipFilter('all')}
                  className={`px-3 py-1 rounded-lg font-bold text-xs transition-all ${
                    clipFilter === 'all' 
                      ? 'bg-slate-800 text-white shadow-xs' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  All Clips
                </button>
                <button
                  type="button"
                  onClick={() => setClipFilter('joke')}
                  className={`px-3 py-1 rounded-lg font-bold text-xs transition-all flex items-center gap-1 ${
                    clipFilter === 'joke' 
                      ? 'bg-amber-500 text-slate-950 shadow-xs' 
                      : 'text-slate-400 hover:text-amber-400'
                  }`}
                >
                  <Smile className="w-3.5 h-3.5" />
                  <span>Jokes & Laughs</span>
                </button>
                <button
                  type="button"
                  onClick={() => setClipFilter('important')}
                  className={`px-3 py-1 rounded-lg font-bold text-xs transition-all flex items-center gap-1 ${
                    clipFilter === 'important' 
                      ? 'bg-indigo-600 text-white shadow-xs' 
                      : 'text-slate-400 hover:text-indigo-400'
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Key Highlights</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-slate-400 font-bold text-[11px] uppercase tracking-wider">Format:</span>
              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800">
                <button
                  type="button"
                  onClick={() => setTargetRatio('9:16')}
                  className={`px-3 py-1 rounded-lg font-bold text-xs transition-all ${
                    targetRatio === '9:16' 
                      ? 'bg-indigo-600 text-white shadow-xs' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  9:16 (Shorts/TikTok)
                </button>
                <button
                  type="button"
                  onClick={() => setTargetRatio('16:9')}
                  className={`px-3 py-1 rounded-lg font-bold text-xs transition-all ${
                    targetRatio === '16:9' 
                      ? 'bg-indigo-600 text-white shadow-xs' 
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  16:9 (Landscape)
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/60 max-w-3xl mx-auto">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
            Or test instantly with these popular video examples:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {samples.map((sample) => (
              <button
                key={sample.id}
                type="button"
                onClick={() => onSelectSample(sample)}
                className="p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-850 border border-slate-800 hover:border-indigo-500/50 text-left transition-all group flex items-start gap-3"
              >
                <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 bg-slate-800">
                  <img
                    src={sample.thumbnail}
                    alt={sample.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                    <Play className="w-3.5 h-3.5 text-white fill-white" />
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded uppercase ${
                    sample.platform === 'twitch' 
                      ? 'bg-purple-900/40 text-purple-300 border border-purple-800/40' 
                      : 'bg-red-900/40 text-red-300 border border-red-800/40'
                  }`}>
                    {sample.platform}
                  </span>
                  <h4 className="text-xs font-bold text-white truncate mt-1 group-hover:text-indigo-400 transition-colors">
                    {sample.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 truncate">
                    {sample.channel} • {sample.clips.length} moments detected
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
