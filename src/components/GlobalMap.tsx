import React, { useState } from 'react';
import { GLOBAL_BUREAUS } from '../data/content';
import { GlobalBureau } from '../types';
import { MapPin, Globe, ArrowRight, Radio, Award, Building2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const darkWorldMap = 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=2000&q=80';

interface GlobalMapProps {
  onExploreJourney?: () => void;
}

export const GlobalMap: React.FC<GlobalMapProps> = ({ onExploreJourney }) => {
  const [selectedBureau, setSelectedBureau] = useState<GlobalBureau>(
    GLOBAL_BUREAUS[0] // Default to New York HQ
  );

  return (
    <section id="global-presence" className="w-full bg-[#FAFAFA] text-[#111111] py-24 lg:py-32 relative overflow-hidden border-t border-[#E5E5E5] transition-colors duration-300">
      
      {/* Background Subtle Tech Grid & Glows */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(215,25,32,0.05),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-16 pb-8 border-b border-[#E5E5E5]">
          <div className="lg:col-span-8 space-y-4">
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#D71920]"></span>
              <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#777777] uppercase font-sans">
                GLOBAL PRESENCE
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#111111] leading-[1.1]">
              Wherever the Story Takes{' '}
              <span className="text-[#D71920] font-serif italic font-bold">
                Us.
              </span>
            </h2>

            <p className="text-[#555555] text-sm sm:text-base font-light max-w-xl leading-relaxed">
              With a presence across key global financial and cultural markets, we bring local perspectives to global executive conversations.
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              onClick={onExploreJourney}
              className="group inline-flex items-center gap-3 px-7 py-3.5 border border-[#111111] hover:border-[#D71920] bg-white hover:bg-[#D71920] text-[#111111] hover:text-white text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-md cursor-pointer"
            >
              <span>EXPLORE OUR JOURNEY</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
            </button>
          </div>
        </div>

        {/* Map Container & Interactive Bureau Inspector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Map Graphic Box */}
          <div className="lg:col-span-8 bg-white p-4 sm:p-8 border border-[#E5E5E5] relative rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] flex flex-col justify-between overflow-hidden min-h-[380px] sm:min-h-[480px]">
            
            {/* World Map Background & Canvas */}
            <div className="relative w-full h-[360px] sm:h-[420px] rounded-xl overflow-hidden bg-black flex items-center justify-center">
              
              {/* High-Resolution Dotted Dark World Map Image */}
              <img
                src={darkWorldMap}
                alt="Global Broadcast Network Map"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen pointer-events-none"
              />

              {/* World Map SVG Overlay for Arcs & Glows */}
              <svg
                viewBox="0 0 1000 500"
                className="absolute inset-0 w-full h-full object-fill pointer-events-none z-10"
              >
                <defs>
                  <linearGradient id="arc-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#D71920" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#FF9900" stopOpacity="0.9" />
                    <stop offset="100%" stopColor="#D71920" stopOpacity="0.8" />
                  </linearGradient>
                  <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feComposite in="SourceGraphic" in2="blur" operator="over" />
                  </filter>
                </defs>

                {/* Arc connections between key global bureaus */}
                {[
                  { from: { x: 270, y: 155 }, to: { x: 290, y: 195 } }, // Toronto to NY
                  { from: { x: 290, y: 195 }, to: { x: 280, y: 250 } }, // NY to Florida
                  { from: { x: 280, y: 250 }, to: { x: 480, y: 140 } }, // Florida to London
                  { from: { x: 290, y: 195 }, to: { x: 480, y: 140 } }, // NY to London
                  { from: { x: 480, y: 140 }, to: { x: 630, y: 220 } }, // London to Dubai
                  { from: { x: 630, y: 220 }, to: { x: 720, y: 260 } }, // Dubai to Mumbai
                  { from: { x: 720, y: 260 }, to: { x: 810, y: 320 } }, // Mumbai to Singapore
                ].map((arc, index) => {
                  const cx = (arc.from.x + arc.to.x) / 2;
                  const cy = Math.min(arc.from.y, arc.to.y) - 35;
                  return (
                    <g key={`arc-${index}`}>
                      <path
                        d={`M ${arc.from.x} ${arc.from.y} Q ${cx} ${cy} ${arc.to.x} ${arc.to.y}`}
                        fill="none"
                        stroke="url(#arc-gradient)"
                        strokeWidth="1.5"
                        strokeDasharray="4 3"
                        filter="url(#glow)"
                        className="opacity-70"
                      />
                    </g>
                  );
                })}
              </svg>

              {/* Bureau Location Nodes & Labels */}
              {GLOBAL_BUREAUS.map((bureau) => {
                const isSelected = selectedBureau.id === bureau.id;

                return (
                  <div
                    key={bureau.id}
                    onClick={() => setSelectedBureau(bureau)}
                    style={{
                      left: `${bureau.coords.x}%`,
                      top: `${bureau.coords.y}%`,
                    }}
                    className="absolute -translate-x-2 -translate-y-2 cursor-pointer group z-20"
                  >
                    {/* Glowing Point + Label Container */}
                    <div className="relative flex items-center gap-2">
                      {/* Pulse Circle */}
                      <div className="relative flex items-center justify-center shrink-0">
                        <div
                          className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                            isSelected
                              ? 'bg-[#FF5500] ring-4 ring-[#D71920]/40 scale-125 shadow-[0_0_15px_#FF5500]'
                              : 'bg-[#FF7700] group-hover:scale-125 group-hover:bg-[#D71920] shadow-[0_0_8px_#FF7700]'
                          }`}
                        />
                        <div className="absolute inset-0 rounded-full bg-[#FF5500]/60 animate-ping pointer-events-none" />
                      </div>

                      {/* Clean Uppercase City Label */}
                      <span
                        className={`text-[11px] sm:text-[12px] font-sans font-bold tracking-widest uppercase transition-all select-none ${
                          isSelected
                            ? 'text-[#FF7700] drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)] scale-105'
                            : 'text-white/90 group-hover:text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.9)]'
                        }`}
                      >
                        {bureau.city}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map Legend */}
            <div className="pt-4 border-t border-[#E5E5E5] flex flex-wrap items-center justify-between text-xs text-[#555555] gap-4">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5 font-mono text-[11px]">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#D71920] inline-block shadow-[0_0_8px_#D71920]" />
                  Global Broadcast Bureau
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[11px]">
                  <span className="w-2.5 h-[1.5px] bg-[#D71920] inline-block" />
                  Live Wire Network
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#777777] uppercase">
                7 Bureaunets Active 24/7/365
              </span>
            </div>
          </div>

          {/* Selected Bureau Detail Inspector Card */}
          <div className="lg:col-span-4 bg-white p-5 sm:p-8 border border-[#E5E5E5] relative rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedBureau.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                {/* Header */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-mono text-[#D71920] font-bold tracking-widest uppercase flex items-center gap-1.5">
                      <Radio className="w-3.5 h-3.5 animate-pulse" />
                      {selectedBureau.isHQ ? 'GLOBAL HEADQUARTERS' : 'REGIONAL BUREAU'}
                    </span>
                    <span className="text-xs text-[#777777] font-mono">
                      {selectedBureau.country}
                    </span>
                  </div>

                  <h3 className="font-serif text-3xl font-bold text-[#111111] flex items-center gap-2">
                    {selectedBureau.city}
                    <MapPin className="w-5 h-5 text-[#D71920]" />
                  </h3>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-2 gap-4 py-4 border-y border-[#E5E5E5]">
                  <div className="bg-[#FAFAFA] p-4 border border-[#E5E5E5]">
                    <span className="text-[10px] text-[#777777] font-mono block uppercase mb-1">
                      CORRESPONDENTS
                    </span>
                    <span className="text-2xl font-bold font-serif text-[#111111]">
                      {selectedBureau.activeCorrespondents}+
                    </span>
                  </div>

                  <div className="bg-[#FAFAFA] p-4 border border-[#E5E5E5]">
                    <span className="text-[10px] text-[#777777] font-mono block uppercase mb-1">
                      STATUS
                    </span>
                    <span className="text-xs font-bold text-emerald-600 flex items-center gap-1 mt-1">
                      <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                      LIVE DESK
                    </span>
                  </div>
                </div>

                {/* Desk Details */}
                <div className="space-y-4 text-xs">
                  <div>
                    <span className="text-[#777777] uppercase tracking-wider font-mono block mb-1 font-semibold flex items-center gap-1.5">
                      <Building2 className="w-3.5 h-3.5 text-[#D71920]" />
                      STUDIO CAPABILITIES
                    </span>
                    <p className="text-[#555555] leading-relaxed font-light">
                      {selectedBureau.studioCapabilities}
                    </p>
                  </div>

                  <div>
                    <span className="text-[#777777] uppercase tracking-wider font-mono block mb-1 font-semibold flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-[#D71920]" />
                      PRIMARY EDITORIAL DESK
                    </span>
                    <p className="text-[#555555] leading-relaxed font-light">
                      {selectedBureau.keyDesk}
                    </p>
                  </div>
                </div>

                {/* Action CTA */}
                <button
                  onClick={() => alert(`Connecting to ${selectedBureau.city} Media Desk...`)}
                  className="w-full py-3 bg-[#111111] hover:bg-[#D71920] text-white font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  <Globe className="w-4 h-4" />
                  <span>CONTACT {selectedBureau.city} DESK</span>
                </button>

              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
};
