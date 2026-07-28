import React from 'react';
import { SERVICES_DATA } from '../data/content';
import { ServiceItem } from '../types';
import {
  Newspaper,
  BookOpen,
  Calendar,
  UserCheck,
  Tv,
  Megaphone,
  Handshake,
  ArrowRight,
  ArrowUpRight,
  Layers
} from 'lucide-react';
import { motion } from 'motion/react';

interface ServicesProps {
  onSelectService: (service: ServiceItem) => void;
  onViewAllServices: () => void;
}

const ICON_MAP: Record<string, React.ElementType> = {
  Newspaper,
  BookOpen,
  Calendar,
  UserCheck,
  Tv,
  Megaphone,
  Handshake,
};

export const Services: React.FC<ServicesProps> = ({
  onSelectService,
  onViewAllServices,
}) => {
  return (
    <section id="services" className="w-full bg-white text-[#111111] py-24 lg:py-32 relative overflow-hidden border-t border-[#E5E5E5] transition-colors duration-300">
      <div className="max-w-[90rem] mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 pb-8 border-b border-[#E5E5E5]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#D71920]"></span>
              <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#777777] uppercase font-sans">
                WHAT WE DO
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal tracking-tight text-[#111111] leading-[1.1]">
              End-to-end Media Solutions <br className="hidden sm:inline" />
              That Drive Real{' '}
              <span className="text-[#D71920] font-serif italic font-bold">
                Impact.
              </span>
            </h2>
          </div>

          <button
            onClick={onViewAllServices}
            className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.2em] text-[#111111] hover:text-[#D71920] uppercase transition-colors group cursor-pointer shrink-0 pb-1 border-b-2 border-[#111111] hover:border-[#D71920]"
          >
            <span>VIEW ALL SERVICES</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 7 Column Service Grid Layout matching exact Editorial look */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 border-l border-t border-[#E5E5E5]">
          {SERVICES_DATA.map((service, idx) => {
            const IconComponent = ICON_MAP[service.iconName] || Layers;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                onClick={() => onSelectService(service)}
                className="group relative p-8 bg-white hover:bg-[#FAFAFA] border-r border-b border-[#E5E5E5] transition-all duration-300 flex flex-col justify-between min-h-[320px] cursor-pointer"
              >
                {/* Top Icon & Index */}
                <div>
                  <div className="flex items-center justify-between mb-8">
                    <div className="w-12 h-12 rounded-none bg-[#FAFAFA] group-hover:bg-[#D71920]/10 flex items-center justify-center transition-colors duration-300 border border-[#E5E5E5]">
                      <IconComponent className="w-6 h-6 text-[#111111] group-hover:text-[#D71920] transition-colors duration-300" />
                    </div>
                    <span className="text-xs font-mono text-[#777777] font-semibold">
                      0{idx + 1}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <h3 className="font-sans text-lg font-bold text-[#111111] group-hover:text-[#D71920] transition-colors mb-3 tracking-tight">
                    {service.title}
                  </h3>

                  <p className="text-xs text-[#555555] leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>

                {/* Bottom Red Hover Arrow */}
                <div className="pt-6 flex items-center justify-between border-t border-[#E5E5E5] transition-colors">
                  <span className="text-[10px] font-mono text-[#777777] group-hover:text-[#D71920] uppercase tracking-wider font-semibold">
                    EXPLORE DEEP
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#FAFAFA] group-hover:bg-[#D71920] text-[#555555] group-hover:text-white flex items-center justify-center transition-all duration-300 transform group-hover:translate-x-1 border border-[#E5E5E5] group-hover:border-[#D71920]">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Subtle Red Top Accent Border on Hover */}
                <div className="absolute top-0 left-0 right-0 h-[3px] bg-[#D71920] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Banner Feature Bar */}
        <div className="mt-16 bg-[#FAFAFA] text-[#111111] p-8 sm:p-10 flex flex-col lg:flex-row items-center justify-between gap-8 border-l-4 border-[#D71920] border-y border-r border-[#E5E5E5]">
          <div>
            <span className="text-xs font-mono text-[#D71920] uppercase tracking-widest block mb-1 font-bold">
              PRODUCING FOR INDUSTRY LEADERS
            </span>
            <h4 className="font-serif text-xl sm:text-2xl font-normal text-[#111111]">
              Need a dedicated custom editorial team for your upcoming global event or corporate announcement?
            </h4>
          </div>

          <button
            onClick={onViewAllServices}
            className="px-6 py-3.5 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-bold tracking-widest uppercase transition-colors shrink-0 flex items-center gap-2 cursor-pointer"
          >
            <span>REQUEST EDITORIAL PROPOSAL</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
};
