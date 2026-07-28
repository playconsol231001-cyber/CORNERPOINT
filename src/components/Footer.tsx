import React from 'react';
import { MapPin, Mail, Phone, Linkedin, Twitter, Youtube, Instagram, ArrowUpRight } from 'lucide-react';
import { PageType } from '../types';

interface FooterProps {
  onNavigateSection: (id: string) => void;
  onOpenPartnerModal: () => void;
  onSelectPage?: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigateSection, onOpenPartnerModal, onSelectPage }) => {
  const companyLinks: { label: string; page: PageType }[] = [
    { label: 'About Us', page: 'about' },
    { label: 'Our Mission', page: 'about' },
    { label: 'Our Impact', page: 'impact' },
    { label: 'Careers', page: 'careers' },
    { label: 'Contact Us', page: 'contact' },
  ];

  const serviceLinks: { label: string; page: PageType }[] = [
    { label: 'News Publishing', page: 'services' },
    { label: 'Digital Magazines', page: 'services' },
    { label: 'Event Coverage', page: 'services' },
    { label: 'Executive Interviews', page: 'services' },
    { label: 'Multimedia Production', page: 'services' },
    { label: 'Press & Announcements', page: 'blog' },
    { label: 'Media Partnerships', page: 'partnerships' },
  ];

  const partnerLinks = [
    { label: 'Partner With Us', action: 'modal' },
    { label: 'Media Kit', action: 'mediakit' },
    { label: 'Advertising Opportunities', page: 'partnerships' as PageType },
  ];

  const resourceLinks: { label: string; page: PageType }[] = [
    { label: 'Insights & Whitepapers', page: 'insights' },
    { label: 'Case Studies', page: 'case-studies' },
    { label: 'Press Room & Blog', page: 'blog' },
    { label: 'FAQ Hub', page: 'faq' },
  ];

  const legalLinks: { label: string; page: PageType }[] = [
    { label: 'Privacy Policy', page: 'legal' },
    { label: 'Terms of Use', page: 'legal' },
    { label: 'Cookie Policy', page: 'legal' },
    { label: 'Disclaimer', page: 'legal' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="bg-[#FAFAFA] text-[#555555] text-xs pt-20 pb-12 border-t border-[#E5E5E5] transition-colors duration-300">
      <div className="max-w-[90rem] mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Top Footer Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-[#E5E5E5]">
          
          {/* Col 1: Brand Info & Socials (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <div onClick={scrollToTop} className="cursor-pointer flex flex-col items-start group inline-block select-none">
              <span className="font-serif text-2xl font-bold tracking-[0.02em] text-[#111111] leading-none group-hover:text-[#D71920] transition-colors">
                CORNERPOINT
              </span>
              <div className="w-full h-[2px] bg-[#D71920] my-1"></div>
              <span className="text-[9px] uppercase tracking-[0.28em] text-[#777777] leading-none font-sans font-medium">
                MEDIA HOUSE.
              </span>
            </div>

            <p className="text-[#555555] font-light leading-relaxed pr-4 text-[12px]">
              A Florida-based media company delivering trusted journalism, executive insights, event coverage and strategic storytelling that connect industries worldwide.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#linkedin"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-none border border-[#E5E5E5] hover:border-[#D71920] bg-white hover:bg-[#D71920] text-[#111111] hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#twitter"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-none border border-[#E5E5E5] hover:border-[#D71920] bg-white hover:bg-[#D71920] text-[#111111] hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs"
                aria-label="X / Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="#youtube"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-none border border-[#E5E5E5] hover:border-[#D71920] bg-white hover:bg-[#D71920] text-[#111111] hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                className="w-9 h-9 rounded-none border border-[#E5E5E5] hover:border-[#D71920] bg-white hover:bg-[#D71920] text-[#111111] hover:text-white flex items-center justify-center transition-all duration-300 shadow-xs"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: COMPANY (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#111111] font-mono">
              COMPANY
            </h4>
            <ul className="space-y-2.5">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => {
                      if (onSelectPage) {
                        onSelectPage(item.page);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="hover:text-[#D71920] transition-colors cursor-pointer text-[12px] text-[#555555]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: SERVICES (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#111111] font-mono">
              SERVICES
            </h4>
            <ul className="space-y-2.5">
              {serviceLinks.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => {
                      if (onSelectPage) {
                        onSelectPage(item.page);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="hover:text-[#D71920] transition-colors cursor-pointer text-[12px] text-[#555555]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: MEDIA PARTNERSHIPS & RESOURCES (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#111111] font-mono">
                MEDIA PARTNERSHIPS
              </h4>
              <ul className="space-y-2.5">
                {partnerLinks.map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => {
                        if (item.action === 'modal') {
                          onOpenPartnerModal();
                        } else if (item.action === 'mediakit') {
                          alert('Cornerpoint Media Kit (2026 Edition) Download Initiated.');
                        } else if (item.page && onSelectPage) {
                          onSelectPage(item.page);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                      className="hover:text-[#D71920] transition-colors cursor-pointer text-[12px] text-[#555555]"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4 pt-2">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#111111] font-mono">
                RESOURCES
              </h4>
              <ul className="space-y-2.5">
                {resourceLinks.map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => {
                        if (onSelectPage) {
                          onSelectPage(item.page);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                      className="hover:text-[#D71920] transition-colors cursor-pointer text-[12px] text-[#555555]"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Col 5: LEGAL & CONTACT (3 cols) */}
          <div className="lg:col-span-3 space-y-6">
            <div className="space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#111111] font-mono">
                LEGAL
              </h4>
              <ul className="grid grid-cols-2 gap-2">
                {legalLinks.map((item) => (
                  <li key={item.label}>
                    <button
                      onClick={() => {
                        if (onSelectPage) {
                          onSelectPage(item.page);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }
                      }}
                      className="hover:text-[#D71920] transition-colors cursor-pointer text-[12px] text-[#555555]"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Contact Details Block */}
            <div className="pt-4 border-t border-[#E5E5E5] space-y-3 text-[12px]">
              <div className="flex items-center gap-3 text-[#555555]">
                <MapPin className="w-4 h-4 text-[#D71920] shrink-0" />
                <span>Florida, USA</span>
              </div>
              <div className="flex items-center gap-3 text-[#555555]">
                <Mail className="w-4 h-4 text-[#D71920] shrink-0" />
                <a href="mailto:info@cornerpointmedia.com" className="hover:text-[#D71920] transition-colors">
                  info@cornerpointmedia.com
                </a>
              </div>
              <div className="flex items-center gap-3 text-[#555555]">
                <Phone className="w-4 h-4 text-[#D71920] shrink-0" />
                <span>+1 (305) 555-0198</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#777777] font-mono">
          <p>© 2026 Cornerpoint Media House Inc. All Rights Reserved.</p>
          
          <div className="flex items-center gap-6">
            <button
              onClick={scrollToTop}
              className="hover:text-[#D71920] transition-colors flex items-center gap-1.5 uppercase cursor-pointer"
            >
              <span>BACK TO TOP</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
            <span>Made in USA 🇺🇸</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
