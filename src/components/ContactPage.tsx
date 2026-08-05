import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  Building2,
  Users,
  CheckCircle2,
  ChevronDown,
  Globe2,
  MessageSquare,
  HelpCircle
} from 'lucide-react';
import { EXPANDED_FAQS } from '../data/expandedContent';
import { sendForm } from '../utils/sendForm';

const defaultFormData = {
  name: '',
  title: '',
  company: '',
  email: '',
  phone: '',
  country: 'United States',
  industry: 'Financial Services & PE',
  requestedService: '',
  message: ''
};

const createInitialFormData = (requestedService?: string) => ({
  ...defaultFormData,
  requestedService: requestedService || ''
});

interface ContactPageProps {
  requestedService?: string;
}

export const ContactPage: React.FC<ContactPageProps> = ({ requestedService }) => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState<string | null>(null);
  const [selectedBureau, setSelectedBureau] = useState('Florida HQ');
  const [openFaqId, setOpenFaqId] = useState<string | null>(null);

  // CAPTCHA and anti-bot state
  const [captchaQuestion, setCaptchaQuestion] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState<number | null>(null);
  const [captchaInput, setCaptchaInput] = useState('');
  const [captchaError, setCaptchaError] = useState<string | null>(null);
  const [formStartTime, setFormStartTime] = useState<number>(Date.now());
  const [honeypot, setHoneypot] = useState('');

  const [formData, setFormData] = useState(createInitialFormData(requestedService));

  const generalFaqs = EXPANDED_FAQS.filter((f) => f.category === 'General' || f.category === 'Compliance').slice(0, 5);

  const bureaus = [
    { city: 'Florida HQ', address: '100 Brickell Bay Drive, Suite 2400, Miami, FL 33131, USA', phone: '+1 (305) 555-0198', email: 'miami@cornerpointmedia.com', hours: 'Mon - Fri: 8:00 AM - 6:00 PM EST' },
    { city: 'New York Bureau', address: '745 Fifth Avenue, 18th Floor, New York, NY 10151, USA', phone: '+1 (212) 555-0142', email: 'ny@cornerpointmedia.com', hours: 'Mon - Fri: 8:00 AM - 6:00 PM EST' },
    { city: 'London Desk', address: '125 Old Broad Street, City of London, EC2N 1AR, UK', phone: '+44 20 7946 0912', email: 'london@cornerpointmedia.com', hours: 'Mon - Fri: 8:00 AM - 5:30 PM GMT' },
    { city: 'Singapore Desk', address: '10 Collyer Quay, Ocean Financial Centre, Singapore 049315', phone: '+65 6789 0123', email: 'singapore@cornerpointmedia.com', hours: 'Mon - Fri: 9:00 AM - 6:00 PM SGT' }
  ];

  const activeBureau = bureaus.find((b) => b.city === selectedBureau) || bureaus[0];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCaptchaError(null);
    setSubmissionMessage(null);

    const validationErrors: string[] = [];

    if (!formData.name.trim()) validationErrors.push('Full Name is required.');
    if (!formData.title.trim()) validationErrors.push('Executive Title is required.');
    if (!formData.company.trim()) validationErrors.push('Organization / Brand is required.');
    if (!formData.email.trim()) validationErrors.push('Corporate Email is required.');
    if (!formData.phone.trim()) validationErrors.push('Phone Number is required.');
    if (!formData.message.trim()) validationErrors.push('Please provide a brief overview.');
    if (!captchaInput.trim()) validationErrors.push('Please answer the verification question.');

    if (validationErrors.length > 0) {
      setCaptchaError(validationErrors.join(' '));
      return;
    }

    if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
      setCaptchaError('Please enter a valid corporate email address.');
      return;
    }

    if (honeypot && honeypot.trim() !== '') {
      setCaptchaError('Submission blocked due to failed verification.');
      return;
    }

    const elapsed = Date.now() - formStartTime;
    if (elapsed < 2500) {
      setCaptchaError('Please take a moment to review your message before submitting.');
      return;
    }

    if (captchaAnswer === null || parseInt(captchaInput || '0', 10) !== captchaAnswer) {
      setCaptchaError('Incorrect verification answer. Please try again.');
      return;
    }

    try {
      await sendForm({ type: 'media-partnership', ...formData });
      setFormSubmitted(true);
      setSubmissionMessage('Your media partnership brief has been received. A member of our corporate syndicate desk will respond within 24 hours.');
    } catch (err: any) {
      setCaptchaError(err?.message || 'Submission failed — please try again later.');
    }
  };

  // Generate a simple math captcha (two numbers addition)
  const generateCaptcha = () => {
    const a = Math.floor(Math.random() * 40) + 10; // 10-49
    const b = Math.floor(Math.random() * 40) + 5; // 5-44
    setCaptchaQuestion(`${a} + ${b} = ?`);
    setCaptchaAnswer(a + b);
    setCaptchaInput('');
    setCaptchaError(null);
    setFormStartTime(Date.now());
  };

  React.useEffect(() => {
    generateCaptcha();
  }, []);

  return (
    <div className="bg-white text-[#111111] pt-28 pb-20">
      {/* Hero Section */}
      <section className="relative bg-[#FAFAFA] border-b border-[#E5E5E5] py-20 px-6 sm:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 border border-[#E5E5E5] bg-white text-[11px] font-mono font-bold tracking-[0.2em] uppercase text-[#D71920]">
            <Mail className="w-3.5 h-3.5" />
            <span>EXECUTIVE DISPATCH & CONTACT</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.08] max-w-4xl">
            Connect With Our Global Editorial & <span className="text-[#D71920] italic font-serif font-bold">Media Strategy Desks.</span>
          </h1>

          <p className="text-[#555555] text-base sm:text-lg max-w-3xl font-light leading-relaxed">
            Whether you are issuing a wire announcement, scheduling a 4K broadcast interview, or exploring an annual media partnership, our team responds to all formal business inquiries within 24 hours.
          </p>
        </div>
      </section>

      {/* Bureau Location Selector & Contact Grid */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 xl:grid-cols-[360px_1fr] gap-8">
          <aside className="rounded-[2rem] border border-[#EAEAEA] bg-[#FAFAFA] p-8 shadow-sm flex flex-col justify-between">
            <div className="space-y-6">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-[0.3em] text-[#D71920]">
                  Corporate Headquarters
                </span>
                <h2 className="mt-4 font-serif text-3xl font-bold text-[#111111] leading-tight">
                  Executive Media Intake
                </h2>
                <p className="mt-4 text-sm text-[#555555] leading-relaxed">
                  Submit your formal media partnership inquiry through our syndicate desk. All requests are managed with NDA-level confidentiality and executive privacy protocols.
                </p>
              </div>

              <div className="space-y-3 text-sm text-[#111111]">
                <div className="font-semibold">7901 4th St N</div>
                <div>STE 300</div>
                <div>St. Petersburg, FL, 33702, USA</div>
              </div>

              <div className="space-y-4 text-sm text-[#555555]">
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-[#D71920] mt-1" />
                  <div>
                    <div className="font-semibold text-[#111111]">Executive Intake</div>
                    <div>info@cornerpointmedia.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#D71920] mt-1" />
                  <div>
                    <div className="font-semibold text-[#111111]">Hours</div>
                    <div>Mon - Fri: 8:00 AM - 6:00 PM EST</div>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <div className="bg-white border border-[#EAEAEA] p-8 sm:p-10 lg:p-12 rounded-xl shadow-lg">
            {formSubmitted ? (
              <div className="text-center py-16 space-y-6">
                <div className="w-16 h-16 bg-[#D71920] text-white flex items-center justify-center rounded-full mx-auto shadow-md">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-3xl font-bold text-[#111111]">
                  Inquiry Dispatched Successfully
                </h3>
                <p className="text-[#555555] text-sm max-w-md mx-auto leading-relaxed">
                  Thank you, <strong>{formData.name}</strong>. Your message has been routed to our senior media desk. A strategist will contact you at <strong>{formData.email}</strong> within 24 hours.
                </p>
                <button
                  onClick={() => {
                    setFormSubmitted(false);
                    setFormData(defaultFormData);
                    setCaptchaInput('');
                    setCaptchaError(null);
                    setSubmissionMessage(null);
                    generateCaptcha();
                  }}
                  className="px-6 py-3 bg-[#111111] hover:bg-[#D71920] text-white text-xs font-mono font-bold tracking-widest uppercase transition-colors cursor-pointer"
                >
                  SUBMIT ANOTHER INQUIRY
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="border-b border-[#E5E5E5] pb-4">
                  {/* <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
                    FORMAL BUSINESS INQUIRY
                  </span> */}
                  <h3 className="font-serif text-2xl font-bold text-[#111111] mt-1">
                    FORMAL BUSINESS INQUIRY
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-mono font-bold uppercase text-[#111111]">
                      FULL NAME *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Marcus Vance"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#E5E5E5] focus:border-[#D71920] outline-none text-xs text-[#111111] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-mono font-bold uppercase text-[#111111]">
                      EXECUTIVE TITLE *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chief Communications Officer"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#E5E5E5] focus:border-[#D71920] outline-none text-xs text-[#111111] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-mono font-bold uppercase text-[#111111]">
                      COMPANY / ORGANIZATION *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Fortress Capital"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#E5E5E5] focus:border-[#D71920] outline-none text-xs text-[#111111] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-mono font-bold uppercase text-[#111111]">
                      CORPORATE EMAIL *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="m.vance@fortresscapital.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#E5E5E5] focus:border-[#D71920] outline-none text-xs text-[#111111] transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[11px] font-mono font-bold uppercase text-[#111111]">
                      PHONE NUMBER *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+1 (305) 555-0198"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#E5E5E5] focus:border-[#D71920] outline-none text-xs text-[#111111] transition-colors"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-[11px] font-mono font-bold uppercase text-[#111111]">
                      COUNTRY *
                    </label>
                    <select
                      value={formData.country}
                      onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                      className="w-full px-4 py-3 bg-white border border-[#E5E5E5] focus:border-[#D71920] outline-none text-xs text-[#111111] transition-colors"
                    >
                      <option>United States</option>
                      <option>United Kingdom</option>
                      <option>Switzerland</option>
                      <option>Singapore</option>
                      <option>United Arab Emirates</option>
                      <option>Germany</option>
                      <option>Canada</option>
                      <option>Other / International</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[11px] font-mono font-bold uppercase text-[#111111]">
                    INDUSTRY SECTOR *
                  </label>
                  <select
                    value={formData.industry}
                    onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-[#E5E5E5] focus:border-[#D71920] outline-none text-xs text-[#111111] transition-colors"
                  >
                    <option>Financial Services & PE</option>
                    <option>Aerospace & Defense</option>
                    <option>Energy & Infrastructure</option>
                    <option>Healthcare & Life Sciences</option>
                    <option>Enterprise Tech & Cyber</option>
                    <option>Logistics & Shipping</option>
                    <option>Commercial Real Estate</option>
                    <option>Other / International</option>
                  </select>
                </div>

                {/* Project Type & Budget removed per user request */}

                {formData.requestedService ? (
                  <div className="space-y-2">
                    <label className="text-[11px] font-mono font-bold uppercase text-[#111111]">
                      Requested Service
                    </label>
                    <input
                      type="text"
                      value={formData.requestedService}
                      onChange={(e) => setFormData({ ...formData, requestedService: e.target.value })}
                      className="w-full px-4 py-3 bg-[#F8F8F8] border border-[#E5E5E5] text-xs text-[#111111] outline-none transition-colors rounded-md"
                      readOnly
                    />
                  </div>
                ) : null}

                <div className="space-y-2">
                  <label className="text-[11px] font-mono font-bold uppercase text-[#111111]">
                    Note *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Briefly outline your communication goals, target audience, and preferred release timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 bg-white border border-[#E5E5E5] focus:border-[#D71920] outline-none text-xs text-[#111111] transition-colors"
                  ></textarea>
                </div>

                <div className="flex flex-col gap-4 pt-2">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div className="w-full lg:w-auto">
                      {/* Honeypot field - hidden from users, traps bots */}
                      <input
                        type="text"
                        value={honeypot}
                        onChange={(e) => setHoneypot(e.target.value)}
                        tabIndex={-1}
                        autoComplete="off"
                        aria-hidden="true"
                        style={{ position: 'absolute', left: '-9999px', top: 'auto', width: '1px', height: '1px', overflow: 'hidden' }}
                      />

                      <div className="flex items-center gap-4 bg-white border border-[#E5E5E5] rounded-xl p-4 shadow-sm">
                        <HelpCircle className="w-5 h-5 text-[#D71920] flex-shrink-0" />
                        <div className="flex-1">
                          <div className="text-[11px] font-mono font-bold uppercase tracking-[0.2em] text-[#111111]">
                            Verification
                          </div>
                          <div className="mt-2 flex flex-wrap items-center gap-3">
                            <div className="text-sm font-semibold text-[#111111] bg-[#F8F8F8] px-3 py-2 rounded-md">
                              {captchaQuestion}
                            </div>
                            <input
                              type="text"
                              required
                              aria-label="Captcha answer"
                              value={captchaInput}
                              onChange={(e) => setCaptchaInput(e.target.value.replace(/[^0-9]/g, ''))}
                              placeholder="Answer"
                              className="w-24 px-3 py-2 bg-white border border-[#E5E5E5] focus:border-[#D71920] outline-none text-sm text-[#111111] transition-colors rounded-md"
                            />
                            <button
                              type="button"
                              onClick={generateCaptcha}
                              aria-label="Regenerate verification question"
                              className="text-sm text-[#777777] hover:text-[#111111] px-2 py-1"
                            >
                              ↻
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="inline-flex items-center justify-center px-6 py-3 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-mono font-bold tracking-[0.2em] uppercase transition-colors gap-2 shadow-md"
                    >
                      <span>SUBMIT MEDIA BRIEF</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>

                  {(captchaError || submissionMessage) && (
                    <div className={`rounded-xl px-4 py-3 text-sm ${captchaError ? 'bg-[#FDE8E8] text-[#B81218] border border-[#F5C2C2]' : 'bg-[#E8F9EF] text-[#0F5132] border border-[#B7E4C7]'}`}>
                      {captchaError || submissionMessage}
                    </div>
                  )}
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* General FAQs */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 py-12 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
            COMMON INQUIRIES
          </span>
          <h2 className="font-serif text-3xl font-normal text-[#111111]">
            Contact & Response FAQs
          </h2>
        </div>

        <div className="space-y-3">
          {generalFaqs.map((faq) => (
            <div key={faq.id} className="border border-[#E5E5E5] bg-white">
              <button
                onClick={() => setOpenFaqId(openFaqId === faq.id ? null : faq.id)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif font-bold text-base text-[#111111] hover:text-[#D71920] transition-colors cursor-pointer"
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-4 h-4 shrink-0 transition-transform ${openFaqId === faq.id ? 'rotate-180 text-[#D71920]' : 'text-[#777777]'}`} />
              </button>
              {openFaqId === faq.id && (
                <div className="px-5 pb-5 text-xs text-[#555555] leading-relaxed font-light border-t border-[#E5E5E5] pt-3">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
