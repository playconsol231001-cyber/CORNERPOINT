import React from 'react';
import { ArrowLeft, Calendar, FileText, BookOpen, ExternalLink } from 'lucide-react';
import { PublicationItem } from '../data/publications';

interface PublicationDetailPageProps {
  publication: PublicationItem;
  onBack: () => void;
}

export const PublicationDetailPage: React.FC<PublicationDetailPageProps> = ({ publication, onBack }) => {
  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      <section className="relative overflow-hidden border-b border-[#E5E5E5] px-6 py-20 sm:px-8 lg:px-12">
        <div className="absolute inset-0">
          <img
            src={publication.bannerImage}
            alt={`${publication.title} banner`}
            className="h-full w-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111111]/85 via-[#111111]/65 to-[#111111]/35" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(215,25,32,0.25),transparent_33%)]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto space-y-8">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 border border-white/40 bg-white/10 backdrop-blur-sm px-4 py-2 text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-white hover:border-[#D71920] hover:bg-[#D71920] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to publications</span>
          </button>

          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
            <div className="space-y-5 text-white">
              <p className="text-[11px] font-mono font-bold uppercase tracking-[0.28em] text-[#FFB3B3]">
                {publication.eyebrow}
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-white">
                {publication.title}
              </h1>
              <p className="font-serif text-2xl sm:text-3xl text-white/90 italic">
                {publication.headline}
              </p>
              <p className="max-w-2xl text-base leading-relaxed text-white/85 font-light">
                {publication.editorialRemit}
              </p>
            </div>

          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-12">
        <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-8">
              <p className="text-[11px] font-mono font-bold uppercase tracking-[0.28em] text-[#D71920]">Editorial remit</p>
              <p className="mt-4 text-base leading-relaxed text-[#555555] font-light">{publication.summary}</p>
            </div>

          </div>

          <div className="space-y-6">
            <div className="border border-[#E5E5E5] bg-[#111111] p-8 text-white">
              <div className="flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.24em] text-[#D7D7D7]">
                <FileText className="w-4 h-4 text-[#D71920]" />
                <span>Coverage areas</span>
              </div>
              <ul className="mt-5 space-y-3 text-sm font-light leading-relaxed">
                {publication.coverageAreas.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 text-[#D71920]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>

        <div className="mt-8 border border-[#E5E5E5] bg-white p-8">
          <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] pb-4">
            <div>
              <p className="text-[11px] font-mono font-bold uppercase tracking-[0.28em] text-[#D71920]">Professional categories</p>
              <h3 className="mt-2 font-serif text-3xl font-bold text-[#111111]">Strategic audiences and editorial focus</h3>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-6">
              <h4 className="text-sm font-semibold text-[#111111]">Core verticals</h4>
              <ul className="mt-4 space-y-3 text-sm text-[#555555] font-light">
                <li>Mobility Strategy & Fleet Operations</li>
                <li>Infrastructure Investment & Asset Planning</li>
                <li>Supply Chain Resilience & Logistics</li>
              </ul>
            </div>
            <div className="border border-[#E5E5E5] bg-[#FAFAFA] p-6">
              <h4 className="text-sm font-semibold text-[#111111]">Editorial priorities</h4>
              <ul className="mt-4 space-y-3 text-sm text-[#555555] font-light">
                <li>Executive-level transport economics</li>
                <li>Data-driven route optimization</li>
                <li>Future infrastructure governance</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
