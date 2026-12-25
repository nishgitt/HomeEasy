import React from 'react';
import { X, Download, Trash2, Film, Clock, CheckCircle2 } from 'lucide-react';
import { downloadClipVideo } from '../utils/downloadHelper';

export default function DownloadHistoryDrawer({
  isOpen,
  onClose,
  savedClips,
  onClearHistory
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 text-slate-100 h-full flex flex-col justify-between shadow-2xl animate-slideLeft">
        <div className="p-6 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold">
              <Download className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-white">
                Saved & Downloaded Clips
              </h3>
              <p className="text-xs text-slate-400">
                {savedClips.length} clips ready in session
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto space-y-3 flex-1">
          {savedClips.length === 0 ? (
            <div className="py-20 text-center text-slate-500">
              <Film className="w-10 h-10 mx-auto mb-3 opacity-40 text-slate-400" />
              <p className="text-sm font-bold text-slate-300">No clips downloaded yet</p>
              <p className="text-xs text-slate-500 mt-1">
                Scan a YouTube or Twitch video and click 'Download MP4' on any funny moment.
              </p>
            </div>
          ) : (
            savedClips.map((item, index) => (
              <div
                key={index}
                className="p-4 rounded-2xl bg-slate-950 border border-slate-800 hover:border-slate-700 transition-all flex items-center justify-between gap-3"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>Saved</span>
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">
                      {item.durationSeconds || 45}s
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white truncate">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">
                    {item.startTime} - {item.endTime}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => downloadClipVideo(item.videoSrc, item.title, "1080p")}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-indigo-600 text-slate-200 hover:text-white transition-all shrink-0"
                  title="Re-download MP4"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {savedClips.length > 0 && (
          <div className="p-6 border-t border-slate-800">
            <button
              onClick={onClearHistory}
              className="w-full py-2.5 rounded-xl border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-red-400 text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Download History</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
