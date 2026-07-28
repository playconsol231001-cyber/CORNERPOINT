import React, { useState } from 'react';
import { BREAKING_HEADLINES } from '../data/content';
import { Flame, Pause, Play, ChevronRight } from 'lucide-react';

interface NewsTickerProps {
  onOpenArticle?: (title: string) => void;
}

export const NewsTicker: React.FC<NewsTickerProps> = ({ onOpenArticle }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextHeadline = () => {
    setCurrentIndex((prev) => (prev + 1) % BREAKING_HEADLINES.length);
  };

  const current = BREAKING_HEADLINES[currentIndex];

  return (
    <div className="bg-[#FAFAFA] text-[#555555] text-xs py-2 px-4 border-b border-[#E5E5E5] relative z-50 overflow-hidden">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left Badge */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="bg-[#D71920] text-white font-bold text-[10px] tracking-widest px-2 py-0.5 rounded-xs flex items-center gap-1 uppercase">
            <Flame className="w-3 h-3 animate-pulse" />
            Live Wire
          </span>
          <span className="text-[#E5E5E5] hidden sm:inline">|</span>
        </div>

        {/* Ticker Content */}
        <div className="flex-1 overflow-hidden flex items-center gap-3">
          <span className="text-[#D71920] font-semibold text-[11px] uppercase tracking-wider shrink-0 hidden md:inline">
            [{current.category}]
          </span>
          <p
            onClick={() => onOpenArticle?.(current.title)}
            className="truncate cursor-pointer hover:text-[#D71920] transition-colors duration-200 font-medium text-[#111111]"
          >
            {current.title}
          </p>
          <span className="text-[10px] text-[#777777] shrink-0 font-mono hidden lg:inline">
            {current.time}
          </span>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 shrink-0 text-[#555555]">
          <button
            onClick={nextHeadline}
            className="hover:text-[#D71920] transition-colors flex items-center gap-1 text-[11px] uppercase tracking-wider cursor-pointer"
            title="Next Story"
          >
            <span className="hidden sm:inline text-[10px]">Next Story</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="hover:text-[#D71920] transition-colors p-1 cursor-pointer"
            title={isPlaying ? "Pause Ticker" : "Resume Ticker"}
          >
            {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          </button>
        </div>
      </div>
    </div>
  );
};
