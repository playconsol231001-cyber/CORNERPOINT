import React, { useState } from 'react';
import { FileText, ChevronRight } from 'lucide-react';
import { PublicationDetailPage } from './PublicationDetailPage';
import { getPublicationById, publications as publicationData } from '../data/publications';

export const InsightsPage: React.FC = () => {
  const [selectedPublicationId, setSelectedPublicationId] = useState<string | null>(null);

  const activePublication = getPublicationById(selectedPublicationId);

  if (activePublication) {
    return (
      <PublicationDetailPage
        publication={activePublication}
        onBack={() => setSelectedPublicationId(null)}
      />
    );
  }

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      {/* Hero Section */}
      <section className="relative bg-[#FAFAFA] border-b border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <FileText className="w-3.5 h-3.5" />
            <span>EXECUTIVE MEDIA PORTFOLIOS</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] max-w-4xl">
            Precision Publishing for <span className="text-[#D71920] italic font-serif font-bold">High-Value Audiences.</span>
          </h1>

          <p className="text-[#555555] text-base sm:text-lg max-w-3xl font-light leading-relaxed">
            Cornerpoint Media House curates three flagship editorial brands, each designed to connect enterprise leaders with credible, polished, and distribution-ready narrative content.
          </p>

          <div className="pt-8 border-t border-[#E5E5E5] grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">3</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Flagship Publications</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">Global</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Editorial Network</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">Quarterly</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Publishing Cadence</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">C-Suite</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Audience Focus</p>
            </div>
          </div>
        </div>
      </section>

      {/* Publication Cards */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-[#E5E5E5] pb-6">
          <div className="max-w-2xl space-y-2">
            <p className="text-[11px] font-mono uppercase tracking-[0.28em] text-[#D71920] font-bold">Editorial Portfolios</p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#111111] leading-tight">
              Three executive-facing media brands built for precision communication.
            </h2>
          </div>

          <p className="text-sm text-[#555555] font-light leading-relaxed max-w-xl">
            Every platform combines original reporting, executive-level storytelling, and high-trust distribution designed for business leadership audiences.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {publicationData.map((publication) => (
            <button
              key={publication.id}
              type="button"
              onClick={() => setSelectedPublicationId(publication.id)}
              className="group text-left bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#111111] transition-all flex flex-col overflow-hidden shadow-xs"
            >
              <img
                src={publication.coverImage}
                alt={publication.title}
                className="h-56 w-full object-cover border-b border-[#E5E5E5]"
              />

              <div className="p-8 flex flex-col flex-1 justify-between space-y-5">
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-[11px] font-mono text-[#777777]">
                    <span className="text-[#D71920] font-bold uppercase">{publication.category}</span>
                    <span>{publication.tag}</span>
                  </div>

                  <h3 className="font-serif text-2xl font-bold text-[#111111] group-hover:text-[#D71920] transition-colors leading-snug">
                    {publication.title}
                  </h3>

                  <p className="text-sm text-[#555555] font-light leading-relaxed">
                    {publication.summary}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E5E5E5] flex items-center justify-between text-[11px] font-mono font-bold uppercase tracking-wider text-[#111111]">
                  <span>View profile</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};
