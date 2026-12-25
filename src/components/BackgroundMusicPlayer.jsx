import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Disc, Music, Sparkles, ExternalLink, Maximize2 } from 'lucide-react';
import { sound } from '../utils/audio';

export default function BackgroundMusicPlayer({ isPlaying, setIsPlaying, isModalOpen, setIsModalOpen }) {
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  useEffect(() => {
    if (isPlaying) {
      sound.init();
      sound.toggleBGM(true);
      setHasStarted(true);
    } else {
      if (hasStarted) {
        sound.toggleBGM(false);
      }
    }
  }, [isPlaying]);

  const togglePlay = () => {
    sound.playClickSound();
    const nextState = !isPlaying;
    setIsPlaying(nextState);
    if (nextState) {
      sound.init();
      sound.toggleBGM(true);
      setHasStarted(true);
    } else {
      sound.toggleBGM(false);
    }
  };

  const toggleMute = () => {
    sound.playClickSound();
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    sound.setMute(nextMute);
  };

  return (
    <>
      {/* Floating Bottom-Right Persistent Music Bar */}
      <div className="fixed bottom-4 right-4 z-40 select-none animate-fade-in">
        <div className="bg-[#FFFFFF]/95 backdrop-blur-md px-3.5 py-2 rounded-full border-2 border-[#2C1A11] shadow-[3px_4px_0px_#2C1A11] flex items-center gap-3 transition-all duration-300 hover:shadow-[2px_2px_0px_#2C1A11]">
          
          {/* Rotating Vinyl Disc */}
          <div
            onClick={togglePlay}
            className="relative cursor-pointer w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-amber-400 p-0.5 shadow-xs flex items-center justify-center group"
          >
            <div className={`w-full h-full bg-stone-900 rounded-full flex items-center justify-center ${isPlaying ? 'animate-spin-slow' : ''}`}>
              <Disc className={`w-4 h-4 text-amber-300 ${isPlaying ? 'text-rose-400' : ''}`} />
            </div>
            {/* Play/Pause overlay */}
            <div className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              {isPlaying ? <Pause className="w-3 h-3 text-white fill-white" /> : <Play className="w-3 h-3 text-white fill-white ml-0.5" />}
            </div>
          </div>

          {/* Song Info & Equalizer */}
          <div className="flex flex-col cursor-pointer max-w-[140px] sm:max-w-[180px]" onClick={togglePlay}>
            <div className="flex items-center gap-1.5 overflow-hidden">
              <span className="text-xs font-black text-[#2C1A11] truncate font-serif">
                Nuvve Samastham
              </span>
              <span className="text-[9px] bg-rose-100 text-rose-800 font-bold px-1.5 py-0.2 rounded-full border border-rose-300 hidden sm:inline">
                Maharshi
              </span>
            </div>
            <p className="text-[10px] text-amber-900/80 font-semibold truncate flex items-center gap-1">
              <span>{isPlaying ? 'Playing for you 🎵' : 'Tap to play song'}</span>
            </p>
          </div>

          {/* Equalizer animation when playing */}
          {isPlaying && (
            <div className="flex items-end gap-0.5 h-3.5 px-1">
              <span className="w-0.5 bg-rose-600 rounded animate-[pulse_0.4s_ease-in-out_infinite] h-3.5"></span>
              <span className="w-0.5 bg-amber-500 rounded animate-[pulse_0.7s_ease-in-out_infinite] h-2"></span>
              <span className="w-0.5 bg-rose-600 rounded animate-[pulse_0.5s_ease-in-out_infinite] h-3"></span>
              <span className="w-0.5 bg-amber-500 rounded animate-[pulse_0.3s_ease-in-out_infinite] h-1.5"></span>
            </div>
          )}

          {/* Play / Pause Action Button */}
          <button
            onClick={togglePlay}
            title={isPlaying ? "Pause Song" : "Play Nuvve Samastham from Maharshi"}
            className="w-8 h-8 rounded-full bg-[#E05C2B] hover:bg-[#D04E1D] text-white flex items-center justify-center border border-[#2C1A11] shadow-xs cursor-pointer active:scale-95 transition-transform"
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            )}
          </button>

          {/* Mute toggle */}
          <button
            onClick={toggleMute}
            title={isMuted ? "Unmute" : "Mute"}
            className="text-stone-600 hover:text-stone-900 p-1 cursor-pointer transition-colors"
          >
            {isMuted ? (
              <VolumeX className="w-3.5 h-3.5 text-rose-600" />
            ) : (
              <Volume2 className="w-3.5 h-3.5" />
            )}
          </button>

        </div>
      </div>
    </>
  );
}
