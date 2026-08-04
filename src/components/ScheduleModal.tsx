import React, { useState, useEffect } from 'react';
import { X, Send, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { sendForm } from '../utils/sendForm';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export const ScheduleModal: React.FC<Props> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', email: '', phone: '', datetime: '', category: 'Media Strategy', message: '' });

  const [captchaQ, setCaptchaQ] = useState('');
  const [captchaA, setCaptchaA] = useState<number | null>(null);
  const [captchaInput, setCaptchaInput] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [error, setError] = useState<string | null>(null);

  const firstInputRef = React.useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const a = Math.floor(Math.random() * 30) + 5;
    const b = Math.floor(Math.random() * 20) + 3;
    setCaptchaQ(`${a} + ${b} = ?`);
    setCaptchaA(a + b);
    setCaptchaInput('');
    setHoneypot('');
    setStartTime(Date.now());
    setSubmitted(false);
    setError(null);
    // autofocus first input for accessibility
    requestAnimationFrame(() => firstInputRef.current?.focus());
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (honeypot && honeypot.trim() !== '') return setError('Bot detected');
    if (Date.now() - startTime < 1500) return setError('Please spend a moment on the form');
    if (captchaA === null || parseInt(captchaInput || '0', 10) !== captchaA) return setError('Incorrect verification answer');

    sendForm({ type: 'schedule', ...form })
      .then(() => setSubmitted(true))
      .catch(() => setError('Submission failed — try again later'));
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/50 backdrop-blur-sm">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="w-full max-w-2xl bg-white rounded-2xl border border-[#EAEAEA] shadow-2xl p-6 sm:p-8">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="font-serif text-2xl font-bold">Schedule Strategy Call</h3>
              <div className="text-xs text-[#777777] mt-1">Choose a convenient time and topic. Our strategist will confirm.</div>
            </div>
            <button onClick={onClose} className="p-2 rounded-lg border border-[#EAEAEA] text-[#777777] hover:text-[#111111]"><X /></button>
          </div>

          {submitted ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 mx-auto rounded-full bg-[#D71920]/10 flex items-center justify-center text-[#D71920] mb-4">✓</div>
              <h4 className="font-semibold">Appointment Requested</h4>
              <p className="text-sm text-[#555555] mt-2">Thank you. Our team will email you at {form.email} to confirm the schedule.</p>
              <div className="mt-6">
                <button onClick={onClose} className="px-6 py-3 bg-[#111111] text-white rounded-lg">Close</button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  ref={firstInputRef}
                  required
                  placeholder="Full name"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="p-3 border border-[#D9D9D9] rounded text-[#111111] placeholder-[#777777] bg-white focus:outline-none focus:border-[#D71920]"
                />
                <input
                  placeholder="Company"
                  value={form.company}
                  onChange={(e) => setForm({ ...form, company: e.target.value })}
                  className="p-3 border border-[#D9D9D9] rounded text-[#111111] placeholder-[#777777] bg-white focus:outline-none focus:border-[#D71920]"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  required
                  type="email"
                  placeholder="Corporate email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="p-3 border border-[#D9D9D9] rounded text-[#111111] placeholder-[#777777] bg-white focus:outline-none focus:border-[#D71920]"
                />
                <input
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="p-3 border border-[#D9D9D9] rounded text-[#111111] placeholder-[#777777] bg-white focus:outline-none focus:border-[#D71920]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  placeholder="Preferred date & time (e.g., 2026-08-05 14:00)"
                  value={form.datetime}
                  onChange={(e) => setForm({ ...form, datetime: e.target.value })}
                  className="p-3 border border-[#D9D9D9] rounded text-[#111111] placeholder-[#777777] bg-white focus:outline-none focus:border-[#D71920]"
                />
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="p-3 border border-[#D9D9D9] rounded text-[#111111] bg-white focus:outline-none focus:border-[#D71920]"
                >
                  <option>Media Strategy</option>
                  <option>News Publishing & PR</option>
                  <option>4K Video & Documentary</option>
                  <option>Media Partnership</option>
                  <option>Executive Podcast</option>
                </select>
              </div>

              <textarea
                placeholder="Short note / agenda"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full p-3 border border-[#D9D9D9] rounded text-[#111111] placeholder-[#777777] bg-white focus:outline-none focus:border-[#D71920]"
                rows={3}
              />

              <div className="flex items-center gap-3">
                <HelpCircle className="w-5 h-5 text-[#D71920]" />
                <div className="flex items-center gap-2">
                  <div className="px-3 py-2 bg-[#F8F8F8] rounded text-[#111111] font-semibold">{captchaQ}</div>
                  <input
                    required
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value.replace(/[^0-9]/g, ''))}
                    placeholder="Answer"
                    className="w-20 p-2 border border-[#D9D9D9] rounded text-[#111111] bg-white focus:outline-none focus:border-[#D71920]"
                  />
                </div>
                <input type="text" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" style={{position:'absolute',left:'-9999px'}} />
              </div>

              {error && <div className="text-sm text-[#B81218]">{error}</div>}

              <div className="flex items-center justify-end gap-3">
                <button type="button" onClick={onClose} className="px-4 py-2 border rounded">Cancel</button>
                <button type="submit" className="px-6 py-3 bg-[#D71920] text-white rounded">Request Call</button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
