import React, { useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, CheckCircle2, Film } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ isOpen, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [activeChapter, setActiveChapter] = useState(0);

  if (!isOpen) return null;

  const chapters = [
    { title: '01. Executive Vision & Editorial Creed', timestamp: '0:00' },
    { title: '02. Global Bureau Operations & Live Wire', timestamp: '1:45' },
    { title: '03. World Stage Summits & C-Suite Series', timestamp: '3:20' },
  ];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-10 bg-black/50 backdrop-blur-md">
        
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-5xl bg-white border border-[#E5E5E5] shadow-2xl rounded-2xl overflow-hidden flex flex-col transition-colors duration-300"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 border-b border-[#E5E5E5] bg-[#FAFAFA]">
            <div className="flex items-center gap-3">
              <span className="p-2 bg-[#D71920] text-white rounded-lg">
                <Film className="w-4 h-4" />
              </span>
              <div>
                <h3 className="font-serif text-base sm:text-lg font-bold text-[#111111]">
                  Cornerpoint Story Reel 2026
                </h3>
                <span className="text-[9px] sm:text-[10px] font-mono text-[#777777] uppercase tracking-widest block">
                  CINEMATIC CORPORATE OVERVIEW • 4K ULTRA HD
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-[#555555] hover:text-[#111111] hover:bg-[#E5E5E5] transition-colors border border-[#E5E5E5] rounded-lg cursor-pointer"
              aria-label="Close Video"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Simulated High-End Broadcast Video Container */}
          <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden group">
            
            {/* Background Simulated Broadcast Backdrop */}
            <img
              src="https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1600&q=80"
              alt="Video Preview"
              className={`w-full h-full object-cover transition-all duration-700 ${
                isPlaying ? 'scale-105 filter brightness-90 contrast-105' : 'filter brightness-50 blur-[2px]'
              }`}
              referrerPolicy="no-referrer"
            />

            {/* Video Overlay Watermark Logo */}
            <div className="absolute top-6 left-6 z-10 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 border border-white/10 rounded-lg">
              <span className="w-2 h-2 rounded-full bg-[#D71920] animate-pulse" />
              <span className="text-[10px] font-serif font-bold tracking-widest text-white">
                CORNERPOINT BROADCAST LIVE
              </span>
            </div>

            {/* Center Play Overlay when Paused */}
            {!isPlaying && (
              <button
                onClick={() => setIsPlaying(true)}
                className="absolute z-20 w-20 h-20 rounded-full bg-[#D71920] text-white flex items-center justify-center shadow-[0_0_50px_#D71920] hover:scale-110 transition-transform cursor-pointer"
              >
                <Play className="w-8 h-8 fill-white translate-x-1" />
              </button>
            )}

            {/* Video Controls Bar */}
            <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/80 to-transparent z-20 flex flex-col gap-3">
              
              {/* Progress Slider */}
              <div className="w-full bg-white/20 h-1.5 rounded-full cursor-pointer relative overflow-hidden group/bar">
                <div className="bg-[#D71920] h-full w-2/3 relative">
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full opacity-0 group-hover/bar:opacity-100 shadow-md"></div>
                </div>
              </div>

              {/* Bottom Actions */}
              <div className="flex items-center justify-between text-xs text-white">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="hover:text-[#D71920] transition-colors p-1"
                  >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  </button>

                  <button
                    onClick={() => setIsMuted(!isMuted)}
                    className="hover:text-[#D71920] transition-colors p-1"
                  >
                    {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
                  </button>

                  <span className="font-mono text-[11px] text-neutral-300">
                    02:45 / 04:12
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-neutral-400 uppercase hidden sm:inline">
                    HDR 10-BIT • STEREO AUDIO
                  </span>
                  <button
                    onClick={() => alert("Full screen media mode enabled")}
                    className="hover:text-[#D71920] transition-colors p-1"
                  >
                    <Maximize className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </div>

          </div>

          {/* Chapter Selector */}
          <div className="p-6 bg-[#FAFAFA] border-t border-[#E5E5E5] grid grid-cols-1 sm:grid-cols-3 gap-3">
            {chapters.map((ch, idx) => (
              <button
                key={ch.title}
                onClick={() => {
                  setActiveChapter(idx);
                  setIsPlaying(true);
                }}
                className={`p-3 text-left border transition-all text-xs font-mono flex items-center justify-between cursor-pointer rounded-lg ${
                  activeChapter === idx
                    ? 'border-[#D71920] bg-white text-[#111111] font-bold shadow-sm'
                    : 'border-[#E5E5E5] bg-[#FAFAFA] text-[#555555] hover:text-[#111111] hover:border-neutral-400'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  {activeChapter === idx && <CheckCircle2 className="w-3.5 h-3.5 text-[#D71920] shrink-0" />}
                  <span className="truncate">{ch.title}</span>
                </div>
                <span className="text-[10px] text-[#777777] shrink-0 ml-2">{ch.timestamp}</span>
              </button>
            ))}
          </div>

        </motion.div>

      </div>
    </AnimatePresence>
  );
};
