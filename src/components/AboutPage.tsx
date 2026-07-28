import React from 'react';
import { motion } from 'motion/react';
import {
  Target,
  Eye,
  Gem,
  Calendar,
  Users,
  Globe,
  Tv,
  ArrowRight,
  ChevronRight
} from 'lucide-react';

const heroCameraSkyline = 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?auto=format&fit=crop&w=1600&q=80';
const boardroomOffice = '/src/assets/images/cornerpoint_office_wall_1785234300024.jpg';

interface AboutPageProps {
  onOpenPartnerModal: () => void;
  onNavigateHome: () => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({
  onOpenPartnerModal,
  onNavigateHome,
}) => {
  return (
    <div className="w-full pt-28 sm:pt-36 pb-16 bg-white text-[#111111] transition-colors duration-300">
      
      {/* ================= HERO SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-20 sm:mb-28">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono tracking-widest text-[#777777] uppercase mb-8">
          <button
            onClick={onNavigateHome}
            className="hover:text-[#D71920] transition-colors cursor-pointer"
          >
            HOME
          </button>
          <ChevronRight className="w-3.5 h-3.5 text-[#777777]" />
          <span className="text-[#D71920] font-semibold">ABOUT US</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="w-10 h-1 bg-[#D71920]" />
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08] text-[#111111]">
              About <span className="text-[#D71920]">Us.</span>
            </h1>
            <p className="text-lg sm:text-xl text-[#555555] leading-relaxed max-w-2xl font-sans">
              Cornerpoint Media House Inc. is a Florida-based media company delivering trusted journalism, executive insights, event coverage and strategic storytelling that connect industries and inspire progress.
            </p>
          </motion.div>

          {/* Right Hero Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative overflow-hidden border border-[#E5E5E5] shadow-[0_10px_30px_rgba(0,0,0,0.08)] rounded-2xl group">
              <img
                src={heroCameraSkyline}
                alt="Cornerpoint Media Broadcast Camera"
                referrerPolicy="no-referrer"
                className="w-full h-[320px] sm:h-[420px] object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </section>


      {/* ================= WHO WE ARE SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 mb-24 sm:mb-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Heading & Paragraphs */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#D71920]" />
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
                WHO WE ARE
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#111111]">
              A Media House with a Global Outlook and a Local <span className="text-[#D71920]">Perspective.</span>
            </h2>

            <div className="space-y-4 text-[#555555] leading-relaxed font-sans text-base sm:text-lg">
              <p>
                We are storytellers, analysts, and connectors. We go beyond reporting news — we uncover stories that shape industries, influence decisions, and drive meaningful conversations.
              </p>
              <p>
                From emerging technologies to real estate, from automotive innovation to global events, we deliver content that matters.
              </p>
            </div>
          </motion.div>

          {/* Right Image + Floating Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-2xl overflow-hidden border border-[#E5E5E5] shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
              <img
                src={boardroomOffice}
                alt="Cornerpoint Media Office Headquarters"
                referrerPolicy="no-referrer"
                className="w-full h-[360px] sm:h-[460px] object-cover object-center"
              />

              {/* Overlaid Floating Card */}
              <div className="absolute bottom-6 left-6 right-6 sm:left-10 sm:right-10 bg-white/95 backdrop-blur-md p-6 border border-[#E5E5E5] shadow-2xl rounded-xl">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-red-50 text-[#D71920] rounded-full shrink-0 border border-red-200">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg font-bold text-[#111111] mb-1">
                      Our Reach
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555555] leading-relaxed">
                      With a global editorial network and a presence across key markets, we bring local insights to a global audience.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>


      {/* ================= OUR MISSION, VISION & VALUES ================= */}
      <section className="bg-[#FAFAFA] py-20 sm:py-28 border-y border-[#E5E5E5] transition-colors">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          
          {/* Header */}
          <div className="flex items-center gap-3 mb-12">
            <span className="w-8 h-[2px] bg-[#D71920]" />
            <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
              OUR MISSION, VISION & VALUES
            </span>
          </div>

          {/* 3 Equal Columns */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 divide-y md:divide-y-0 md:divide-x divide-[#E5E5E5]">
            
            {/* Column 1: Our Mission */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="pt-6 md:pt-0 md:px-6 first:px-0 space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#D71920] border border-red-200">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#111111]">
                Our Mission
              </h3>
              <ul className="space-y-2 text-sm sm:text-base text-[#555555] font-sans leading-relaxed">
                <li>To inform with accuracy.</li>
                <li>To connect with purpose.</li>
                <li className="text-[#D71920] font-semibold">To inspire progress.</li>
              </ul>
            </motion.div>

            {/* Column 2: Our Vision */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="pt-8 md:pt-0 md:px-8 space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#D71920] border border-red-200">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#111111]">
                Our Vision
              </h3>
              <p className="text-sm sm:text-base text-[#555555] font-sans leading-relaxed">
                To be the most trusted media house that shapes conversations and drives industries forward.
              </p>
            </motion.div>

            {/* Column 3: Our Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="pt-8 md:pt-0 md:pl-8 space-y-4"
            >
              <div className="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-[#D71920] border border-red-200">
                <Gem className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#111111]">
                Our Values
              </h3>
              <ul className="space-y-2 text-sm sm:text-base text-[#555555] font-sans leading-relaxed">
                <li>Integrity in our reporting.</li>
                <li>Excellence in our work.</li>
                <li>Innovation in our approach.</li>
                <li>Collaboration in our partnerships.</li>
                <li>Responsibility to our audience.</li>
              </ul>
            </motion.div>

          </div>
        </div>
      </section>


      {/* ================= OUR JOURNEY SECTION ================= */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 my-24 sm:my-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Description */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="flex items-center gap-3">
              <span className="w-8 h-[2px] bg-[#D71920]" />
              <span className="text-xs font-mono font-bold tracking-[0.25em] text-[#D71920] uppercase">
                OUR JOURNEY
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#111111]">
              Built on Experience. Driven by <span className="text-[#D71920]">Purpose.</span>
            </h2>

            <p className="text-[#555555] text-base sm:text-lg leading-relaxed font-sans">
              Over the years, we have grown into a multi-platform media organization that partners with brands, businesses, and industry leaders to tell stories that create impact.
            </p>
          </motion.div>

          {/* Right Statistics Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 bg-white border border-[#E5E5E5] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:border-[#D71920] hover:shadow-xl transition-all duration-300 space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-[#D71920]">
                <Calendar className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-serif text-4xl font-bold text-[#111111] block">
                  10+
                </span>
                <span className="text-xs font-mono font-bold text-[#111111] uppercase tracking-wider block">
                  YEARS OF EXPERIENCE
                </span>
              </div>
              <p className="text-xs text-[#555555] leading-relaxed font-sans">
                Delivering impactful stories since our inception.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6 bg-white border border-[#E5E5E5] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:border-[#D71920] hover:shadow-xl transition-all duration-300 space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-[#D71920]">
                <Users className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-serif text-4xl font-bold text-[#111111] block">
                  100+
                </span>
                <span className="text-xs font-mono font-bold text-[#111111] uppercase tracking-wider block">
                  INDUSTRY PARTNERS
                </span>
              </div>
              <p className="text-xs text-[#555555] leading-relaxed font-sans">
                Trusted by leading brands and organizations.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-6 bg-white border border-[#E5E5E5] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:border-[#D71920] hover:shadow-xl transition-all duration-300 space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-[#D71920]">
                <Globe className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-serif text-4xl font-bold text-[#111111] block">
                  Global
                </span>
                <span className="text-xs font-mono font-bold text-[#111111] uppercase tracking-wider block">
                  PRESENCE
                </span>
              </div>
              <p className="text-xs text-[#555555] leading-relaxed font-sans">
                Stories and insights from around the world.
              </p>
            </motion.div>

            {/* Card 4 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="p-6 bg-white border border-[#E5E5E5] rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.08)] hover:border-[#D71920] hover:shadow-xl transition-all duration-300 space-y-4"
            >
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center text-[#D71920]">
                <Tv className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-[#111111] block">
                  Multi-Platform
                </span>
                <span className="text-xs font-mono font-bold text-[#111111] uppercase tracking-wider block">
                  REACH
                </span>
              </div>
              <p className="text-xs text-[#555555] leading-relaxed font-sans">
                Digital, print, video and social — everywhere.
              </p>
            </motion.div>

          </div>

        </div>
      </section>


      {/* ================= CTA BANNER ================= */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="relative bg-[#FAFAFA] text-[#111111] p-8 sm:p-12 lg:p-16 rounded-2xl overflow-hidden border border-[#E5E5E5] shadow-[0_10px_30px_rgba(0,0,0,0.08)]">
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Headline */}
            <div className="lg:col-span-5">
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight text-[#111111]">
                Let's create something the industry will <span className="text-[#D71920]">remember.</span>
              </h2>
            </div>

            {/* Middle Description */}
            <div className="lg:col-span-4">
              <p className="text-[#555555] text-sm sm:text-base leading-relaxed">
                Partner with us to amplify your events, brand and announcements to a global, engaged audience.
              </p>
            </div>

            {/* Right Button */}
            <div className="lg:col-span-3 lg:text-right">
              <button
                onClick={onOpenPartnerModal}
                className="inline-flex items-center gap-3 px-6 py-4 bg-[#D71920] hover:bg-[#B81218] text-white text-xs font-bold tracking-widest uppercase transition-colors shadow-lg cursor-pointer group"
              >
                <span>BECOME A MEDIA PARTNER</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
