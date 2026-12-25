import React, { useState, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Download, 
  Scissors, 
  Smile, 
  Flame, 
  Clock, 
  Share2, 
  Check, 
  Volume2, 
  VolumeX,
  Sparkles,
  Maximize2
} from 'lucide-react';
import { downloadClipVideo } from '../utils/downloadHelper';

export default function ClipCard({ 
  clip, 
  onOpenEditor, 
  onSaveToDownloads,
  isSaved = false
}) {
  const videoRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [aspectRatio, setAspectRatio] = useState(clip.aspectRatio || '9:16');
  const [selectedResolution, setSelectedResolution] = useState('1080p');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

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

  const toggleMute = (e) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleDownload = async () => {
    setIsDownloading(true);
    try {
      await downloadClipVideo(clip.videoSrc, clip.title, selectedResolution);
      setDownloadSuccess(true);
      if (onSaveToDownloads) onSaveToDownloads(clip);
      setTimeout(() => setDownloadSuccess(false), 2500);
    } catch (e) {
      console.error(e);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden hover:border-slate-700 transition-all flex flex-col justify-between shadow-xl">
      <div>
        <div className="relative bg-black flex items-center justify-center overflow-hidden group">
          <div className={`transition-all duration-300 w-full flex items-center justify-center ${
            aspectRatio === '9:16' ? 'aspect-[9/14] max-w-[280px] mx-auto my-2 rounded-2xl overflow-hidden border border-slate-800' : 'aspect-video'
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
          </div>

          <div 
            onClick={togglePlay}
            className="absolute inset-0 bg-black/30 hover:bg-black/10 cursor-pointer flex items-center justify-center transition-colors"
          >
            {!isPlaying && (
              <div className="w-14 h-14 rounded-2xl bg-indigo-600/90 text-white flex items-center justify-center shadow-xl backdrop-blur-xs group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 fill-white ml-0.5" />
              </div>
            )}
          </div>

          <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
            <span className={`text-[11px] font-black px-2.5 py-1 rounded-full backdrop-blur-md flex items-center gap-1.5 shadow-md ${
              clip.category === 'joke' 
                ? 'bg-amber-500 text-slate-950' 
                : 'bg-indigo-600 text-white'
            }`}>
              {clip.category === 'joke' ? <Smile className="w-3.5 h-3.5" /> : <Flame className="w-3.5 h-3.5" />}
              <span>{clip.typeLabel}</span>
            </span>

            <span className="text-[11px] font-mono font-bold bg-black/80 text-white px-2.5 py-1 rounded-full backdrop-blur-md border border-slate-700/60">
              {clip.startTime} - {clip.endTime} ({clip.durationSeconds}s)
            </span>
          </div>

          <div className="absolute bottom-3 right-3 flex items-center gap-2">
            <button
              onClick={toggleMute}
              className="p-2 rounded-xl bg-black/70 hover:bg-black text-white backdrop-blur-xs transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>

          {aspectRatio === '9:16' && (
            <div className="absolute bottom-12 left-4 right-4 pointer-events-none text-center">
              <span className="inline-block bg-amber-400 text-slate-950 font-black text-xs px-2.5 py-1 rounded-md shadow-lg transform -rotate-1">
                "{clip.transcript.slice(0, 50)}..."
              </span>
            </div>
          )}
        </div>

        <div className="p-5">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div className="flex items-center gap-1.5 text-xs text-amber-400 font-bold">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{clip.humorScore}% Laughter Index</span>
            </div>
            <span className="text-[11px] text-slate-400 truncate max-w-[170px]">
              {clip.laughterSpike}
            </span>
          </div>

          <h3 className="text-base font-extrabold text-white leading-snug">
            {clip.title}
          </h3>

          <p className="mt-2 text-xs text-slate-300 line-clamp-2 leading-relaxed">
            {clip.summary}
          </p>

          <div className="mt-3.5 p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs text-slate-400 italic">
            "{clip.transcript}"
          </div>

          <div className="mt-4 flex items-center justify-between pt-3 border-t border-slate-800/80 text-xs">
            <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => setAspectRatio('9:16')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  aspectRatio === '9:16' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                9:16 Reel
              </button>
              <button
                type="button"
                onClick={() => setAspectRatio('16:9')}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all ${
                  aspectRatio === '16:9' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                16:9 Full
              </button>
            </div>

            <select
              value={selectedResolution}
              onChange={(e) => setSelectedResolution(e.target.value)}
              className="bg-slate-950 text-slate-300 text-xs font-semibold px-2.5 py-1.5 rounded-xl border border-slate-800 focus:outline-none"
            >
              <option value="1080p">1080p HD</option>
              <option value="720p">720p Fast</option>
              <option value="Audio">Audio MP3</option>
            </select>
          </div>
        </div>
      </div>

      <div className="p-5 pt-0 flex items-center gap-2.5">
        <button
          type="button"
          disabled={isDownloading}
          onClick={handleDownload}
          className="flex-1 py-3 px-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
        >
          {isDownloading ? (
            <span>Preparing MP4...</span>
          ) : downloadSuccess ? (
            <>
              <Check className="w-4 h-4 text-emerald-300" />
              <span>Downloaded!</span>
            </>
          ) : (
            <>
              <Download className="w-4 h-4" />
              <span>Download MP4</span>
            </>
          )}
        </button>

        <button
          type="button"
          onClick={() => onOpenEditor(clip)}
          className="py-3 px-3.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-1.5"
          title="Adjust Trim & Captions"
        >
          <Scissors className="w-4 h-4" />
          <span className="hidden sm:inline">Trim</span>
        </button>
      </div>
    </div>
  );
}
