import React, { useState } from 'react';
import { ShieldCheck, FileText, Lock, Globe } from 'lucide-react';

export const LegalPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms' | 'cookies' | 'disclaimer'>('privacy');

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      <section className="bg-[#FAFAFA] border-b border-[#E5E5E5] py-16 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>LEGAL & COMPLIANCE FRAMEWORK</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-normal text-[#111111]">
            Legal Governance & Policies
          </h1>
          <p className="text-xs text-[#777777] font-mono">
            Last Updated: January 1, 2026 • Compliant with SEC, GDPR, CCPA & International Press Laws
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Navigation Tabs */}
          <div className="lg:col-span-3 space-y-2">
            <button
              onClick={() => setActiveTab('privacy')}
              className={`w-full p-4 text-left font-mono text-xs uppercase font-bold border transition-colors cursor-pointer ${
                activeTab === 'privacy'
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#FAFAFA] text-[#555555] border-[#E5E5E5] hover:border-[#111111]'
              }`}
            >
              PRIVACY POLICY
            </button>
            <button
              onClick={() => setActiveTab('terms')}
              className={`w-full p-4 text-left font-mono text-xs uppercase font-bold border transition-colors cursor-pointer ${
                activeTab === 'terms'
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#FAFAFA] text-[#555555] border-[#E5E5E5] hover:border-[#111111]'
              }`}
            >
              TERMS OF USE
            </button>
            <button
              onClick={() => setActiveTab('cookies')}
              className={`w-full p-4 text-left font-mono text-xs uppercase font-bold border transition-colors cursor-pointer ${
                activeTab === 'cookies'
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#FAFAFA] text-[#555555] border-[#E5E5E5] hover:border-[#111111]'
              }`}
            >
              COOKIE POLICY
            </button>
            <button
              onClick={() => setActiveTab('disclaimer')}
              className={`w-full p-4 text-left font-mono text-xs uppercase font-bold border transition-colors cursor-pointer ${
                activeTab === 'disclaimer'
                  ? 'bg-[#111111] text-white border-[#111111]'
                  : 'bg-[#FAFAFA] text-[#555555] border-[#E5E5E5] hover:border-[#111111]'
              }`}
            >
              EDITORIAL DISCLAIMER
            </button>
          </div>

          {/* Policy Text Area */}
          <div className="lg:col-span-9 bg-[#FAFAFA] border border-[#E5E5E5] p-8 sm:p-12 space-y-6 text-xs text-[#555555] leading-relaxed font-light">
            {activeTab === 'privacy' && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl font-bold text-[#111111]">Privacy Policy</h2>
                <p>
                  Cornerpoint Media House ("Company," "we," "us," or "our") respects your privacy and is committed to protecting the personal data of our executive subscribers, readers, partners, and clients. This Privacy Policy governs your use of our digital platforms, newsletters, and media syndication channels.
                </p>
                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">1. Information We Collect</h3>
                <p>
                  We collect information you provide directly to us when subscribing to briefings, requesting media proposals, or applying for careers. This includes corporate email addresses, executive job titles, company names, and phone numbers.
                </p>
                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">2. Use of Information</h3>
                <p>
                  We utilize collected data exclusively for delivering executive news briefings, verifying compliance eligibility, managing account-based ad delivery, and responding to business inquiries. We never sell personal subscriber records to third-party data brokers.
                </p>
                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">3. Data Protection Rights (GDPR & CCPA)</h3>
                <p>
                  Under international privacy frameworks, subscribers maintain the right to request full data export, correction, or permanent deletion from our active dispatch databases at any time by contacting legal@cornerpointmedia.com.
                </p>
              </div>
            )}

            {activeTab === 'terms' && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl font-bold text-[#111111]">Terms of Use</h2>
                <p>
                  By accessing Cornerpoint Media House platforms, publications, or broadcast feeds, you agree to comply with these binding Terms of Use.
                </p>
                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">1. Intellectual Property & Copyright</h3>
                <p>
                  All articles, 4K video broadcasts, digital magazine layouts, and research reports are protected under US and international copyright laws. Reproduction without prior written permission from Cornerpoint Editorial Board is strictly prohibited.
                </p>
                <h3 className="font-mono font-bold text-[#111111] uppercase text-sm">2. Syndication Licensing</h3>
                <p>
                  Syndicated news partners operating under active license agreements may republish articles strictly in accordance with their designated wire parameters and canonical tag requirements.
                </p>
              </div>
            )}

            {activeTab === 'cookies' && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl font-bold text-[#111111]">Cookie Policy</h2>
                <p>
                  Our platform utilizes essential functional cookies and account-based measurement tools to optimize reader experience and measure aggregate readership metrics across corporate IP ranges.
                </p>
                <p>
                  Readers may manage cookie preferences via their browser settings or request opt-out of analytical tracking at any time.
                </p>
              </div>
            )}

            {activeTab === 'disclaimer' && (
              <div className="space-y-6">
                <h2 className="font-serif text-2xl font-bold text-[#111111]">Editorial & Financial Disclaimer</h2>
                <p>
                  Articles, reports, and interviews published by Cornerpoint Media House are provided for informational and educational purposes only and do not constitute financial, legal, investment, or tax advice.
                </p>
                <p>
                  Sponsored articles and partner campaigns are clearly labeled in compliance with SEC regulations and Federal Trade Commission guidelines.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
