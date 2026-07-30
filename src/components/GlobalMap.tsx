import React from 'react';
import { GLOBAL_BUREAUS } from '../data/content';
import { ArrowRight } from 'lucide-react';

const darkWorldMap = 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=2000&q=80';

interface GlobalMapProps {
  onExploreJourney?: () => void;
}

export const GlobalMap: React.FC<GlobalMapProps> = ({ onExploreJourney }) => {
  return (
    <section id="global-presence" className="w-full bg-[#FAFAFA] text-[#111111] py-24 lg:py-32 relative overflow-hidden border-t border-[#E5E5E5] transition-colors duration-300">
      
      {/* Background Subtle Tech Grid & Glows */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(215,25,32,0.05),transparent_70%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:3rem_3rem] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12 pb-8 border-b border-[#E5E5E5]">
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
            {onExploreJourney && (
              <button
                onClick={onExploreJourney}
                className="group inline-flex items-center gap-3 px-7 py-3.5 border border-[#111111] hover:border-[#D71920] bg-white hover:bg-[#D71920] text-[#111111] hover:text-white text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-md cursor-pointer"
              >
                <span>EXPLORE OUR JOURNEY</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            )}
          </div>
        </div>

        {/* Large Full-Width Professional Map Container */}
        <div className="w-full bg-white p-3 sm:p-6 md:p-8 border border-[#E5E5E5] relative rounded-2xl shadow-[0_15px_40px_rgba(0,0,0,0.06)] overflow-hidden">
          
          {/* World Map Canvas */}
          <div className="relative w-full h-[450px] sm:h-[580px] lg:h-[650px] rounded-xl overflow-hidden bg-[#0A0D12] flex items-center justify-center border border-[#222]">
            
            {/* High-Resolution Dotted Dark World Map Image */}
            <img
              src={darkWorldMap}
              alt="Global Network Map"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-70 mix-blend-screen pointer-events-none"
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

              {/* Arc connections between US, UK, Philippines, Australia, Dubai, Mumbai, Singapore */}
              {[
                { from: { x: 280, y: 190 }, to: { x: 480, y: 140 } }, // US (NY) to UK (London)
                { from: { x: 480, y: 140 }, to: { x: 620, y: 220 } }, // UK to Dubai
                { from: { x: 620, y: 220 }, to: { x: 720, y: 250 } }, // Dubai to Mumbai
                { from: { x: 720, y: 250 }, to: { x: 820, y: 300 } }, // Mumbai to Singapore
                { from: { x: 820, y: 300 }, to: { x: 830, y: 265 } }, // Singapore to Philippines (Manila)
                { from: { x: 830, y: 265 }, to: { x: 890, y: 390 } }, // Philippines to Australia (Sydney)
                { from: { x: 280, y: 190 }, to: { x: 890, y: 390 } }, // Trans-Pacific US to Australia
              ].map((arc, index) => {
                const cx = (arc.from.x + arc.to.x) / 2;
                const cy = Math.min(arc.from.y, arc.to.y) - 40;
                return (
                  <g key={`arc-${index}`}>
                    <path
                      d={`M ${arc.from.x} ${arc.from.y} Q ${cx} ${cy} ${arc.to.x} ${arc.to.y}`}
                      fill="none"
                      stroke="url(#arc-gradient)"
                      strokeWidth="1.8"
                      strokeDasharray="5 4"
                      filter="url(#glow)"
                      className="opacity-75"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Bureau Location Nodes & Labels */}
            {GLOBAL_BUREAUS.map((bureau) => {
              return (
                <div
                  key={bureau.id}
                  style={{
                    left: `${bureau.coords.x}%`,
                    top: `${bureau.coords.y}%`,
                  }}
                  className="absolute -translate-x-2.5 -translate-y-2.5 group z-20"
                >
                  {/* Glowing Point + Label Container */}
                  <div className="relative flex items-center gap-2">
                    {/* Pulse Circle */}
                    <div className="relative flex items-center justify-center shrink-0">
                      <div
                        className="w-4 h-4 rounded-full bg-[#FF5500] ring-4 ring-[#D71920]/40 shadow-[0_0_15px_#FF5500]"
                      />
                      <div className="absolute inset-0 rounded-full bg-[#FF5500]/60 animate-ping pointer-events-none" />
                    </div>

                    {/* Clean Uppercase City & Country Badge */}
                    <div className="bg-[#111111]/90 backdrop-blur-md border border-[#D71920]/50 px-2.5 py-1 rounded-sm flex items-center gap-1.5 shadow-lg">
                      <span className="text-[11px] sm:text-[12px] font-sans font-bold tracking-wider text-white uppercase select-none">
                        {bureau.city}
                      </span>
                      <span className="text-[9px] sm:text-[10px] font-mono text-[#D71920] font-semibold uppercase">
                        ({bureau.country})
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
