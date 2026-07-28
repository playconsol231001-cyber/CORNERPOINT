import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Globe2,
  Users,
  BarChart3,
  Award,
  Download,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Layers,
  ChevronDown,
  Building2,
  PieChart,
  Megaphone
} from 'lucide-react';
import { CAMPAIGN_PACKAGES, EXPANDED_FAQS } from '../data/expandedContent';

interface PartnershipsPageProps {
  onOpenPartnerModal: () => void;
}

export const PartnershipsPage: React.FC<PartnershipsPageProps> = ({ onOpenPartnerModal }) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const partnershipFaqs = EXPANDED_FAQS.filter((f) => f.category === 'Partnerships' || f.category === 'Media Buying');

  const handleDownloadMediaKit = () => {
    alert('Cornerpoint Media Kit (2026 Edition) Download Initiated. A copy has also been sent to your session context.');
  };

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      {/* Hero Section */}
      <section className="relative bg-[#FAFAFA] border-b border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <Globe2 className="w-3.5 h-3.5" />
            <span>GLOBAL MEDIA PARTNERSHIPS</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] max-w-4xl">
            Amplify Your Corporate Voice Across <span className="text-[#D71920] italic font-serif font-bold">4.2 Million Decision Makers.</span>
          </h1>

          <p className="text-[#555555] text-base sm:text-lg max-w-3xl font-light leading-relaxed">
            Partner with Cornerpoint Media House to co-publish high-impact industry research, sponsor executive podcasts, execute targeted IP ad takeovers, and position your brand at the center of international business dialogue.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-4">
            <button
              onClick={onOpenPartnerModal}
              className="px-8 py-4 bg-[#111111] hover:bg-[#D71920] text-white text-xs font-mono font-bold tracking-[0.2em] uppercase transition-colors shadow-md cursor-pointer flex items-center gap-3"
            >
              <span>PARTNER WITH US</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={handleDownloadMediaKit}
              className="px-6 py-4 border border-[#E5E5E5] hover:border-[#111111] bg-white text-[#111111] hover:text-[#D71920] text-xs font-mono font-bold tracking-[0.2em] uppercase transition-colors shadow-xs cursor-pointer flex items-center gap-2"
            >
              <Download className="w-4 h-4 text-[#D71920]" />
              <span>DOWNLOAD MEDIA KIT 2026 (PDF)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Audience Reach & Statistics */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
            AUDIENCE DEMOGRAPHICS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
            Unmatched Reach Into C-Suites & Capital Markets
          </h2>
          <p className="text-[#555555] text-sm font-light">
            Our readers and viewers are not passive browsers. They are institutional leaders actively managing capital, supply chains, and technology transformations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-8 space-y-4 text-center">
            <div className="w-12 h-12 bg-white border border-[#E5E5E5] flex items-center justify-center mx-auto text-[#D71920]">
              <Users className="w-6 h-6" />
            </div>
            <p className="font-serif text-4xl font-bold text-[#111111]">68%</p>
            <h3 className="font-serif text-lg font-bold text-[#111111]">C-Suite & Board Members</h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              CEOs, CFOs, CCOs, Managing Directors, and Board Chairs across Fortune 500 & middle-market leaders.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-8 space-y-4 text-center">
            <div className="w-12 h-12 bg-white border border-[#E5E5E5] flex items-center justify-center mx-auto text-[#D71920]">
              <PieChart className="w-6 h-6" />
            </div>
            <p className="font-serif text-4xl font-bold text-[#111111]">$14.2B</p>
            <h3 className="font-serif text-lg font-bold text-[#111111]">Combined Purchasing Power</h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Direct budget authority over enterprise software, heavy industry, capital equipment, and professional advisory.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-8 space-y-4 text-center">
            <div className="w-12 h-12 bg-white border border-[#E5E5E5] flex items-center justify-center mx-auto text-[#D71920]">
              <Globe2 className="w-6 h-6" />
            </div>
            <p className="font-serif text-4xl font-bold text-[#111111]">65+</p>
            <h3 className="font-serif text-lg font-bold text-[#111111]">Countries Reached</h3>
            <p className="text-xs text-[#555555] leading-relaxed">
              Syndicated distribution across North America (45%), Europe (30%), Asia-Pacific (18%), and Middle East (7%).
            </p>
          </div>
        </div>
      </section>

      {/* Why Partner With Us */}
      <section className="bg-[#FAFAFA] border-y border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
                THE CORNERPOINT ADVANTAGE
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
                Why Leading Brands Partner With Us
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white p-8 border border-[#E5E5E5] space-y-3">
              <span className="text-xs font-mono text-[#D71920] font-bold">01 / INTEGRITY</span>
              <h3 className="font-serif text-xl font-bold text-[#111111]">Journalistic Authenticity</h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                We avoid generic promotional PR blasts. Our senior editors work with your team to craft factual, narrative-rich features that build genuine trust.
              </p>
            </div>

            <div className="bg-white p-8 border border-[#E5E5E5] space-y-3">
              <span className="text-xs font-mono text-[#D71920] font-bold">02 / PRECISION</span>
              <h3 className="font-serif text-xl font-bold text-[#111111]">Account-Based IP Targeting</h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                Reach exact target corporate campuses and financial offices with zero wasted impression budget on random consumer traffic.
              </p>
            </div>

            <div className="bg-white p-8 border border-[#E5E5E5] space-y-3">
              <span className="text-xs font-mono text-[#D71920] font-bold">03 / MULTI-FORMAT</span>
              <h3 className="font-serif text-xl font-bold text-[#111111]">360° Asset Yield</h3>
              <p className="text-xs text-[#555555] leading-relaxed">
                A single executive interview session yields 4K video cuts, podcast episodes, digital magazine features, and social media reels.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Campaign Packages Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
            STRUCTURED CAMPAIGNS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
            Media Partnership Packages
          </h2>
          <p className="text-[#555555] text-sm font-light">
            Select a turnkey partnership package tailored to your organization's scale and goals. Custom multi-year agreements are available upon request.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CAMPAIGN_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white border p-8 flex flex-col justify-between relative shadow-xs transition-all duration-300 ${
                pkg.popular
                  ? 'border-[#D71920] ring-1 ring-[#D71920]'
                  : 'border-[#E5E5E5] hover:border-[#111111]'
              }`}
            >
              {pkg.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D71920] text-white text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1">
                  MOST POPULAR CHOICE
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#111111]">{pkg.name}</h3>
                  <p className="text-xs text-[#777777] mt-1 font-light">{pkg.tagline}</p>
                </div>

                <div>
                  <span className="font-serif text-3xl font-bold text-[#111111]">{pkg.price}</span>
                  <span className="text-[11px] text-[#777777] font-mono block mt-1">{pkg.reachEstimate}</span>
                </div>

                <div className="border-t border-[#E5E5E5] pt-4 space-y-3">
                  {pkg.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#555555]">
                      <CheckCircle2 className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-8 mt-6 border-t border-[#E5E5E5]">
                <button
                  onClick={onOpenPartnerModal}
                  className={`w-full py-3 text-xs font-mono font-bold tracking-wider uppercase transition-colors cursor-pointer ${
                    pkg.popular
                      ? 'bg-[#D71920] text-white hover:bg-[#B81218]'
                      : 'bg-[#111111] text-white hover:bg-[#D71920]'
                  }`}
                >
                  RESERVE PACKAGE
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Collaboration Process */}
      <section className="bg-[#FAFAFA] border-y border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
              WORKFLOW
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
              The Collaboration Process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#111111] text-white font-mono font-bold flex items-center justify-center mx-auto text-sm">
                1
              </div>
              <h3 className="font-serif text-lg font-bold text-[#111111]">Discovery & Alignment</h3>
              <p className="text-xs text-[#555555] font-light">
                We review brand goals, target enterprise accounts, and key messaging pillars.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#111111] text-white font-mono font-bold flex items-center justify-center mx-auto text-sm">
                2
              </div>
              <h3 className="font-serif text-lg font-bold text-[#111111]">Editorial Production</h3>
              <p className="text-xs text-[#555555] font-light">
                Our newsroom conducts interviews, films 4K media, and designs layout spreads.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#111111] text-white font-mono font-bold flex items-center justify-center mx-auto text-sm">
                3
              </div>
              <h3 className="font-serif text-lg font-bold text-[#111111]">Syndicated Launch</h3>
              <p className="text-xs text-[#555555] font-light">
                Multi-wire launch across Bloomberg, digital magazines, podcasts, and social feeds.
              </p>
            </div>

            <div className="space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#111111] text-white font-mono font-bold flex items-center justify-center mx-auto text-sm">
                4
              </div>
              <h3 className="font-serif text-lg font-bold text-[#111111]">Impact Analytics</h3>
              <p className="text-xs text-[#555555] font-light">
                Comprehensive reporting on reader job titles, companies, and direct lead generation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 py-20 space-y-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
            QUESTIONS & ANSWERS
          </span>
          <h2 className="font-serif text-3xl font-normal text-[#111111]">
            Media Partnership FAQs
          </h2>
        </div>

        <div className="space-y-4">
          {partnershipFaqs.map((faq) => (
            <div key={faq.id} className="border border-[#E5E5E5] bg-white">
              <button
                onClick={() => setOpenFaqId(openFaqId === faq.id ? null : faq.id)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif font-bold text-lg text-[#111111] hover:text-[#D71920] transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${openFaqId === faq.id ? 'rotate-180 text-[#D71920]' : 'text-[#777777]'}`} />
              </button>
              {openFaqId === faq.id && (
                <div className="px-6 pb-6 text-xs text-[#555555] leading-relaxed font-light border-t border-[#E5E5E5] pt-4">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="bg-[#111111] text-white p-12 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-5xl font-normal">
            Ready to Become an Official Media Partner?
          </h2>
          <p className="text-neutral-400 text-sm max-w-2xl mx-auto font-light leading-relaxed">
            Connect with our partnership directors to reserve your category space and structure a custom campaign tailored to your business objectives.
          </p>
          <button
            onClick={onOpenPartnerModal}
            className="px-8 py-4 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-mono font-bold tracking-[0.2em] uppercase transition-colors inline-flex items-center gap-3 cursor-pointer"
          >
            <span>SCHEDULE PARTNERSHIP BRIEFING</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
