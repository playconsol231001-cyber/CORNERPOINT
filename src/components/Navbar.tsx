import React, { useState, useEffect, useRef } from 'react';
import { Menu, X, ArrowRight, Phone, Mail, MapPin, Download, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { PageType } from '../types';

interface NavbarProps {
  onOpenPartnerModal: () => void;
  onNavigateSection: (id: string) => void;
  currentPage: PageType;
  onSelectPage: (page: PageType) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenPartnerModal,
  onNavigateSection,
  currentPage,
  onSelectPage,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const brandRef = useRef<HTMLSpanElement | null>(null);
  const mobileBrandRef = useRef<HTMLSpanElement | null>(null);
  const [brandWidth, setBrandWidth] = useState<number | null>(null);
  const [mobileBrandWidth, setMobileBrandWidth] = useState<number | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  // Measure brand text widths and update divider widths so the red rule matches text
  useEffect(() => {
    const updateWidths = () => {
      if (brandRef.current) setBrandWidth(brandRef.current.offsetWidth);
      if (mobileBrandRef.current) setMobileBrandWidth(mobileBrandRef.current.offsetWidth);
    };

    // measure on mount
    updateWidths();

    // measure on resize
    window.addEventListener('resize', updateWidths);
    return () => window.removeEventListener('resize', updateWidths);
  }, []);

  const navLinks: { label: string; page: PageType; targetId: string }[] = [
    { label: 'HOME', page: 'home', targetId: 'hero' },
    { label: 'ABOUT US', page: 'about', targetId: 'about' },
    { label: 'SERVICES', page: 'services', targetId: 'services' },
    { label: 'MEDIA PARTNERSHIPS', page: 'partnerships', targetId: 'partnerships' },
    { label: 'OUR IMPACT', page: 'impact', targetId: 'impact' },
    { label: 'CONTACT', page: 'contact', targetId: 'contact' },
  ];

  const handleNavClick = (link: { label: string; page: PageType; targetId: string }) => {
    setMobileMenuOpen(false);
    onSelectPage(link.page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 bg-white/95 text-[#111111] backdrop-blur-md border-b border-[#E5E5E5] ${
          isScrolled ? 'py-3.5 shadow-md' : 'py-5 shadow-xs'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 flex items-center justify-between">
          {/* Logo Left */}
          <div
            onClick={() => {
              onSelectPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="cursor-pointer group flex flex-col items-center select-none"
          >
            <span ref={brandRef} className="font-serif text-2xl sm:text-3xl md:text-4xl font-semibold tracking-[0.02em] leading-none text-[#111111] group-hover:text-[#D71920] transition-colors inline-block">
              CORNERPOINT
            </span>
            <div
              className="h-[2px] bg-[#D71920] my-1 transition-colors"
              style={{ width: brandWidth ? `${brandWidth}px` : undefined }}
            />
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.36em] leading-none font-sans font-medium text-[#555555] text-center block">
              MEDIA HOUSE.
            </span>
          </div>

          {/* Navigation Center (Desktop) */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navLinks.map((link) => {
              const isActive =
                (link.label === 'ABOUT US' && currentPage === 'about') ||
                (link.label === 'HOME' && currentPage === 'home' && !isScrolled);

              return (
                <button
                  key={link.label}
                  onClick={() => handleNavClick(link)}
                  className={`text-xs font-semibold tracking-[0.16em] transition-colors duration-200 relative group py-1 cursor-pointer ${
                    isActive ? 'text-[#111111] font-bold' : 'text-[#555555] hover:text-[#D71920]'
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute bottom-0 left-0 h-[2px] bg-[#D71920] transition-all duration-300 ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right CTA + Hamburger */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Partner Button */}
            <button
              onClick={onOpenPartnerModal}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 border border-[#111111] text-xs font-bold tracking-wider uppercase transition-all duration-300 rounded-none group cursor-pointer text-[#111111] bg-transparent hover:bg-[#D71920] hover:text-white hover:border-[#D71920]"
            >
              <span>PARTNER WITH US</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2.5 border border-[#E5E5E5] text-[#111111] hover:border-[#111111] transition-colors cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Mobile / Overlay Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 bg-white/98 backdrop-blur-2xl text-[#111111] flex flex-col justify-between p-5 sm:p-8 lg:p-12 overflow-y-auto"
          >
            {/* Menu Header */}
            <div className="flex items-center justify-between border-b border-[#E5E5E5] pb-6">
              <div
                onClick={() => {
                  setMobileMenuOpen(false);
                  onSelectPage('home');
                }}
                className="flex flex-col items-center select-none cursor-pointer"
              >
                <span ref={mobileBrandRef} className="font-serif text-2xl font-semibold tracking-[0.02em] text-[#111111] leading-none inline-block">
                  CORNERPOINT
                </span>
                <div
                  className="h-[2px] bg-[#D71920] my-1"
                  style={{ width: mobileBrandWidth ? `${mobileBrandWidth}px` : undefined }}
                />
                <span className="text-[10px] uppercase tracking-[0.36em] text-[#555555] leading-none font-sans font-medium">
                  MEDIA HOUSE.
                </span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 border border-[#E5E5E5] hover:border-[#D71920] text-[#111111] hover:text-[#D71920] transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Menu Links */}
            <div className="my-10 grid grid-cols-1 md:grid-cols-2 gap-10">
              <div className="flex flex-col gap-6">
                <span className="text-xs tracking-[0.25em] text-[#D71920] uppercase font-mono">
                  — NAVIGATION
                </span>
                {navLinks.map((link, idx) => (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link)}
                    className="text-left font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#111111] hover:text-[#D71920] transition-colors flex items-center justify-between group"
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-mono text-[#777777] group-hover:text-[#D71920]">
                      0{idx + 1}
                    </span>
                  </button>
                ))}
              </div>

              {/* Menu Info & Contact */}
              <div className="flex flex-col justify-between gap-8 bg-[#FAFAFA] p-6 sm:p-8 border border-[#E5E5E5]">
                <div>
                  <span className="text-xs tracking-[0.2em] text-[#777777] uppercase block mb-3 font-mono">
                    EXECUTIVE MEDIA DESK
                  </span>
                  <p className="text-[#555555] text-sm leading-relaxed mb-6">
                    Delivering high-stakes corporate journalism, C-suite insights, and global summit syndication for industry visionaries.
                  </p>

                  <div className="space-y-3 text-xs text-[#555555]">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-4 h-4 text-[#D71920]" />
                      <span>Florida, USA</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="w-4 h-4 text-[#D71920]" />
                      <span>info@cornerpointmedia.com</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone className="w-4 h-4 text-[#D71920]" />
                      <span>+1 (305) 555-0198</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#E5E5E5] flex flex-col gap-3">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenPartnerModal();
                    }}
                    className="w-full py-3 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-bold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>BECOME A MEDIA PARTNER</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#download-kit"
                    onClick={(e) => {
                      e.preventDefault();
                      alert("Downloading Cornerpoint Media Kit (2026 Edition PDF)...");
                    }}
                    className="w-full py-3 border border-[#111111] hover:border-[#D71920] text-[#111111] hover:text-[#D71920] text-xs font-semibold tracking-widest uppercase transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#555555]" />
                    <span>DOWNLOAD MEDIA KIT (PDF)</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Menu Footer */}
            <div className="border-t border-[#E5E5E5] pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-[#777777] gap-4">
              <p>© 2026 Cornerpoint Media House Inc. All Rights Reserved.</p>
              <div className="flex items-center gap-2 text-[#555555]">
                <ShieldCheck className="w-4 h-4 text-[#D71920]" />
                <span>Verified Corporate Media Syndicate</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

