import React, { useState } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, Sparkles, Building, Mail, Phone, User, HelpCircle } from 'lucide-react';
import { sendForm } from '../utils/sendForm';
import { motion, AnimatePresence } from 'motion/react';

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PartnerModal: React.FC<PartnerModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  // simple captcha + anti-bot
  const [captchaQuestion, setCaptchaQuestion] = useState('');
  const [captchaAnswer, setCaptchaAnswer] = useState<number | null>(null);
  const [captchaInput, setCaptchaInput] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formStart, setFormStart] = useState<number>(Date.now());
  const [formData, setFormData] = useState({
    fullName: '',
    executiveTitle: '',
    company: '',
    email: '',
    phone: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const resetCaptcha = () => {
    const a = Math.floor(Math.random() * 20) + 5;
    const b = Math.floor(Math.random() * 30) + 3;
    setCaptchaQuestion(`${a} + ${b} = ?`);
    setCaptchaAnswer(a + b);
    setCaptchaInput('');
  };

  React.useEffect(() => {
    if (!isOpen) return;

    resetCaptcha();
    setHoneypot('');
    setFormStart(Date.now());
    setError(null);
    setIsSubmitting(false);
    setSubmitted(false);
    setFormData({
      fullName: '',
      executiveTitle: '',
      company: '',
      email: '',
      phone: '',
      message: '',
    });
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!formData.fullName.trim() || !formData.executiveTitle.trim() || !formData.company.trim() || !formData.email.trim() || !formData.phone.trim() || !formData.message.trim()) {
      setError('Please complete all required fields before submitting.');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      setError('Please enter a valid corporate email address.');
      return;
    }

    if (honeypot && honeypot.trim() !== '') {
      setError('Submission blocked: bot detection triggered.');
      return;
    }

    if (Date.now() - formStart < 2500) {
      setError('Please take a moment to complete the form before submitting.');
      return;
    }

    if (!captchaInput.trim()) {
      setError('Please answer the verification question.');
      return;
    }

    if (captchaAnswer === null || parseInt(captchaInput || '0', 10) !== captchaAnswer) {
      setError('Incorrect verification answer. Please try again.');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await sendForm({ type: 'partner', ...formData });
      if (result?.dummy) {
        setSubmitted(true);
      } else {
        setSubmitted(true);
      }
    } catch (err: any) {
      console.error('Partner submit error', err);
      setError(err?.message || 'Submission failed — please try again later.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 lg:p-10 bg-black/50 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-white border border-[#E5E5E5] shadow-2xl rounded-2xl my-auto text-[#111111] overflow-hidden max-h-[90vh] flex flex-col transition-colors duration-300"
        >
          {/* Modal Header */}
          <div className="flex items-center justify-between p-4 sm:p-6 lg:p-8 border-b border-[#E5E5E5] bg-[#FAFAFA] shrink-0">
            <div className="flex items-center gap-3">
              <span className="p-2 sm:p-2.5 bg-[#D71920] text-white rounded-lg">
                <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
              </span>
              <div>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#111111]">
                  Media Partnership Inquiry
                </h3>
                <span className="text-[9px] sm:text-[10px] font-mono text-[#777777] uppercase tracking-widest block">
                  CORNERPOINT CORPORATE SYNDICATE DESK
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 sm:p-2.5 text-[#555555] hover:text-[#111111] hover:bg-[#E5E5E5] transition-colors border border-[#E5E5E5] rounded-lg cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Form Content */}
          <div className="p-5 sm:p-8 overflow-y-auto">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="py-12 text-center space-y-6"
              >
                <div className="w-16 h-16 rounded-full bg-[#D71920]/10 border border-[#D71920] text-[#D71920] flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(215,25,32,0.2)]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>

                <div className="space-y-2">
                  <h4 className="font-serif text-3xl font-bold text-[#111111]">
                    Proposal Request Received
                  </h4>
                  <p className="text-[#555555] text-sm max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-[#111111] font-semibold">{formData.fullName || 'Executive'}</span>. Our C-Suite Partnership Desk will review your brief for <span className="text-[#D71920] font-semibold">{formData.company || 'your organization'}</span> and deliver an editorial deck within 24 business hours.
                  </p>
                </div>

                <div className="p-4 bg-[#FAFAFA] border border-[#E5E5E5] max-w-sm mx-auto text-left font-mono text-xs space-y-1.5 rounded-xl">
                  <div className="flex justify-between text-[#777777]">
                    <span>TRACKING ID:</span>
                    <span className="text-[#111111] font-bold">CPT-2026-9482</span>
                  </div>
                  <div className="flex justify-between text-[#777777]">
                    <span>ASSIGNED BUREAU:</span>
                    <span className="text-[#111111]">New York HQ Desk</span>
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="px-8 py-3.5 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-bold tracking-widest uppercase transition-colors cursor-pointer"
                >
                  RETURN TO WEBSITE
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Full Name */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#111111] font-semibold flex items-center gap-2">
                      <User className="w-3.5 h-3.5 text-[#D71920]" />
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Victoria Sterling"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#D71920] px-4 py-3 text-xs text-[#111111] placeholder-[#777777] focus:outline-none transition-colors rounded-lg"
                    />
                  </div>

                  {/* Executive Title */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#111111] font-semibold flex items-center gap-2">
                      Executive Title *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Chief Marketing Officer / VP Media"
                      value={formData.executiveTitle}
                      onChange={(e) => setFormData({ ...formData, executiveTitle: e.target.value })}
                      className="w-full bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#D71920] px-4 py-3 text-xs text-[#111111] placeholder-[#777777] focus:outline-none transition-colors rounded-lg"
                    />
                  </div>

                  {/* Organization */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#111111] font-semibold flex items-center gap-2">
                      <Building className="w-3.5 h-3.5 text-[#D71920]" />
                      Organization / Brand *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Apex Global Energy"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      className="w-full bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#D71920] px-4 py-3 text-xs text-[#111111] placeholder-[#777777] focus:outline-none transition-colors rounded-lg"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#111111] font-semibold flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-[#D71920]" />
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="v.sterling@apexenergy.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#D71920] px-4 py-3 text-xs text-[#111111] placeholder-[#777777] focus:outline-none transition-colors rounded-lg"
                    />
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#111111] font-semibold flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-[#D71920]" />
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +1 (305) 555-0198"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#D71920] px-4 py-3 text-xs text-[#111111] placeholder-[#777777] focus:outline-none transition-colors rounded-lg"
                    />
                  </div>
                </div>


                {/* Brief Message */}
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#111111] font-semibold">
                    Note / Brief Overview *
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe your upcoming event date, campaign goals, or key announcements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#D71920] px-4 py-3 text-xs text-[#111111] placeholder-[#777777] focus:outline-none transition-colors rounded-lg"
                  />
                </div>

                {/* Captcha */}
                <div className="flex flex-col gap-3 bg-[#FAFAFA] border border-[#E5E5E5] rounded-xl p-4">
                  <div className="flex items-center gap-3 text-sm font-semibold text-[#111111]">
                    <HelpCircle className="w-4 h-4 text-[#D71920]" />
                    <span>Human verification</span>
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <div className="text-sm font-semibold text-[#111111] bg-white border border-[#E5E5E5] rounded-md px-3 py-2">
                      {captchaQuestion}
                    </div>
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      value={captchaInput}
                      onChange={(e) => setCaptchaInput(e.target.value.replace(/[^0-9]/g, ''))}
                      placeholder="Answer"
                      className="w-24 px-3 py-2 bg-white border border-[#E5E5E5] focus:border-[#D71920] rounded-md text-sm text-[#111111] outline-none transition-colors"
                    />
                    <button
                      type="button"
                      onClick={resetCaptcha}
                      className="text-sm text-[#777777] hover:text-[#111111] px-2 py-1"
                    >
                      ↻ Refresh
                    </button>
                  </div>
                  <input
                    type="text"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    style={{ position: 'absolute', left: '-9999px', top: 'auto', width: '1px', height: '1px', overflow: 'hidden' }}
                  />
                </div>

                {error && (
                  <div className="text-sm text-[#B81218] font-semibold">{error}</div>
                )}

                {/* Footer Submit */}
                <div className="pt-4 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-[#555555] text-[11px]">
                    <ShieldCheck className="w-4 h-4 text-[#D71920]" />
                    <span>NDAs & Executive Privacy Strictly Enforced</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full sm:w-auto px-8 py-4 bg-[#D71920] hover:bg-[#B81218] disabled:bg-[#E5E5E5] disabled:text-[#999999] text-white text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer rounded-lg"
                  >
                    <span>{isSubmitting ? 'SUBMITTING...' : 'SUBMIT MEDIA BRIEF'}</span>
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
