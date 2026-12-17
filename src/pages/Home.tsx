import { useState } from 'react';
import SEOHead from '../components/SEOHead';
import AccessibilityToolbar from '../components/AccessibilityToolbar';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import WhyUsSection from '../components/WhyUsSection';
import TestimonialsSection from '../components/TestimonialsSection';
import FaqSection from '../components/FaqSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import NavigationModal from '../components/NavigationModal';
import WhatsAppWidget from '../components/WhatsAppWidget';
import { contactInfo } from '../data/constants';
import { openSmartNavigation } from '../utils/navigation';

export default function Home() {
  const [isA11yOpen, setIsA11yOpen] = useState(false);
  const [showNavigationModal, setShowNavigationModal] = useState(false);

  const handleOpenLocation = () => {
    const isMobile = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent
    );
    const isRealDevice =
      isMobile &&
      !window.location.hostname.includes('localhost') &&
      !window.location.hostname.includes('127.0.0.1');

    if (isRealDevice) {
      openSmartNavigation(contactInfo.address);
    } else {
      setShowNavigationModal(true);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <SEOHead />
      <div className="sticky top-0 z-40">
        <AccessibilityToolbar isOpen={isA11yOpen} />
        <Header
          isA11yOpen={isA11yOpen}
          onToggleA11y={() => setIsA11yOpen((prev) => !prev)}
        />
      </div>

      <main id="main-content" className="flex-1">
        <HeroSection onOpenLocation={handleOpenLocation} />
        <ServicesSection />
        <WhyUsSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection onOpenLocation={handleOpenLocation} />
      </main>

      <Footer />

      <NavigationModal
        isOpen={showNavigationModal}
        onClose={() => setShowNavigationModal(false)}
        address={contactInfo.address}
      />

      <WhatsAppWidget />
    </div>
  );
}
