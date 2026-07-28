import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Newspaper,
  BookOpen,
  Mic,
  Camera,
  Film,
  Megaphone,
  Target,
  Compass,
  FileText,
  Sparkles,
  Video,
  Radio,
  Award,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  X,
  Layers,
  Building2,
  Briefcase,
  Users
} from 'lucide-react';
import { EXPANDED_SERVICES } from '../data/expandedContent';
import { ServiceItem } from '../types';

interface ServicesPageProps {
  onOpenPartnerModal: () => void;
  onSelectServiceDetail?: (service: ServiceItem) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenPartnerModal,
  onSelectServiceDetail
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const categories = ['All', 'Journalism & Publishing', 'Broadcasting & Audio', 'Creative Production', 'PR & Media Strategy'];

  const filteredServices = selectedCategory === 'All'
    ? EXPANDED_SERVICES
    : EXPANDED_SERVICES.filter((s) => s.category === selectedCategory);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Newspaper': return <Newspaper className="w-6 h-6 text-[#D71920]" />;
      case 'BookOpen': return <BookOpen className="w-6 h-6 text-[#D71920]" />;
      case 'Mic': return <Mic className="w-6 h-6 text-[#D71920]" />;
      case 'Camera': return <Camera className="w-6 h-6 text-[#D71920]" />;
      case 'Film': return <Film className="w-6 h-6 text-[#D71920]" />;
      case 'Megaphone': return <Megaphone className="w-6 h-6 text-[#D71920]" />;
      case 'Target': return <Target className="w-6 h-6 text-[#D71920]" />;
      case 'Compass': return <Compass className="w-6 h-6 text-[#D71920]" />;
      case 'FileText': return <FileText className="w-6 h-6 text-[#D71920]" />;
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-[#D71920]" />;
      case 'Video': return <Video className="w-6 h-6 text-[#D71920]" />;
      case 'Radio': return <Radio className="w-6 h-6 text-[#D71920]" />;
      case 'Award': return <Award className="w-6 h-6 text-[#D71920]" />;
      case 'BarChart3': return <BarChart3 className="w-6 h-6 text-[#D71920]" />;
      default: return <Layers className="w-6 h-6 text-[#D71920]" />;
    }
  };

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      {/* Services Hero Section */}
      <section className="relative bg-[#FAFAFA] border-b border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <Layers className="w-3.5 h-3.5" />
            <span>EXECUTIVE MEDIA SERVICES</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] max-w-4xl">
            Journalism, Production & Media Operations <span className="text-[#D71920] italic font-serif font-bold">Engineered for Influence.</span>
          </h1>

          <p className="text-[#555555] text-base sm:text-lg max-w-3xl font-light leading-relaxed">
            Cornerpoint Media House delivers end-to-end corporate communications, 4K broadcast production, SEC-compliant news syndication, and strategic media consulting to Fortune 500 enterprises and scaling visionaries worldwide.
          </p>

          {/* Quick Metrics Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-[#E5E5E5]">
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">15+</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Specialized Desks</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">4.2M+</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Global Decision Makers</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">140+</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Syndicated Outlets</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">99.8%</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Verified Accuracy</p>
            </div>
          </div>
        </div>
      </section>

      {/* Company Services Overview & Filtering */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E5E5E5] pb-8">
          <div>
            <h2 className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase mb-2">
              OUR CAPABILITIES
            </h2>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
              Explore Service Categories
            </h3>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-mono tracking-wider uppercase transition-all duration-200 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#111111] text-white font-bold'
                    : 'bg-[#FAFAFA] text-[#555555] hover:bg-[#E5E5E5] hover:text-[#111111] border border-[#E5E5E5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3 }}
              className="bg-[#FAFAFA] border border-[#E5E5E5] p-8 hover:border-[#111111] transition-all duration-300 flex flex-col justify-between group shadow-xs hover:shadow-md"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-white border border-[#E5E5E5] group-hover:border-[#D71920] transition-colors">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="text-[10px] font-mono tracking-widest text-[#777777] uppercase bg-white px-2.5 py-1 border border-[#E5E5E5]">
                    {service.category}
                  </span>
                </div>

                <h4 className="font-serif text-2xl font-bold text-[#111111] group-hover:text-[#D71920] transition-colors">
                  {service.title}
                </h4>

                <p className="text-[#555555] text-xs leading-relaxed font-light">
                  {service.description}
                </p>

                {service.fullDetails?.metrics && (
                  <div className="pt-2 text-xs font-mono font-semibold text-[#D71920]">
                    Impact Benchmark: {service.fullDetails.metrics}
                  </div>
                )}
              </div>

              <div className="pt-8 border-t border-[#E5E5E5] mt-6 flex items-center justify-between">
                <button
                  onClick={() => setActiveModalService(service)}
                  className="inline-flex items-center gap-2 text-xs font-bold font-mono text-[#111111] group-hover:text-[#D71920] transition-colors uppercase tracking-wider cursor-pointer"
                >
                  <span>FULL DETAILS & PROCESS</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Corporate Workflow & Deliverables Framework */}
      <section className="bg-[#FAFAFA] border-y border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12 my-12">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
              METHODOLOGY
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
              Our 4-Stage Executive Delivery Process
            </h3>
            <p className="text-[#555555] text-sm font-light">
              Every Cornerpoint service follows a standardized, SEC-compliant workflow designed to minimize executive time commitment while maximizing global media impact.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="bg-white p-6 border border-[#E5E5E5] space-y-3">
              <span className="font-mono text-xs text-[#D71920] font-bold">STAGE 01</span>
              <h4 className="font-serif text-lg font-bold text-[#111111]">Strategic Discovery</h4>
              <p className="text-xs text-[#555555] leading-relaxed">
                Executive briefing, message architecture alignment, target audience framing, and legal compliance scope review.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#E5E5E5] space-y-3">
              <span className="font-mono text-xs text-[#D71920] font-bold">STAGE 02</span>
              <h4 className="font-serif text-lg font-bold text-[#111111]">Editorial & Production</h4>
              <p className="text-xs text-[#555555] leading-relaxed">
                4K cinema camera recording, high-level journalist Q&A drafting, motion graphics animation, and fact verification.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#E5E5E5] space-y-3">
              <span className="font-mono text-xs text-[#D71920] font-bold">STAGE 03</span>
              <h4 className="font-serif text-lg font-bold text-[#111111]">Multi-Channel Release</h4>
              <p className="text-xs text-[#555555] leading-relaxed">
                Simultaneous wire distribution across Bloomberg terminals, digital magazine portals, and global broadcast feeds.
              </p>
            </div>

            <div className="bg-white p-6 border border-[#E5E5E5] space-y-3">
              <span className="font-mono text-xs text-[#D71920] font-bold">STAGE 04</span>
              <h4 className="font-serif text-lg font-bold text-[#111111]">Analytics & Verification</h4>
              <p className="text-xs text-[#555555] leading-relaxed">
                Full impression auditing, executive audience demographic reporting, and long-tail lead asset integration.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="bg-[#111111] text-white p-10 sm:p-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
              NEED A TAILORED MEDIA STRATEGY?
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl font-normal">
              Request a Custom Media Proposal
            </h3>
            <p className="text-neutral-400 text-sm font-light leading-relaxed">
              Our senior strategists are ready to evaluate your corporate communications goals and deliver a comprehensive media plan within 24 hours.
            </p>
          </div>

          <button
            onClick={onOpenPartnerModal}
            className="px-8 py-4 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-mono font-bold tracking-[0.2em] uppercase transition-all shadow-lg shrink-0 cursor-pointer flex items-center gap-3"
          >
            <span>SCHEDULE STRATEGY CALL</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeModalService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-[#E5E5E5] w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-10 relative shadow-2xl space-y-8"
            >
              <button
                onClick={() => setActiveModalService(null)}
                className="absolute top-6 right-6 p-2 border border-[#E5E5E5] hover:border-[#111111] text-[#111111] transition-colors cursor-pointer"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
                  {activeModalService.category}
                </span>
                <h3 className="font-serif text-3xl sm:text-4xl font-bold text-[#111111]">
                  {activeModalService.title}
                </h3>
                <p className="text-[#555555] text-sm leading-relaxed">
                  {activeModalService.description}
                </p>
              </div>

              {activeModalService.fullDetails && (
                <div className="space-y-8 border-t border-[#E5E5E5] pt-6">
                  {activeModalService.fullDetails.image && (
                    <div className="w-full h-64 overflow-hidden border border-[#E5E5E5]">
                      <img
                        src={activeModalService.fullDetails.image}
                        alt={activeModalService.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}

                  <div className="space-y-3">
                    <h4 className="text-xs font-mono font-bold tracking-widest text-[#111111] uppercase">OVERVIEW & SCOPE</h4>
                    <p className="text-xs text-[#555555] leading-relaxed font-light">
                      {activeModalService.fullDetails.overview}
                    </p>
                  </div>

                  {activeModalService.fullDetails.features && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono font-bold tracking-widest text-[#111111] uppercase">KEY CAPABILITIES & FEATURES</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {activeModalService.fullDetails.features.map((feat, idx) => (
                          <div key={idx} className="flex items-start gap-2.5 text-xs text-[#555555]">
                            <CheckCircle2 className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeModalService.fullDetails.benefits && (
                    <div className="space-y-3 bg-[#FAFAFA] p-6 border border-[#E5E5E5]">
                      <h4 className="text-xs font-mono font-bold tracking-widest text-[#111111] uppercase">STRATEGIC BENEFITS</h4>
                      <ul className="space-y-2">
                        {activeModalService.fullDetails.benefits.map((ben, idx) => (
                          <li key={idx} className="flex items-center gap-2 text-xs text-[#555555]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D71920]"></span>
                            <span>{ben}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeModalService.fullDetails.industriesServed && (
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono font-bold tracking-widest text-[#111111] uppercase">INDUSTRIES SERVED</h4>
                      <div className="flex flex-wrap gap-2">
                        {activeModalService.fullDetails.industriesServed.map((ind, idx) => (
                          <span key={idx} className="px-3 py-1 bg-[#FAFAFA] border border-[#E5E5E5] text-[11px] font-mono text-[#555555]">
                            {ind}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-6 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-[#777777] font-mono">
                  Benchmark: {activeModalService.fullDetails?.metrics || 'Guaranteed High Impact'}
                </div>
                <button
                  onClick={() => {
                    setActiveModalService(null);
                    onOpenPartnerModal();
                  }}
                  className="px-6 py-3 bg-[#111111] hover:bg-[#D71920] text-white text-xs font-mono font-bold tracking-widest uppercase transition-colors cursor-pointer w-full sm:w-auto"
                >
                  REQUEST SERVICE PROPOSAL
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
