import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { EditorialShowcase } from './components/EditorialShowcase';
import { GlobalMap } from './components/GlobalMap';
import { PartnershipCTA } from './components/PartnershipCTA';
import { AboutPage } from './components/AboutPage';
import { ServicesPage } from './components/ServicesPage';
import { PartnershipsPage } from './components/PartnershipsPage';
import { ImpactPage } from './components/ImpactPage';
import { ContactPage } from './components/ContactPage';
import { CareersPage } from './components/CareersPage';
import { BlogPage } from './components/BlogPage';
import { CaseStudiesPage } from './components/CaseStudiesPage';
import { InsightsPage } from './components/InsightsPage';
import { FaqPage } from './components/FaqPage';
import { LegalPage } from './components/LegalPage';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { PartnerModal } from './components/PartnerModal';
import { ServiceModal } from './components/ServiceModal';
import { ServiceItem, PageType } from './types';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleNavigateSection = (id: string) => {
    if (currentPage !== 'home') {
      setCurrentPage('home');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else if (id === 'hero') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (id === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  };

  const handleOpenCaseStudy = (title: string) => {
    setCurrentPage('case-studies');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderMainContent = () => {
    switch (currentPage) {
      case 'about':
        return (
          <AboutPage
            onOpenPartnerModal={() => setPartnerModalOpen(true)}
            onNavigateHome={() => {
              setCurrentPage('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      case 'services':
        return (
          <ServicesPage
            onOpenPartnerModal={() => setPartnerModalOpen(true)}
            onSelectServiceDetail={(service) => setSelectedService(service)}
          />
        );
      case 'partnerships':
        return (
          <PartnershipsPage
            onOpenPartnerModal={() => setPartnerModalOpen(true)}
          />
        );
      case 'impact':
        return (
          <ImpactPage
            onOpenPartnerModal={() => setPartnerModalOpen(true)}
            onNavigateContact={() => {
              setCurrentPage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        );
      case 'contact':
        return <ContactPage />;
      case 'careers':
        return <CareersPage />;
      case 'blog':
        return <BlogPage />;
      case 'case-studies':
        return (
          <CaseStudiesPage
            onOpenPartnerModal={() => setPartnerModalOpen(true)}
          />
        );
      case 'insights':
        return <InsightsPage />;
      case 'faq':
        return (
          <FaqPage
            onNavigateContact={() => {
              setCurrentPage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenPartnerModal={() => setPartnerModalOpen(true)}
          />
        );
      case 'legal':
        return <LegalPage />;
      case 'home':
      default:
        return (
          <>
            {/* Fullscreen Hero */}
            <Hero
              onOpenVideoModal={() => setVideoModalOpen(true)}
              onOpenPartnerModal={() => setPartnerModalOpen(true)}
              onExploreWorld={() => {
                setCurrentPage('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Services Section */}
            <Services
              onSelectService={(service) => setSelectedService(service)}
              onViewAllServices={() => {
                setCurrentPage('services');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Editorial Showcase & Case Studies */}
            <EditorialShowcase onSelectCaseStudy={handleOpenCaseStudy} />

            {/* Global Presence Section */}
            <GlobalMap
              onExploreJourney={() => {
                setCurrentPage('contact');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />

            {/* Partnership CTA */}
            <PartnershipCTA
              onOpenPartnerModal={() => setPartnerModalOpen(true)}
            />
          </>
        );
    }
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white text-[#111111] font-sans selection:bg-[#D71920] selection:text-white flex flex-col transition-colors duration-300">
        {/* Transparent / Sticky Header */}
        <Navbar
          currentPage={currentPage}
          onSelectPage={(page) => setCurrentPage(page)}
          onOpenPartnerModal={() => setPartnerModalOpen(true)}
          onNavigateSection={handleNavigateSection}
        />

        {/* Main Content Area */}
        <main className="flex-1">
          {renderMainContent()}
        </main>

        {/* Footer */}
        <Footer
          onNavigateSection={handleNavigateSection}
          onOpenPartnerModal={() => setPartnerModalOpen(true)}
          onSelectPage={(page) => setCurrentPage(page)}
        />

        {/* Interactive Lightbox / Modals */}
        <VideoModal
          isOpen={videoModalOpen}
          onClose={() => setVideoModalOpen(false)}
        />

        <PartnerModal
          isOpen={partnerModalOpen}
          onClose={() => setPartnerModalOpen(false)}
        />

        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onRequestProposal={() => setPartnerModalOpen(true)}
        />
      </div>
    </ThemeProvider>
  );
}
