import React from 'react';
import { EDITORIAL_CASE_STUDIES } from '../data/content';
import { ArrowUpRight, Award, Newspaper, Flame } from 'lucide-react';
import { motion } from 'motion/react';

interface EditorialShowcaseProps {
  onSelectCaseStudy?: (title: string) => void;
}

export const EditorialShowcase: React.FC<EditorialShowcaseProps> = ({ onSelectCaseStudy }) => {
  return (
    <section id="about" className="w-full bg-[#FAFAFA] text-[#111111] py-24 lg:py-32 relative overflow-hidden border-t border-[#E5E5E5] transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 pb-8 border-b border-[#E5E5E5]">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="w-8 h-[2px] bg-[#D71920]"></span>
              <span className="text-xs sm:text-sm font-bold tracking-[0.25em] text-[#777777] uppercase font-sans">
                FEATURED EDITORIAL SHOWCASE
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight leading-[1.1] text-[#111111]">
              Journalism & Media Campaigns That{' '}
              <span className="text-[#D71920] font-serif italic font-bold">
                Define Eras.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#555555] uppercase tracking-widest shrink-0 font-semibold">
            <Award className="w-4 h-4 text-[#D71920]" />
            <span>2026 GLOBAL MEDIA RECOGNITION</span>
          </div>
        </div>

        {/* Case Study Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {EDITORIAL_CASE_STUDIES.map((study, idx) => (
            <motion.div
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              onClick={() => onSelectCaseStudy?.(study.title)}
              className="group relative bg-white border border-[#E5E5E5] hover:border-[#D71920]/60 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:shadow-xl rounded-2xl"
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                <img
                  src={study.image}
                  alt={study.title}
                  className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 group-hover:brightness-100 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />

                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 border border-white/15 text-[10px] font-mono font-bold tracking-widest text-[#D71920] uppercase">
                  {study.category}
                </div>

                {/* Metrics Highlight Floating Tag */}
                <div className="absolute bottom-4 right-4 bg-[#D71920] text-white px-3 py-1 text-[11px] font-mono font-bold tracking-wider shadow-lg">
                  {study.metrics}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4">
                <span className="text-[10px] font-mono text-[#777777] tracking-widest uppercase block">
                  CLIENT PARTNER: {study.client}
                </span>

                <h3 className="font-serif text-xl font-bold text-[#111111] group-hover:text-[#D71920] transition-colors leading-snug">
                  {study.title}
                </h3>

                <div className="pt-4 border-t border-[#E5E5E5] flex items-center justify-between text-xs text-[#555555] group-hover:text-[#111111] transition-colors">
                  <span className="font-mono text-[11px] uppercase tracking-wider font-semibold">
                    READ CASE STUDY
                  </span>
                  <div className="w-7 h-7 rounded-full bg-[#FAFAFA] group-hover:bg-[#D71920] text-[#111111] group-hover:text-white flex items-center justify-center transition-all duration-300 border border-[#E5E5E5] group-hover:border-[#D71920]">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
