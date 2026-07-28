import React, { useState, useEffect } from 'react';
import { HERO_SLIDES } from '../data/content';
import { ArrowRight, Play, Pause, Compass, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onOpenVideoModal: () => void;
  onOpenPartnerModal: () => void;
  onExploreWorld: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenVideoModal,
  onOpenPartnerModal,
  onExploreWorld,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const activeSlide = HERO_SLIDES[currentSlideIndex];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const timeout = setTimeout(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 1000);

    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000);

    return () => {
      clearTimeout(timeout);
      clearInterval(timer);
    };
  }, [isAutoPlaying]);

  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#FAFAFA] text-[#111111] pt-20 border-b border-[#E5E5E5]">
      {/* Background Image / Light Overlay */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide.id}
          initial={false}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={activeSlide.bgImage}
            alt="Hero Background"
            className="w-full h-full object-cover object-center filter brightness-[1.02] contrast-[1.05] opacity-25"
            referrerPolicy="no-referrer"
          />
          {/* Subtle Gradient Overlays for High-End Light Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAFA] via-[#FAFAFA]/40 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFA] via-transparent to-[#FAFAFA]/30" />
        </motion.div>
      </AnimatePresence>

      {/* Grid Lines Pattern Accent */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      {/* Main Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-16 sm:py-24 flex flex-col justify-between min-h-[calc(100vh-5rem)]">
        
        {/* Top Tagline */}
        <div className="pt-8 sm:pt-12">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <span className="w-8 h-[2px] bg-[#D71920]"></span>
            <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#777777] uppercase font-sans">
              {activeSlide.locationTag}
            </span>
          </motion.div>
        </div>

        {/* Hero Central Headline & CTAs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto py-10">
          <div className="lg:col-span-8 space-y-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide.id + '-text'}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.8, ease: 'easeOut' }}
                className="space-y-6"
              >
                <h1 className="font-serif text-3xl sm:text-5xl md:text-7xl xl:text-8xl font-normal tracking-tight leading-[1.05] text-[#111111]">
                  {activeSlide.headlineTitle}{' '}
                  <span className="text-[#D71920] italic font-serif font-bold">
                    {activeSlide.headlineHighlight}
                  </span>
                </h1>

                <p className="text-[#555555] text-sm sm:text-base md:text-lg max-w-2xl font-light leading-relaxed tracking-wide">
                  {activeSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Primary CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap items-center gap-5 pt-4"
            >
              <button
                onClick={onExploreWorld}
                className="group relative inline-flex items-center gap-3 px-8 py-4 border border-[#111111] hover:border-[#D71920] bg-[#111111] hover:bg-[#D71920] text-white text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-xl cursor-pointer"
              >
                <span>{activeSlide.ctaText}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>

              <button
                onClick={onOpenPartnerModal}
                className="inline-flex items-center gap-2 px-6 py-4 border border-[#E5E5E5] hover:border-[#111111] bg-white text-xs font-bold tracking-[0.2em] uppercase text-[#111111] hover:text-[#D71920] transition-all cursor-pointer group shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-[#D71920]" />
                <span>BECOME A PARTNER</span>
              </button>
            </motion.div>
          </div>

          {/* Right Circular Video Badge */}
          <div className="lg:col-span-4 flex justify-center lg:justify-end items-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              onClick={onOpenVideoModal}
              className="relative group cursor-pointer w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center"
            >
              {/* Outer Rotating Text Ring */}
              <div className="absolute inset-0 animate-spin-slow">
                <svg className="w-full h-full" viewBox="0 0 200 200">
                  <path
                    id="textPath"
                    d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
                    fill="none"
                  />
                  <text className="text-[12px] font-mono tracking-[0.25em] fill-[#111111] uppercase font-bold">
                    <textPath href="#textPath" startOffset="0%">
                      WATCH OUR STORY • WATCH OUR STORY •
                    </textPath>
                  </text>
                </svg>
              </div>

              {/* Inner Red Play Button */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#D71920] group-hover:bg-[#B81218] transition-all duration-300 flex items-center justify-center shadow-[0_10px_25px_rgba(215,25,32,0.4)] group-hover:scale-110 z-10">
                <Play className="w-7 h-7 fill-white text-white translate-x-0.5" />
              </div>

              {/* Glowing Pulse Aura */}
              <div className="absolute inset-0 rounded-full bg-[#D71920]/15 animate-ping pointer-events-none"></div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Hero Control Bar */}
        <div className="flex items-center justify-between border-t border-[#E5E5E5] pt-6 pb-4">
          {/* Left Pause/Play ambient toggle */}
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="flex items-center gap-2 text-xs text-[#555555] hover:text-[#111111] transition-colors cursor-pointer"
            title={isAutoPlaying ? "Pause autoplay" : "Resume autoplay"}
          >
            {isAutoPlaying ? (
              <Pause className="w-3.5 h-3.5 text-[#D71920]" />
            ) : (
              <Play className="w-3.5 h-3.5 text-[#D71920]" />
            )}
            <span className="font-mono text-[11px] uppercase tracking-widest hidden sm:inline font-semibold">
              {isAutoPlaying ? "AUTO PLAY ON" : "AUTO PLAY PAUSED"}
            </span>
          </button>

          {/* Current Slide Category */}
          <div className="hidden md:flex items-center gap-2 text-xs font-mono text-[#777777] tracking-widest font-semibold">
            <Compass className="w-3.5 h-3.5 text-[#D71920]" />
            <span>CATEGORY: {activeSlide.category}</span>
          </div>

          {/* Slide Indicator Bar */}
          <div className="flex items-center gap-3 sm:gap-6">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                onClick={() => setCurrentSlideIndex(idx)}
                className={`flex items-center gap-2 text-xs font-mono transition-all cursor-pointer ${
                  currentSlideIndex === idx
                    ? 'text-[#111111] font-bold'
                    : 'text-[#777777] hover:text-[#111111]'
                }`}
              >
                <span>{slide.number}</span>
                <span
                  className={`transition-all duration-300 ${
                    currentSlideIndex === idx
                      ? 'w-2.5 h-2.5 rounded-full bg-[#D71920] shadow-[0_0_8px_rgba(215,25,32,0.6)]'
                      : 'w-1.5 h-1.5 rounded-full bg-[#E5E5E5]'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
