import React from 'react';
import { ArrowRight, Sparkles, Building, TrendingUp } from 'lucide-react';

interface PartnershipCTAProps {
  onOpenPartnerModal: () => void;
}

export const PartnershipCTA: React.FC<PartnershipCTAProps> = ({ onOpenPartnerModal }) => {
  return (
    <section id="partnerships" className="w-full bg-white text-[#111111] py-20 lg:py-24 relative overflow-hidden border-t border-[#E5E5E5] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Tagline */}
        <div className="flex items-center gap-3 mb-6">
          <span className="w-8 h-[2px] bg-[#D71920]"></span>
          <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#777777] uppercase font-sans">
            WORK WITH US
          </span>
        </div>

        {/* Split Layout Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Large Headline */}
          <div className="lg:col-span-7">
            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#111111] leading-[1.1]">
              Let’s create something the industry will{' '}
              <span className="text-[#D71920] font-serif italic font-bold">
                remember.
              </span>
            </h2>
          </div>

          {/* Right Supporting Text & Red Action Button */}
          <div className="lg:col-span-5 space-y-8 lg:pl-6 border-t lg:border-t-0 lg:border-l border-[#E5E5E5] pt-8 lg:pt-0">
            <p className="text-[#555555] text-base sm:text-lg font-light leading-relaxed">
              Partner with us to amplify your events, brand and announcements to a global, highly engaged executive audience across finance, technology, energy, and sovereign policy.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                onClick={onOpenPartnerModal}
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-lg cursor-pointer group"
              >
                <span>BECOME A MEDIA PARTNER</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>


          </div>

        </div>

      </div>
    </section>
  );
};
