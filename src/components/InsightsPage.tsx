import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  Download,
  Calendar,
  Clock,
  Search,
  ArrowRight,
  X,
  CheckCircle2,
  BookOpen,
  PieChart,
  ChevronRight
} from 'lucide-react';
import { EXPANDED_INSIGHTS } from '../data/expandedContent';
import { InsightReport } from '../types';

export const InsightsPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeReport, setActiveReport] = useState<InsightReport | null>(null);

  const categories = [
    'All',
    'Media Trends',
    'Capital Markets',
    'Broadcast Production',
    'Corporate PR',
    'AI & Automation',
    'ESG & Energy',
    'Aerospace & Defense'
  ];

  const filteredReports = EXPANDED_INSIGHTS.filter((report) => {
    const matchesCategory = selectedCategory === 'All' || report.category === selectedCategory;
    const matchesSearch = report.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (report.abstract && report.abstract.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleDownload = (title: string) => {
    alert(`Report Download Started: "${title}" (PDF). A copy has also been sent to your session context.`);
  };

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      {/* Hero Section */}
      <section className="relative bg-[#FAFAFA] border-b border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <FileText className="w-3.5 h-3.5" />
            <span>EXECUTIVE INSIGHTS & WHITEPAPERS</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] max-w-4xl">
            Data-Driven Intelligence for C-Suite <span className="text-[#D71920] italic font-serif font-bold">Decision Makers.</span>
          </h1>

          <p className="text-[#555555] text-base sm:text-lg max-w-3xl font-light leading-relaxed">
            Access proprietary industry benchmarks, macroeconomic media studies, broadcast technology analyses, and SEC-compliance whitepapers produced by Cornerpoint Strategy Research.
          </p>

          <div className="pt-8 border-t border-[#E5E5E5] grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">20+</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Published Whitepapers</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">4.2M+</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Executive Readers</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">Quarterly</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Index Updates</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">100%</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Peer-Reviewed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Search */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-[#E5E5E5] pb-6">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#111111] text-white font-bold'
                    : 'bg-[#FAFAFA] text-[#555555] border border-[#E5E5E5] hover:border-[#111111]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search report titles & topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#D71920] text-xs text-[#111111] outline-none"
            />
          </div>
        </div>

        {/* Reports Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredReports.map((report) => (
            <div
              key={report.id}
              className="bg-[#FAFAFA] border border-[#E5E5E5] hover:border-[#111111] transition-all flex flex-col justify-between p-8 shadow-xs group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#777777]">
                  <span className="text-[#D71920] font-bold uppercase">{report.category}</span>
                  <span>{report.readTime} • {report.pdfSize || '3.5 MB'}</span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-[#111111] group-hover:text-[#D71920] transition-colors leading-snug">
                  {report.title}
                </h3>

                <p className="text-xs text-[#555555] font-light leading-relaxed line-clamp-3">
                  {report.abstract}
                </p>

                <div className="pt-2 text-[11px] font-mono text-[#777777]">
                  Published: {report.date}
                </div>
              </div>

              <div className="pt-6 border-t border-[#E5E5E5] mt-6 flex items-center justify-between">
                <button
                  onClick={() => setActiveReport(report)}
                  className="text-xs font-mono font-bold text-[#111111] group-hover:text-[#D71920] uppercase tracking-wider cursor-pointer flex items-center gap-1.5"
                >
                  <span>EXECUTIVE SUMMARY</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <button
                  onClick={() => handleDownload(report.title)}
                  className="p-2.5 border border-[#E5E5E5] bg-white hover:bg-[#111111] hover:text-white transition-colors cursor-pointer"
                  title="Download PDF"
                >
                  <Download className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Report Summary Modal */}
      <AnimatePresence>
        {activeReport && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-[#E5E5E5] w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-10 relative shadow-2xl space-y-6"
            >
              <button
                onClick={() => setActiveReport(null)}
                className="absolute top-6 right-6 p-2 border border-[#E5E5E5] hover:border-[#111111] text-[#111111] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-[#D71920] uppercase">{activeReport.category} • Published {activeReport.date}</span>
                <h2 className="font-serif text-3xl font-bold text-[#111111]">{activeReport.title}</h2>
                <span className="text-xs font-mono text-[#777777] block">Reading Time: {activeReport.readTime} • Download Size: {activeReport.pdfSize || '3.5 MB'}</span>
              </div>

              <div className="border-t border-[#E5E5E5] pt-6 space-y-6 text-xs text-[#555555]">
                <div className="space-y-2">
                  <h3 className="font-mono font-bold text-[#111111] uppercase tracking-wider">EXECUTIVE SUMMARY</h3>
                  <p className="leading-relaxed font-light">{activeReport.abstract}</p>
                </div>

                {activeReport.keyTakeaways && (
                  <div className="space-y-3 bg-[#FAFAFA] p-6 border border-[#E5E5E5]">
                    <h3 className="font-mono font-bold text-[#111111] uppercase tracking-wider">CORE FINDINGS & TAKEAWAYS</h3>
                    <ul className="space-y-2 font-light">
                      {activeReport.keyTakeaways.map((h, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#D71920] shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="pt-6 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
                <button
                  onClick={() => setActiveReport(null)}
                  className="px-6 py-3 border border-[#E5E5E5] text-xs font-mono font-bold uppercase w-full sm:w-auto"
                >
                  CLOSE SUMMARY
                </button>
                <button
                  onClick={() => handleDownload(activeReport.title)}
                  className="px-8 py-3 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-mono font-bold uppercase tracking-wider flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>DOWNLOAD FULL WHITEPAPER (PDF)</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
