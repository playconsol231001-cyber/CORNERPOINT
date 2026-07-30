import React, { useState, useEffect, useRef } from 'react';
import { HERO_SLIDES } from '../data/content';
import { Sparkles, Radio, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeroProps {
  onOpenVideoModal?: () => void;
  onOpenPartnerModal: () => void;
  onExploreWorld?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onOpenPartnerModal,
}) => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const activeSlide = HERO_SLIDES[currentSlideIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
      setVideoError(false);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => setVideoError(true));
    }
  }, [currentSlideIndex]);

  return (
    <section id="hero" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden bg-[#FAFAFA] text-[#111111] pt-20 border-b border-[#E5E5E5]">
      
      {/* Background Video / Animated Background Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 z-0 overflow-hidden"
        >
          {/* Continuous Slow Camera Motion Container for Video Effect */}
          <motion.div
            initial={{ scale: 1.02, x: 0 }}
            animate={{ scale: 1.12, x: -15 }}
            transition={{ duration: 12, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
            className="w-full h-full relative"
          >
            {/* HTML5 Video Layer */}
            {activeSlide.videoUrl && !videoError ? (
              <video
                ref={videoRef}
                autoPlay
                loop
                muted
                playsInline
                onError={() => setVideoError(true)}
                className="w-full h-full object-cover object-center filter grayscale contrast-[1.1] brightness-[1.05] opacity-25 mix-blend-multiply"
              >
                <source src={activeSlide.videoUrl} type="video/mp4" />
              </video>
            ) : null}

            {/* Fallback Image Layer with Video Motion */}
            {(videoError || !activeSlide.videoUrl) && (
              <img
                src={activeSlide.bgImage}
                alt="Hero Video Background"
                className="w-full h-full object-cover object-center filter grayscale contrast-[1.1] brightness-[1.05] opacity-25 mix-blend-multiply"
                referrerPolicy="no-referrer"
              />
            )}
          </motion.div>

          {/* Light Mode Vignette & Gradient Overlays for High-End Readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FAFAFA] via-[#FAFAFA]/90 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FAFAFA] via-transparent to-[#FAFAFA]/60 z-10" />
        </motion.div>
      </AnimatePresence>

      {/* Subtle Grid Lines Pattern Accent */}
      <div className="absolute inset-0 z-10 opacity-20 pointer-events-none bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      {/* Main Hero Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full py-12 sm:py-16 flex flex-col justify-center min-h-[70vh] sm:min-h-[78vh]">
        
        {/* Top Tagline */}
        <div className="pt-4 sm:pt-8 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3"
          >
            <span className="w-8 h-[2px] bg-[#D71920]"></span>
            <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#D71920] uppercase font-sans flex items-center gap-2">
              <Radio className="w-3.5 h-3.5 animate-pulse text-[#D71920]" />
              {activeSlide.locationTag}
            </span>
          </motion.div>
        </div>

        {/* Hero Central Headline & CTAs */}
        <div className="max-w-4xl space-y-8 my-auto py-6">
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

              <div className="w-16 h-[2px] bg-[#D71920] my-4" />

              <p className="text-[#555555] text-sm sm:text-base md:text-lg max-w-2xl font-light leading-relaxed tracking-wide">
                {activeSlide.description}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Primary CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-wrap items-center gap-5 pt-4"
          >
            <button
              onClick={onOpenPartnerModal}
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#111111] hover:bg-[#D71920] text-xs font-bold tracking-[0.2em] uppercase text-white transition-all duration-300 cursor-pointer shadow-md group"
            >
              <Sparkles className="w-4 h-4 text-[#D71920] group-hover:text-white transition-colors" />
              <span>BECOME A PARTNER</span>
            </button>
          </motion.div>
        </div>

      </div>
    </section>
  );
};

