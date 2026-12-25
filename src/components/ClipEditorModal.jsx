import React, { useState, useRef } from 'react';
import { 
  X, 
  Download, 
  Play, 
  Pause, 
  Scissors, 
  Sparkles, 
  Sliders, 
  Check, 
  Volume2, 
  VolumeX,
  Type
} from 'lucide-react';
import { downloadClipVideo } from '../utils/downloadHelper';

export default function ClipEditorModal({ 
  clip, 
  isOpen, 
  onClose, 
  onSaveToDownloads 
}) {
  if (!isOpen || !clip) return null;

  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [startSec, setStartSec] = useState(clip.startSeconds || 0);
  const [endSec, setEndSec] = useState(clip.endSeconds || 45);
  const [aspectRatio, setAspectRatio] = useState(clip.aspectRatio || '9:16');
  const [captionStyle, setCaptionStyle] = useState(clip.captionStyle || 'yellow');
  const [resolution, setResolution] = useState('1080p');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadDone, setDownloadDone] = useState(false);

  const duration = Math.max(1, endSec - startSec);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleExportDownload = async () => {
    setIsDownloading(true);
    try {
      const customTitle = `${clip.title}_Trimmed_${duration}s`;
      await downloadClipVideo(clip.videoSrc, customTitle, resolution);
      setDownloadDone(true);
      if (onSaveToDownloads) {
        onSaveToDownloads({
          ...clip,
          title: customTitle,
          durationSeconds: duration,
          startSeconds: startSec,
          endSeconds: endSec,
          aspectRatio
        });
      }
      setTimeout(() => {
        setDownloadDone(false);
        onClose();
      }, 1500);
    } catch (e) {
      console.error(e);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl text-slate-100 flex flex-col lg:flex-row max-h-[92vh]">
        <div className="lg:w-7/12 bg-black flex flex-col items-center justify-center p-4 relative group">
          <div className={`transition-all duration-300 flex items-center justify-center relative overflow-hidden rounded-2xl border border-slate-800 ${
            aspectRatio === '9:16' ? 'aspect-[9/16] h-[380px] lg:h-[460px]' : 'aspect-video w-full'
          }`}>
            <video
              ref={videoRef}
              src={clip.videoSrc}
              className="w-full h-full object-cover"
              loop
              playsInline
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            />

            <div 
              onClick={togglePlay}
              className="absolute inset-0 bg-black/20 hover:bg-black/10 cursor-pointer flex items-center justify-center"
            >
              {!isPlaying && (
                <div className="w-14 h-14 rounded-2xl bg-indigo-600/90 text-white flex items-center justify-center shadow-xl">
                  <Play className="w-6 h-6 fill-white ml-0.5" />
                </div>
              )}
            </div>

            {aspectRatio === '9:16' && (
              <div className="absolute bottom-8 left-4 right-4 pointer-events-none text-center">
                <span className={`inline-block font-black text-xs sm:text-sm px-3 py-1.5 rounded-lg shadow-xl ${
                  captionStyle === 'yellow' 
                    ? 'bg-amber-400 text-slate-950 -rotate-1' 
                    : captionStyle === 'white' 
                      ? 'bg-white text-slate-950' 
                      : 'bg-black/80 text-white border border-slate-700'
                }`}>
                  "{clip.transcript}"
                </span>
              </div>
            )}
          </div>

          <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
            <span className="text-xs font-black bg-indigo-600 text-white px-2.5 py-1 rounded-full shadow-md">
              {aspectRatio} Preview
            </span>
            <span className="text-xs font-mono font-bold bg-black/80 text-white px-2.5 py-1 rounded-full border border-slate-800">
              Trim: {duration}s
            </span>
          </div>
        </div>

        <div className="lg:w-5/12 p-6 flex flex-col justify-between overflow-y-auto space-y-6">
          <div>
            <div className="flex items-start justify-between gap-3 pb-4 border-b border-slate-800">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{clip.humorScore}% Laughter Score</span>
                </span>
                <h3 className="text-base font-extrabold text-white mt-1 leading-snug">
                  {clip.title}
                </h3>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-5 pt-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>1. Aspect Ratio Format</span>
                  <span className="text-indigo-400 font-semibold">{aspectRatio === '9:16' ? 'TikTok / Shorts / Reels' : 'YouTube Landscape'}</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setAspectRatio('9:16')}
                    className={`py-2.5 px-3 rounded-2xl border text-xs font-bold transition-all ${
                      aspectRatio === '9:16'
                        ? 'border-indigo-500 bg-indigo-950/40 text-white ring-1 ring-indigo-500'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    9:16 Vertical Short
                  </button>
                  <button
                    type="button"
                    onClick={() => setAspectRatio('16:9')}
                    className={`py-2.5 px-3 rounded-2xl border text-xs font-bold transition-all ${
                      aspectRatio === '16:9'
                        ? 'border-indigo-500 bg-indigo-950/40 text-white ring-1 ring-indigo-500'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    16:9 Full Screen
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
                  <span>2. Subtitle Style</span>
                  <Type className="w-3.5 h-3.5 text-slate-500" />
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setCaptionStyle('yellow')}
                    className={`py-2 px-2.5 rounded-xl border text-[11px] font-black transition-all ${
                      captionStyle === 'yellow'
                        ? 'border-amber-500 bg-amber-500/20 text-amber-300 ring-1 ring-amber-500'
                        : 'border-slate-800 bg-slate-950 text-slate-400'
                    }`}
                  >
                    Yellow Pop
                  </button>
                  <button
                    type="button"
                    onClick={() => setCaptionStyle('white')}
                    className={`py-2 px-2.5 rounded-xl border text-[11px] font-black transition-all ${
                      captionStyle === 'white'
                        ? 'border-slate-300 bg-slate-100 text-slate-900 ring-1 ring-white'
                        : 'border-slate-800 bg-slate-950 text-slate-400'
                    }`}
                  >
                    Clean White
                  </button>
                  <button
                    type="button"
                    onClick={() => setCaptionStyle('clean')}
                    className={`py-2 px-2.5 rounded-xl border text-[11px] font-black transition-all ${
                      captionStyle === 'clean'
                        ? 'border-indigo-500 bg-indigo-950/30 text-indigo-300 ring-1 ring-indigo-500'
                        : 'border-slate-800 bg-slate-950 text-slate-400'
                    }`}
                  >
                    Minimal Box
                  </button>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Scissors className="w-3.5 h-3.5" />
                    <span>3. Trim Range</span>
                  </label>
                  <span className="text-xs font-mono font-bold text-indigo-400">
                    {duration} seconds total
                  </span>
                </div>

                <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400 font-semibold mb-1">
                      <span>Start Second</span>
                      <span className="font-mono text-white">{startSec}s</span>
                    </div>
                    <input
                      type="range"
                      min={clip.startSeconds - 10 > 0 ? clip.startSeconds - 10 : 0}
                      max={endSec - 5}
                      value={startSec}
                      onChange={(e) => setStartSec(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] text-slate-400 font-semibold mb-1">
                      <span>End Second</span>
                      <span className="font-mono text-white">{endSec}s</span>
                    </div>
                    <input
                      type="range"
                      min={startSec + 5}
                      max={clip.endSeconds + 15}
                      value={endSec}
                      onChange={(e) => setEndSec(Number(e.target.value))}
                      className="w-full accent-indigo-600 cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  4. Export Quality
                </label>
                <select
                  value={resolution}
                  onChange={(e) => setResolution(e.target.value)}
                  className="w-full bg-slate-950 text-slate-200 text-xs font-bold rounded-2xl px-3.5 py-2.5 border border-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                >
                  <option value="1080p">1080p HD (60 FPS - High Bitrate MP4)</option>
                  <option value="720p">720p (Fast Render MP4)</option>
                  <option value="Audio">Audio Only (MP3 320kbps)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-800 space-y-2">
            <button
              type="button"
              disabled={isDownloading}
              onClick={handleExportDownload}
              className="w-full py-3.5 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white font-extrabold text-xs sm:text-sm shadow-xl shadow-indigo-600/30 transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              {isDownloading ? (
                <span>Encoding & Downloading Clip...</span>
              ) : downloadDone ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>Download Complete!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Export & Download MP4 ({duration}s)</span>
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-slate-500">
              Clip will download directly to your browser's Downloads folder.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
