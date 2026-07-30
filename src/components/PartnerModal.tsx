import React, { useState } from 'react';
import { X, Send, CheckCircle2, ShieldCheck, Sparkles, Building, Mail, Phone, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PartnerModal: React.FC<PartnerModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    executiveTitle: '',
    company: '',
    email: '',
    phone: '',
    partnershipType: 'Event Coverage & Broadcast',
    budgetTier: '$50,000 - $100,000',
    message: '',
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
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
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Partnership Type */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#111111] font-semibold">
                      Partnership Scope *
                    </label>
                    <select
                      value={formData.partnershipType}
                      onChange={(e) => setFormData({ ...formData, partnershipType: e.target.value })}
                      className="w-full bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#D71920] px-4 py-3 text-xs text-[#111111] focus:outline-none transition-colors rounded-lg"
                    >
                      <option value="Event Coverage & Broadcast" className="bg-white text-[#111111]">Event Coverage & Broadcast</option>
                      <option value="Executive C-Suite Interview" className="bg-white text-[#111111]">Executive C-Suite Interview</option>
                      <option value="Digital Magazine Feature" className="bg-white text-[#111111]">Digital Magazine Feature</option>
                      <option value="Press Wire & Tier-1 Placement" className="bg-white text-[#111111]">Press Wire & Tier-1 Placement</option>
                      <option value="Multi-Year Media Alliance" className="bg-white text-[#111111]">Multi-Year Media Alliance</option>
                    </select>
                  </div>

                  {/* Budget Tier */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono uppercase tracking-wider text-[#111111] font-semibold">
                      Projected Campaign Budget
                    </label>
                    <select
                      value={formData.budgetTier}
                      onChange={(e) => setFormData({ ...formData, budgetTier: e.target.value })}
                      className="w-full bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#D71920] px-4 py-3 text-xs text-[#111111] focus:outline-none transition-colors rounded-lg"
                    >
                      <option value="$25,000 - $50,000" className="bg-white text-[#111111]">$25,000 - $50,000</option>
                      <option value="$50,000 - $100,000" className="bg-white text-[#111111]">$50,000 - $100,000</option>
                      <option value="$100,000 - $250,000" className="bg-white text-[#111111]">$100,000 - $250,000</option>
                      <option value="$250,000+" className="bg-white text-[#111111]">$250,000+ Enterprise Tier</option>
                    </select>
                  </div>
                </div>

                {/* Brief Message */}
                <div className="space-y-2">
                  <label className="text-xs font-mono uppercase tracking-wider text-[#111111] font-semibold">
                    Project Brief & Key Deliverables
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Describe your upcoming event date, campaign goals, or key announcements..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-[#FAFAFA] border border-[#E5E5E5] focus:border-[#D71920] px-4 py-3 text-xs text-[#111111] placeholder-[#777777] focus:outline-none transition-colors rounded-lg"
                  />
                </div>

                {/* Footer Submit */}
                <div className="pt-4 border-t border-[#E5E5E5] flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-[#555555] text-[11px]">
                    <ShieldCheck className="w-4 h-4 text-[#D71920]" />
                    <span>NDAs & Executive Privacy Strictly Enforced</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-8 py-4 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer rounded-lg"
                  >
                    <span>SUBMIT MEDIA BRIEF</span>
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
