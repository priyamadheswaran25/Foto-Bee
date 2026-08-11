import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { GalleryLightbox } from './components/GalleryLightbox';
import { EnquiryModal } from './components/EnquiryModal';
import { ShowreelModal } from './components/ShowreelModal';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ApertureShutterPopup } from './components/ApertureShutterPopup';
import { Interactive3DLensFinder } from './components/Interactive3DLensFinder';
import { DarkroomStudioPopup } from './components/DarkroomStudioPopup';
import { ServiceAnimaticModal } from './components/ServiceAnimaticModal';
import { FloatingActionMenu } from './components/FloatingActionMenu';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { PackagesPage } from './pages/PackagesPage';
import { ContactPage } from './pages/ContactPage';

import { PortfolioItem, ServiceItem } from './types';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentRoute, setCurrentRoute] = useState<string>('/');

  // Modal & Popup States
  const [lightboxItems, setLightboxItems] = useState<PortfolioItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [selectedEnquiryService, setSelectedEnquiryService] = useState<string>('');
  const [isShowreelOpen, setIsShowreelOpen] = useState(false);
  const [isEstimatorOpen, setIsEstimatorOpen] = useState(false);
  const [isDarkroomOpen, setIsDarkroomOpen] = useState(false);
  const [animaticService, setAnimaticService] = useState<ServiceItem | null>(null);
  const [shutterKey, setShutterKey] = useState<number | null>(null);

  const triggerShutterEffect = () => {
    setShutterKey(Date.now());
  };

  // Handle URL hash / path parsing
  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      setCurrentRoute(path || '/');
    };

    handlePopState();
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (route: string) => {
    // If route contains hash, scroll
    if (route.includes('#')) {
      const [path, hash] = route.split('#');
      setCurrentRoute(path || '/');
      window.history.pushState({}, '', route);
      setTimeout(() => {
        const el = document.getElementById(hash);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }

    setCurrentRoute(route);
    window.history.pushState({}, '', route);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenEnquiry = (serviceName?: string) => {
    if (serviceName) setSelectedEnquiryService(serviceName);
    setIsEnquiryOpen(true);
  };

  const handleOpenLightbox = (items: PortfolioItem[], index: number) => {
    setLightboxItems(items);
    setLightboxIndex(index);
  };

  // Render Page Content based on currentRoute
  const renderPage = () => {
    if (currentRoute === '/') {
      return (
        <HomePage
          onNavigate={navigateTo}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
          onOpenShowreel={() => setIsShowreelOpen(true)}
          onTriggerShutter={triggerShutterEffect}
          onOpenEstimator={() => setIsEstimatorOpen(true)}
          onOpenDarkroom={() => setIsDarkroomOpen(true)}
          onOpenAnimatic={(srv) => setAnimaticService(srv)}
        />
      );
    }

    if (currentRoute === '/about') {
      return (
        <AboutPage
          onNavigate={navigateTo}
          onOpenEnquiry={() => handleOpenEnquiry()}
        />
      );
    }

    if (currentRoute === '/services') {
      return (
        <ServicesPage
          onNavigate={navigateTo}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenAnimatic={(srv) => setAnimaticService(srv)}
        />
      );
    }

    if (currentRoute.startsWith('/services/')) {
      const slug = currentRoute.replace('/services/', '');
      return (
        <ServiceDetailPage
          slug={slug}
          onNavigate={navigateTo}
          onOpenEnquiry={handleOpenEnquiry}
          onOpenLightbox={handleOpenLightbox}
          onOpenAnimatic={(srv) => setAnimaticService(srv)}
        />
      );
    }

    if (currentRoute === '/portfolio') {
      return (
        <PortfolioPage
          onOpenLightbox={handleOpenLightbox}
          onOpenEnquiry={handleOpenEnquiry}
          onTriggerShutter={triggerShutterEffect}
        />
      );
    }

    if (currentRoute === '/packages') {
      return (
        <PackagesPage
          onOpenEnquiry={handleOpenEnquiry}
        />
      );
    }

    if (currentRoute === '/contact') {
      return <ContactPage />;
    }

    // Default fallback to HomePage
    return (
      <HomePage
        onNavigate={navigateTo}
        onOpenEnquiry={handleOpenEnquiry}
        onOpenLightbox={handleOpenLightbox}
        onOpenShowreel={() => setIsShowreelOpen(true)}
        onTriggerShutter={triggerShutterEffect}
        onOpenEstimator={() => setIsEstimatorOpen(true)}
        onOpenDarkroom={() => setIsDarkroomOpen(true)}
      />
    );
  };

  return (
    <div className="min-h-screen bg-white text-white selection:bg-[#c5a880] selection:text-white font-sans overflow-x-hidden relative">
      {/* Camera Aperture Flash Shutter Transition */}
      <ApertureShutterPopup triggerKey={shutterKey} />

      {/* 1. Initial Loading Preloader */}
      {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}

      {/* 3. Global Navbar */}
      <Navbar
        activeRoute={currentRoute}
        onNavigate={navigateTo}
        onOpenEnquiry={() => handleOpenEnquiry()}
      />

      {/* 4. Main Page Content with Animated Route Transitions */}
      <main className="min-h-[80vh]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentRoute}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 5. Global Footer */}
      <Footer onNavigate={navigateTo} onOpenEnquiry={() => handleOpenEnquiry()} />

      {/* 7. Gallery Lightbox Modal */}
      <GalleryLightbox
        items={lightboxItems}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
        onEnquire={(item) => handleOpenEnquiry(item.title)}
      />

      {/* 8. Booking Enquiry Form Modal */}
      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        defaultService={selectedEnquiryService}
      />

      {/* 9. Cinematic Showreel Modal */}
      <ShowreelModal
        isOpen={isShowreelOpen}
        onClose={() => setIsShowreelOpen(false)}
      />

      {/* 10. 3D Interactive Production Estimator Modal */}
      <Interactive3DLensFinder
        isOpen={isEstimatorOpen}
        onClose={() => setIsEstimatorOpen(false)}
        onBook={(details) => handleOpenEnquiry(details)}
      />

      {/* 11. Darkroom Color LUT Simulator Modal */}
      <DarkroomStudioPopup
        isOpen={isDarkroomOpen}
        onClose={() => setIsDarkroomOpen(false)}
        onSelectLUT={(lut) => handleOpenEnquiry(`Color Tone Preference: ${lut}`)}
      />

      {/* 12. Service Animatic Slideshow Modal */}
      <ServiceAnimaticModal
        service={animaticService}
        isOpen={!!animaticService}
        onClose={() => setAnimaticService(null)}
        onBook={(title) => handleOpenEnquiry(title)}
      />
    </div>
  );
}
