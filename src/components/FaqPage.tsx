import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  HelpCircle,
  Search,
  ChevronDown,
  Mail,
  ArrowRight,
  MessageSquare
} from 'lucide-react';
import { EXPANDED_FAQS } from '../data/expandedContent';

interface FaqPageProps {
  onNavigateContact: () => void;
  onOpenPartnerModal: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigateContact, onOpenPartnerModal }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  const categories = ['All', 'General', 'Editorial', 'Partnerships', 'Media Buying', 'Careers', 'Compliance'];

  const filteredFaqs = EXPANDED_FAQS.filter((faq) => {
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      {/* Hero Section */}
      <section className="relative bg-[#FAFAFA] border-b border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>KNOWLEDGE BASE & FAQ HUB</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] max-w-4xl">
            Frequently Asked <span className="text-[#D71920] italic font-serif font-bold">Questions.</span>
          </h1>

          <p className="text-[#555555] text-base sm:text-lg max-w-3xl font-light leading-relaxed">
            Find answers regarding corporate editorial standards, broadcast syndication schedules, media buying specifications, compliance protocols, and partnership structures.
          </p>

          {/* Search Box */}
          <div className="relative max-w-2xl pt-4">
            <Search className="w-5 h-5 text-[#777777] absolute left-4 top-9 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search by keyword (e.g. syndication, SEC compliance, press release, pricing)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-white border border-[#E5E5E5] focus:border-[#D71920] text-sm text-[#111111] outline-none shadow-xs"
            />
          </div>
        </div>
      </section>

      {/* Filter Tabs & FAQ List */}
      <section className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 py-16 space-y-8">
        <div className="flex flex-wrap gap-2 border-b border-[#E5E5E5] pb-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#111111] text-white font-bold'
                  : 'bg-[#FAFAFA] text-[#555555] border border-[#E5E5E5] hover:border-[#111111]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {filteredFaqs.map((faq) => (
            <div key={faq.id} className="border border-[#E5E5E5] bg-white shadow-xs">
              <button
                onClick={() => setOpenFaqId(openFaqId === faq.id ? null : faq.id)}
                className="w-full p-6 text-left flex items-center justify-between gap-4 font-serif font-bold text-lg text-[#111111] hover:text-[#D71920] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-mono text-[#D71920] uppercase border border-[#E5E5E5] bg-[#FAFAFA] px-2 py-0.5">
                    {faq.category}
                  </span>
                  <span>{faq.question}</span>
                </div>
                <ChevronDown className={`w-5 h-5 shrink-0 transition-transform ${openFaqId === faq.id ? 'rotate-180 text-[#D71920]' : 'text-[#777777]'}`} />
              </button>

              {openFaqId === faq.id && (
                <div className="px-6 pb-6 text-xs text-[#555555] leading-relaxed font-light border-t border-[#E5E5E5] pt-4 bg-[#FAFAFA]">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Still Have Questions Banner */}
      <section className="max-w-5xl mx-auto px-6 sm:px-8 lg:px-12 py-8">
        <div className="bg-[#111111] text-white p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <h3 className="font-serif text-2xl font-bold">Have a Custom Question?</h3>
            <p className="text-neutral-400 text-xs font-light">
              Our editorial and media strategy desks are available 24/7 to assist with specialized inquiries.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={onNavigateContact}
              className="px-6 py-3 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-mono font-bold tracking-wider uppercase transition-colors cursor-pointer"
            >
              CONTACT MEDIA DESK
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
