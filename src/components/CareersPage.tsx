import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Briefcase,
  Users,
  Award,
  Globe2,
  CheckCircle2,
  ArrowRight,
  X,
  ChevronRight,
  Send,
  HeartHandshake,
  Sparkles,
  Building2
} from 'lucide-react';
import { EXPANDED_CAREERS, EXPANDED_FAQS } from '../data/expandedContent';
import { CareerPosition } from '../types';

export const CareersPage: React.FC = () => {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [activeJob, setActiveJob] = useState<CareerPosition | null>(null);
  const [applyModalJob, setApplyModalJob] = useState<CareerPosition | null>(null);
  const [appliedSubmitted, setAppliedSubmitted] = useState(false);

  const [applicant, setApplicant] = useState({
    name: '',
    email: '',
    phone: '',
    portfolioUrl: '',
    linkedinUrl: '',
    coverLetter: ''
  });

  // simple captcha + anti-bot for applications
  const [appCaptchaQuestion, setAppCaptchaQuestion] = useState('');
  const [appCaptchaAnswer, setAppCaptchaAnswer] = useState<number | null>(null);
  const [appCaptchaInput, setAppCaptchaInput] = useState('');
  const [appHoneypot, setAppHoneypot] = useState('');
  const [appStart, setAppStart] = useState<number>(Date.now());

  const departments = ['All', 'Editorial', 'Video Production', 'Media Sales', 'Technology', 'Creative Direction', 'Strategy'];

  const filteredJobs = selectedDept === 'All'
    ? EXPANDED_CAREERS
    : EXPANDED_CAREERS.filter((j) => j.department === selectedDept);

  const careerFaqs = EXPANDED_FAQS.filter((f) => f.category === 'Careers');

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // anti-bot checks
    if (appHoneypot && appHoneypot.trim() !== '') return;
    if (Date.now() - appStart < 1500) return;
    if (appCaptchaAnswer === null || parseInt(appCaptchaInput || '0', 10) !== appCaptchaAnswer) return;

    // send
    import('../utils/sendForm').then(({ sendForm }) => {
      sendForm({ type: 'careers', applicant })
        .then(() => setAppliedSubmitted(true))
        .catch((err: any) => {
          console.error('Application submit failed', err);
          alert('Submission failed: ' + (err?.message || String(err)));
        });
    });
  };

  React.useEffect(() => {
    // generate app captcha
    const a = Math.floor(Math.random() * 20) + 4;
    const b = Math.floor(Math.random() * 20) + 3;
    setAppCaptchaQuestion(`${a} + ${b} = ?`);
    setAppCaptchaAnswer(a + b);
    setAppCaptchaInput('');
    setAppStart(Date.now());
  }, [applyModalJob]);

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      {/* Hero Section */}
      <section className="relative bg-[#FAFAFA] border-b border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <Briefcase className="w-3.5 h-3.5" />
            <span>CAREERS AT CORNERPOINT</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] max-w-4xl">
            Shape the Future of International <span className="text-[#D71920] italic font-serif font-bold">Executive Media.</span>
          </h1>

          <p className="text-[#555555] text-base sm:text-lg max-w-3xl font-light leading-relaxed">
            Join an elite global network of veteran business journalists, 4K cinema directors, media strategists, and technology engineers dedicated to truth, depth, and creative excellence.
          </p>

          <div className="pt-8 border-t border-[#E5E5E5] grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">6</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Global Bureau Desks</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">120+</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Full-Time Staff</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">4.8/5</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Employee Satisfaction</p>
            </div>
            <div>
              <p className="font-serif text-3xl font-bold text-[#111111]">100%</p>
              <p className="text-xs text-[#777777] font-mono tracking-wider uppercase mt-1">Health & Growth Coverage</p>
            </div>
          </div>
        </div>
      </section>

      {/* Culture & Life at Cornerpoint */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
            LIFE AT CORNERPOINT
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
            Our Culture & Operating Principles
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-8 space-y-4">
            <div className="w-12 h-12 bg-white border border-[#E5E5E5] flex items-center justify-center text-[#D71920]">
              <Award className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#111111]">Uncompromising Quality</h3>
            <p className="text-xs text-[#555555] leading-relaxed font-light">
              We take pride in crafting work that stands the test of time. Every article, film, and graphic spread undergoes rigorous peer review.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-8 space-y-4">
            <div className="w-12 h-12 bg-white border border-[#E5E5E5] flex items-center justify-center text-[#D71920]">
              <Globe2 className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#111111]">Global Mobility</h3>
            <p className="text-xs text-[#555555] leading-relaxed font-light">
              Our staff enjoy opportunities for bureau exchanges across Florida, New York, London, Zurich, Dubai, and Singapore.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-8 space-y-4">
            <div className="w-12 h-12 bg-white border border-[#E5E5E5] flex items-center justify-center text-[#D71920]">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-xl font-bold text-[#111111]">Empowered Autonomy</h3>
            <p className="text-xs text-[#555555] leading-relaxed font-light">
              We hire experienced professionals and trust them with creative freedom, providing top-tier equipment and editorial support.
            </p>
          </div>
        </div>
      </section>

      {/* Open Positions Directory */}
      <section className="bg-[#FAFAFA] border-y border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase mb-2 block">
                CURRENT OPPORTUNITIES
              </span>
              <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
                Open Career Positions
              </h2>
            </div>

            {/* Department Filters */}
            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => (
                <button
                  key={dept}
                  onClick={() => setSelectedDept(dept)}
                  className={`px-3.5 py-2 text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                    selectedDept === dept
                      ? 'bg-[#111111] text-white font-bold'
                      : 'bg-white text-[#555555] border border-[#E5E5E5] hover:border-[#111111]'
                  }`}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>

          {/* Job Cards */}
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                className="bg-white border border-[#E5E5E5] hover:border-[#111111] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 transition-all shadow-xs group"
              >
                <div className="space-y-2 max-w-2xl">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[10px] font-mono uppercase bg-[#FAFAFA] border border-[#E5E5E5] px-2.5 py-0.5 text-[#D71920] font-bold">
                      {job.department}
                    </span>
                    <span className="text-[10px] font-mono text-[#777777] uppercase">
                      {job.location} • {job.type}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-[#111111] group-hover:text-[#D71920] transition-colors">
                    {job.title}
                  </h3>
                  <p className="text-xs text-[#555555] font-light leading-relaxed">
                    {job.description}
                  </p>
                </div>

                <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto">
                  <button
                    onClick={() => setActiveJob(job)}
                    className="px-5 py-3 border border-[#E5E5E5] hover:border-[#111111] bg-[#FAFAFA] hover:bg-white text-xs font-mono font-bold uppercase tracking-wider text-[#111111] transition-colors cursor-pointer"
                  >
                    VIEW ROLE DETAILS
                  </button>
                  <button
                    onClick={() => {
                      setApplyModalJob(job);
                      setAppliedSubmitted(false);
                    }}
                    className="px-6 py-3 bg-[#111111] hover:bg-[#D71920] text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    APPLY NOW
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hiring Process */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-20 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
            TRANSPARENT SELECTION
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#111111]">
            Our 4-Stage Hiring Process
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-6 space-y-3">
            <span className="text-xs font-mono font-bold text-[#D71920]">01 / REVIEW</span>
            <h3 className="font-serif text-lg font-bold text-[#111111]">Portfolio & CV</h3>
            <p className="text-xs text-[#555555] font-light">
              Evaluation of past published work, cinema reels, or engineering repositories.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-6 space-y-3">
            <span className="text-xs font-mono font-bold text-[#D71920]">02 / DISCOVERY</span>
            <h3 className="font-serif text-lg font-bold text-[#111111]">Screening Interview</h3>
            <p className="text-xs text-[#555555] font-light">
              30-minute conversation with our Talent Acquisition Lead regarding alignment and experience.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-6 space-y-3">
            <span className="text-xs font-mono font-bold text-[#D71920]">03 / PRACTICAL</span>
            <h3 className="font-serif text-lg font-bold text-[#111111]">Skills Assessment</h3>
            <p className="text-xs text-[#555555] font-light">
              Paid writing exercise, editing assignment, or technical architectural review.
            </p>
          </div>

          <div className="bg-[#FAFAFA] border border-[#E5E5E5] p-6 space-y-3">
            <span className="text-xs font-mono font-bold text-[#D71920]">04 / OFFER</span>
            <h3 className="font-serif text-lg font-bold text-[#111111]">Panel Discovery & Offer</h3>
            <p className="text-xs text-[#555555] font-light">
              Final panel meeting with Bureau Directors followed by formal written offer.
            </p>
          </div>
        </div>
      </section>

      {/* Role Detail Modal */}
      <AnimatePresence>
        {activeJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-[#E5E5E5] w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-10 relative shadow-2xl space-y-6"
            >
              <button
                onClick={() => setActiveJob(null)}
                className="absolute top-6 right-6 p-2 border border-[#E5E5E5] hover:border-[#111111] text-[#111111] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-[#D71920] uppercase">{activeJob.department} • {activeJob.location}</span>
                <h3 className="font-serif text-3xl font-bold text-[#111111]">{activeJob.title}</h3>
                <p className="text-xs text-[#777777] font-mono">{activeJob.type} • Experience Required: {activeJob.experience}</p>
              </div>

              <div className="border-t border-[#E5E5E5] pt-6 space-y-6 text-xs text-[#555555]">
                <p className="leading-relaxed font-light">{activeJob.description}</p>

                <div className="space-y-2">
                  <h4 className="font-mono font-bold text-[#111111] uppercase">KEY RESPONSIBILITIES</h4>
                  <ul className="space-y-1.5 list-disc pl-4 font-light">
                    {activeJob.responsibilities.map((r, idx) => (
                      <li key={idx}>{r}</li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h4 className="font-mono font-bold text-[#111111] uppercase">QUALIFICATIONS & REQUIREMENTS</h4>
                  <ul className="space-y-1.5 list-disc pl-4 font-light">
                    {activeJob.requirements.map((req, idx) => (
                      <li key={idx}>{req}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-[#E5E5E5] flex justify-end gap-4">
                <button
                  onClick={() => setActiveJob(null)}
                  className="px-5 py-3 border border-[#E5E5E5] text-xs font-mono font-bold uppercase"
                >
                  CLOSE
                </button>
                <button
                  onClick={() => {
                    setApplyModalJob(activeJob);
                    setActiveJob(null);
                    setAppliedSubmitted(false);
                  }}
                  className="px-6 py-3 bg-[#D71920] text-white text-xs font-mono font-bold uppercase"
                >
                  APPLY FOR THIS ROLE
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Application Form Modal */}
      <AnimatePresence>
        {applyModalJob && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white border border-[#E5E5E5] w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-10 relative shadow-2xl space-y-6"
            >
              <button
                onClick={() => setApplyModalJob(null)}
                className="absolute top-6 right-6 p-2 border border-[#E5E5E5] hover:border-[#111111] text-[#111111] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className="text-xs font-mono font-bold text-[#D71920] uppercase">JOB APPLICATION</span>
                <h3 className="font-serif text-2xl font-bold text-[#111111]">{applyModalJob.title}</h3>
              </div>

              {appliedSubmitted ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-[#D71920] mx-auto" />
                  <h4 className="font-serif text-2xl font-bold text-[#111111]">Application Received</h4>
                  <p className="text-xs text-[#555555]">
                    Thank you for applying for <strong>{applyModalJob.title}</strong>. Our Bureau HR team will review your submission and contact you if there is a potential match.
                  </p>
                  <button
                    onClick={() => setApplyModalJob(null)}
                    className="px-6 py-3 bg-[#111111] text-white text-xs font-mono font-bold uppercase"
                  >
                    CLOSE WINDOW
                  </button>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-4 border-t border-[#E5E5E5] pt-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase text-[#111111]">FULL NAME *</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Sarah Sterling"
                        value={applicant.name}
                        onChange={(e) => setApplicant({ ...applicant, name: e.target.value })}
                        className="w-full p-3 bg-[#FAFAFA] border border-[#E5E5E5] text-xs outline-none focus:border-[#D71920]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase text-[#111111]">EMAIL ADDRESS *</label>
                      <input
                        type="email"
                        required
                        placeholder="s.sterling@example.com"
                        value={applicant.email}
                        onChange={(e) => setApplicant({ ...applicant, email: e.target.value })}
                        className="w-full p-3 bg-[#FAFAFA] border border-[#E5E5E5] text-xs outline-none focus:border-[#D71920]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase text-[#111111]">PHONE NUMBER *</label>
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 019-2834"
                        value={applicant.phone}
                        onChange={(e) => setApplicant({ ...applicant, phone: e.target.value })}
                        className="w-full p-3 bg-[#FAFAFA] border border-[#E5E5E5] text-xs outline-none focus:border-[#D71920]"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-mono font-bold uppercase text-[#111111]">PORTFOLIO / REEL URL *</label>
                      <input
                        type="url"
                        required
                        placeholder="https://myportfolio.com"
                        value={applicant.portfolioUrl}
                        onChange={(e) => setApplicant({ ...applicant, portfolioUrl: e.target.value })}
                        className="w-full p-3 bg-[#FAFAFA] border border-[#E5E5E5] text-xs outline-none focus:border-[#D71920]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold uppercase text-[#111111]">LINKEDIN PROFILE URL *</label>
                    <input
                      type="url"
                      required
                      placeholder="https://linkedin.com/in/username"
                      value={applicant.linkedinUrl}
                      onChange={(e) => setApplicant({ ...applicant, linkedinUrl: e.target.value })}
                      className="w-full p-3 bg-[#FAFAFA] border border-[#E5E5E5] text-xs outline-none focus:border-[#D71920]"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-mono font-bold uppercase text-[#111111]">COVER LETTER / STATEMENT OF INTENT *</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Explain your relevant editorial or production experience and why you want to join Cornerpoint Media House..."
                      value={applicant.coverLetter}
                      onChange={(e) => setApplicant({ ...applicant, coverLetter: e.target.value })}
                      className="w-full p-3 bg-[#FAFAFA] border border-[#E5E5E5] text-xs outline-none focus:border-[#D71920]"
                    ></textarea>
                  </div>

                  {/* Captcha for application */}
                  <div className="flex items-center gap-3">
                    <div className="text-xs font-mono text-[#777777]">Verification:</div>
                    <div className="text-sm font-semibold">{appCaptchaQuestion}</div>
                    <input value={appCaptchaInput} onChange={(e) => setAppCaptchaInput(e.target.value.replace(/[^0-9]/g, ''))} placeholder="Answer" className="w-20 px-3 py-2 bg-white border border-[#E5E5E5] rounded" />
                    <input type="text" value={appHoneypot} onChange={(e) => setAppHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" style={{position:'absolute',left:'-9999px'}} />
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-8 py-3 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-mono font-bold uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      SUBMIT APPLICATION
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
