import React from 'react';
import { motion } from 'motion/react';
import {
  Globe,
  Award,
  Users,
  ShieldCheck,
  TrendingUp,
  MapPin,
  CheckCircle2,
  ArrowRight,
  HeartHandshake,
  Compass,
  FileCheck2,
  Quote
} from 'lucide-react';
import { EXPANDED_CASE_STUDIES } from '../data/expandedContent';

interface ImpactPageProps {
  onOpenPartnerModal: () => void;
  onNavigateContact?: () => void;
}

export const ImpactPage: React.FC<ImpactPageProps> = ({ onOpenPartnerModal, onNavigateContact }) => {
  const caseHighlights = EXPANDED_CASE_STUDIES.slice(0, 4);

  const awards = [
    { year: '2025', title: 'Global Broadcast Excellence Award', org: 'International Media Guild' },
    { year: '2025', title: 'Best Financial Journalism Desk', org: 'European Press Association' },
    { year: '2024', title: 'Digital Magazine Design Gold Winner', org: 'Telly Awards International' },
    { year: '2024', title: 'SEC Compliance Transparency Citation', org: 'Capital Markets Institute' }
  ];

  const timeline = [
    { year: '2016', title: 'Bureau Founding', desc: 'Cornerpoint established in Florida with initial focus on trade journalism.' },
    { year: '2019', title: 'European Bureau Expansion', desc: 'Opened London and Zurich desks to cover international capital markets.' },
    { year: '2022', title: '4K Broadcast Infrastructure', desc: 'Deployed full mobile newsroom units and satellite live-stream rigs.' },
    { year: '2024', title: 'Asian Network Launch', desc: 'Established Singapore and Dubai bureaus reaching APAC decision makers.' },
    { year: '2026', title: '4.2M Verified Subscriber Milestone', desc: 'Recognized as one of the fastest-growing executive media companies globally.' }
  ];

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      {/* Hero Section */}
      <section className="relative bg-[#FAFAFA] border-b border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <Globe className="w-3.5 h-3.5" />
            <span>OUR GLOBAL IMPACT</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] max-w-4xl">
            Journalism That Shapes Policy, Markets, and <span className="text-[#D71920] italic font-serif font-bold">Global Progress.</span>
          </h1>

          <p className="text-[#555555] text-base sm:text-lg max-w-3xl font-light leading-relaxed">
            At Cornerpoint Media House, our impact is measured not just in readership numbers, but in the capital unlocked, regulatory clarity achieved, and transformative corporate narratives brought to the world stage.
          </p>

          <div className="pt-8 border-t border-[#E5E5E5] grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="font-serif text-4xl font-bold text-[#111111]">65+</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Countries Served</p>
            </div>
            <div>
              <p className="font-serif text-4xl font-bold text-[#111111]">4.2M+</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Verified Readers</p>
            </div>
            <div>
              <p className="font-serif text-4xl font-bold text-[#111111]">120+</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Active Correspondents</p>
            </div>
            <div>
              <p className="font-serif text-4xl font-bold text-[#111111]">$18B+</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Client Deal Flow Value</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Impact Section */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
              MISSION & PURPOSE
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#111111]">
              Restoring Integrity & Depth to Global Business Media
            </h2>
            <p className="text-[#555555] text-sm leading-relaxed font-light">
              In an era dominated by clickbait and superficial social noise, Cornerpoint stands firm as a beacon of verified, journalism-first reporting. We believe that well-researched stories have the power to educate markets, bridge geopolitical divides, and foster sustainable economic development.
            </p>
            <div className="space-y-3 pt-2">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D71920] shrink-0 mt-0.5" />
                <p className="text-xs text-[#555555]"><strong>Zero Speculative Reporting:</strong> Every story is cross-verified by independent desk editors.</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D71920] shrink-0 mt-0.5" />
                <p className="text-xs text-[#555555]"><strong>Global Cultural Context:</strong> Bureau desks located in key capital markets ensure localized understanding.</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D71920] shrink-0 mt-0.5" />
                <p className="text-xs text-[#555555]"><strong>Access for Emerging Leaders:</strong> Supporting underrepresented founders through dedicated editorial features.</p>
              </div>
            </div>
          </div>

          <div className="relative border border-[#E5E5E5] bg-[#FAFAFA] p-8 space-y-6">
            <div className="w-full h-72 overflow-hidden border border-[#E5E5E5]">
              <img
                src="https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=80"
                alt="Cornerpoint Global Bureau Operations"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-4 bg-white border border-[#E5E5E5] text-xs font-mono text-[#555555] flex items-center justify-between">
              <span>Primary Bureau Desk: Florida HQ</span>
              <span className="text-[#D71920] font-bold">24/7 ACTIVE DISPATCH</span>
            </div>
          </div>
        </div>
      </section>

      {/* Awards & Recognized Achievements */}
      <section className="bg-[#FAFAFA] border-y border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
              HONORS & ACCREDITATIONS
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
              Recognized Across International Media Guilds
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {awards.map((award, idx) => (
              <div key={idx} className="bg-white border border-[#E5E5E5] p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <Award className="w-8 h-8 text-[#D71920]" />
                  <span className="font-mono text-xs font-bold text-[#777777]">{award.year}</span>
                </div>
                <h3 className="font-serif text-lg font-bold text-[#111111]">{award.title}</h3>
                <p className="text-xs text-[#555555] font-light">{award.org}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Quotes & Case Highlights */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
            CLIENT TESTIMONIALS & CASE HIGHLIGHTS
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
            Real Results From Global Industry Leaders
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {caseHighlights.map((cs) => (
            <div key={cs.id} className="bg-[#FAFAFA] border border-[#E5E5E5] p-8 space-y-6 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-[#D71920] uppercase tracking-wider">{cs.category}</span>
                  <span className="text-[11px] font-mono text-[#777777]">{cs.client}</span>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#111111]">{cs.title}</h3>
                <p className="text-xs text-[#555555] leading-relaxed font-light">{cs.challenge}</p>
              </div>

              {cs.quote && (
                <div className="bg-white p-6 border-l-2 border-[#D71920] border-y border-r border-[#E5E5E5] space-y-2">
                  <Quote className="w-5 h-5 text-[#D71920]" />
                  <p className="text-xs italic text-[#111111] leading-relaxed font-serif">"{cs.quote.text}"</p>
                  <p className="text-[11px] font-mono font-bold text-[#555555] pt-1">— {cs.quote.author}, {cs.quote.role}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Strategic Vision Timeline */}
      <section className="bg-[#FAFAFA] border-y border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
              OUR JOURNEY
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
              A Decade of Executive Growth
            </h2>
          </div>

          <div className="space-y-8 relative before:absolute before:inset-0 before:left-4 sm:before:left-1/2 before:w-0.5 before:bg-[#E5E5E5]">
            {timeline.map((item, idx) => (
              <div key={idx} className={`relative flex flex-col sm:flex-row items-start ${idx % 2 === 0 ? 'sm:flex-row-reverse' : ''}`}>
                <div className="w-full sm:w-1/2 px-8 py-4 bg-white border border-[#E5E5E5] space-y-2 z-10 shadow-xs">
                  <span className="font-mono text-xs font-bold text-[#D71920]">{item.year}</span>
                  <h3 className="font-serif text-lg font-bold text-[#111111]">{item.title}</h3>
                  <p className="text-xs text-[#555555] font-light leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="bg-[#111111] text-white p-12 text-center space-y-6">
          <h2 className="font-serif text-3xl sm:text-5xl font-normal">
            Join Us in Shaping the Future of Global Journalism
          </h2>
          <p className="text-neutral-400 text-sm max-w-2xl mx-auto font-light leading-relaxed">
            Whether you represent a Fortune 500 enterprise, an institutional investor, or an emerging technology pioneer, let's build an enduring story together.
          </p>
          <button
            onClick={onOpenPartnerModal}
            className="px-8 py-4 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-mono font-bold tracking-[0.2em] uppercase transition-colors inline-flex items-center gap-3 cursor-pointer"
          >
            <span>START A PARTNERSHIP DISCOVERY</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>
    </div>
  );
};
