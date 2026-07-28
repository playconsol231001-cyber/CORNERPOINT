import React from 'react';
import { ArrowRight, Sparkles, Building, TrendingUp } from 'lucide-react';

interface PartnershipCTAProps {
  onOpenPartnerModal: () => void;
}

export const PartnershipCTA: React.FC<PartnershipCTAProps> = ({ onOpenPartnerModal }) => {
  return (
    <section id="partnerships" className="w-full bg-white text-[#111111] py-24 lg:py-32 relative overflow-hidden border-t border-[#E5E5E5] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Tagline */}
        <div className="flex items-center gap-3 mb-8">
          <span className="w-8 h-[2px] bg-[#D71920]"></span>
          <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#777777] uppercase font-sans">
            WORK WITH US
          </span>
        </div>

        {/* Split Layout Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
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

            {/* Quick Metrics Badges */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#E5E5E5]">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#FAFAFA] border border-[#E5E5E5] text-[#D71920]">
                  <Building className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold block text-[#111111]">450+ Brands</span>
                  <span className="text-[10px] text-[#777777] uppercase font-mono">Syndicated Globally</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-[#FAFAFA] border border-[#E5E5E5] text-[#D71920]">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold block text-[#111111]">12.4M Readers</span>
                  <span className="text-[10px] text-[#777777] uppercase font-mono">Monthly C-Suite Reach</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
