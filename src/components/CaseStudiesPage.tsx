import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  TrendingUp,
  BarChart3,
  Award,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  X,
  Quote,
  Building2,
  PieChart
} from 'lucide-react';
import { EXPANDED_CASE_STUDIES } from '../data/expandedContent';
import { EditorialCaseStudy } from '../types';

interface CaseStudiesPageProps {
  onOpenPartnerModal: () => void;
}

export const CaseStudiesPage: React.FC<CaseStudiesPageProps> = ({ onOpenPartnerModal }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('All');
  const [activeCase, setActiveCase] = useState<EditorialCaseStudy | null>(null);

  const industries = ['All', 'Financial Services', 'Fintech', 'Aerospace', 'Energy', 'Logistics', 'Healthcare', 'Enterprise SaaS'];

  const filteredCases = selectedIndustry === 'All'
    ? EXPANDED_CASE_STUDIES
    : EXPANDED_CASE_STUDIES.filter((c) => c.category === selectedIndustry);

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      {/* Hero Section */}
      <section className="relative bg-[#FAFAFA] border-b border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <Briefcase className="w-3.5 h-3.5" />
            <span>EXECUTIVE CASE STUDIES & PROVEN RESULTS</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] max-w-4xl">
            Verified Media Outcomes for World-Class <span className="text-[#D71920] italic font-serif font-bold">Corporations.</span>
          </h1>

          <p className="text-[#555555] text-base sm:text-lg max-w-3xl font-light leading-relaxed">
            Examine how our integrated journalism, 4K broadcast production, and targeted news syndication unlocked capital, navigated complex crisis events, and established market authority for industry leaders.
          </p>

          <div className="pt-8 border-t border-[#E5E5E5] grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">12+</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Featured Benchmark Cases</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">+$18B</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Transaction Value Unlocked</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">340%</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Average Organic Lift</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">100%</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Audited Compliance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#E5E5E5] pb-6">
          <div>
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase block mb-1">
              PORTFOLIO ARCHIVE
            </span>
            <h2 className="font-serif text-3xl font-normal text-[#111111]">
              Explore Impact by Sector
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {industries.map((ind) => (
              <button
                key={ind}
                onClick={() => setSelectedIndustry(ind)}
                className={`px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  selectedIndustry === ind
                    ? 'bg-[#111111] text-white font-bold'
                    : 'bg-[#FAFAFA] text-[#555555] border border-[#E5E5E5] hover:border-[#111111]'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCases.map((cs) => (
            <div
              key={cs.id}
              className="bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#111111] transition-all flex flex-col justify-between p-8 shadow-xs group"
            >
              <div className="space-y-4">
                <div className="w-full h-48 overflow-hidden border border-[#E5E5E5]">
                  <img
                    src={cs.image}
                    alt={cs.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="flex items-center justify-between text-[11px] font-mono text-[#777777]">
                  <span className="text-[#D71920] font-bold uppercase">{cs.category}</span>
                  <span>{cs.client}</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#111111] group-hover:text-[#D71920] transition-colors leading-tight">
                  {cs.title}
                </h3>

                <p className="text-xs text-[#555555] font-light leading-relaxed line-clamp-3">
                  {cs.challenge}
                </p>

                {/* Key Metrics Strip */}
                <div className="bg-white p-4 border border-[#E5E5E5] space-y-2 mt-4">
                  <span className="text-[10px] font-mono font-bold text-[#D71920] uppercase tracking-wider block">KEY RESULTS HIGHLIGHT</span>
                  <div className="font-mono text-xs font-bold text-[#111111]">
                    {cs.metrics}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E5E5E5] mt-6 flex items-center justify-between">
                <span className="text-[10px] font-mono text-[#777777] uppercase">{cs.category}</span>
                <button
                  onClick={() => setActiveCase(cs)}
                  className="inline-flex items-center gap-1.5 text-xs font-mono font-bold uppercase text-[#111111] group-hover:text-[#D71920] transition-colors cursor-pointer"
                >
                  <span>FULL STUDY & METRICS</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="bg-[#111111] text-white p-12 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-5xl font-normal">
            Want to Achieve Similar Executive Media Outcomes?
          </h2>
          <p className="text-neutral-400 text-sm max-w-2xl mx-auto font-light leading-relaxed">
            Our editorial strategists will analyze your corporate goals and engineer a high-precision campaign strategy tailored to your industry sector.
          </p>
          <button
            onClick={onOpenPartnerModal}
            className="px-8 py-4 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-mono font-bold tracking-[0.2em] uppercase transition-colors inline-flex items-center gap-3 cursor-pointer"
          >
            <span>REQUEST STRATEGY CONSULTATION</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {activeCase && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-[#E5E5E5] w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-10 relative shadow-2xl space-y-8"
            >
              <button
                onClick={() => setActiveCase(null)}
                className="absolute top-6 right-6 p-2 border border-[#E5E5E5] hover:border-[#111111] text-[#111111] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-3">
                <span className="text-xs font-mono font-bold text-[#D71920] uppercase">{activeCase.category} • Client: {activeCase.client}</span>
                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111111]">{activeCase.title}</h2>
                <span className="text-xs font-mono text-[#777777] block">Campaign Timeframe: {activeCase.timeframe}</span>
              </div>

              <div className="w-full h-72 overflow-hidden border border-[#E5E5E5]">
                <img
                  src={activeCase.image}
                  alt={activeCase.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-6 border-t border-[#E5E5E5] pt-6 text-xs text-[#555555]">
                <div className="space-y-2">
                  <h3 className="font-mono font-bold text-[#111111] uppercase tracking-wider">THE STRATEGIC CHALLENGE</h3>
                  <p className="leading-relaxed font-light">{activeCase.challenge}</p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-mono font-bold text-[#111111] uppercase tracking-wider">CORNERPOINT MEDIA SOLUTION</h3>
                  <p className="leading-relaxed font-light">{activeCase.solution}</p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-mono font-bold text-[#111111] uppercase tracking-wider">EXECUTION & CAMPAIGN DISPATCH</h3>
                  <p className="leading-relaxed font-light">{activeCase.execution}</p>
                </div>

                <div className="space-y-3 bg-[#FAFAFA] p-6 border border-[#E5E5E5]">
                  <h3 className="font-mono font-bold text-[#111111] uppercase tracking-wider">AUDITED RESULTS & METRICS</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {activeCase.metrics.map((m, idx) => (
                      <div key={idx} className="flex items-start gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" />
                        <span className="font-semibold text-[#111111]">{m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {activeCase.quote && (
                  <div className="bg-white p-6 border-l-2 border-[#D71920] border-y border-r border-[#E5E5E5] space-y-2">
                    <Quote className="w-6 h-6 text-[#D71920]" />
                    <p className="text-sm italic text-[#111111] leading-relaxed font-serif">"{activeCase.quote.text}"</p>
                    <p className="text-xs font-mono font-bold text-[#555555] pt-1">— {activeCase.quote.author}, {activeCase.quote.role}</p>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={() => setActiveCase(null)}
                  className="px-6 py-3 border border-[#E5E5E5] text-xs font-mono font-bold uppercase w-full sm:w-auto"
                >
                  CLOSE CASE STUDY
                </button>
                <button
                  onClick={() => {
                    setActiveCase(null);
                    onOpenPartnerModal();
                  }}
                  className="px-6 py-3 bg-[#111111] hover:bg-[#D71920] text-white text-xs font-mono font-bold uppercase w-full sm:w-auto"
                >
                  REQUEST SIMILAR CAMPAIGN
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
