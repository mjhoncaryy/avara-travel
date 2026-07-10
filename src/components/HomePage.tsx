"use client";

import { useCallback, useRef, useState } from "react";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { IntroSection } from "@/components/sections/IntroSection";
import { DestinationsSection } from "@/components/sections/DestinationsSection";
import { ExperiencesSection } from "@/components/sections/ExperiencesSection";
import { PackagesSection } from "@/components/sections/PackagesSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { WhyChooseSection } from "@/components/sections/WhyChooseSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { AuthModal, type AuthMode } from "@/components/ui/AuthModal";
import { PackageModal } from "@/components/ui/PackageModal";
import { Toast } from "@/components/ui/Toast";
import type { TravelPackage } from "@/data/packages";

const PREVIEW_TOAST = "Frontend preview only. Authentication is not connected.";

export function HomePage() {
  const [authMode, setAuthMode] = useState<AuthMode | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    setToast(message);
    timeoutRef.current = setTimeout(() => setToast(null), 3600);
  }, []);

  const handleAuthSubmit = () => {
    setAuthMode(null);
    showToast(PREVIEW_TOAST);
  };

  const handlePackageReserve = () => {
    setSelectedPackage(null);
    showToast("Reservation preview only. No booking request was sent.");
  };

  return (
    <SmoothScrollProvider>
      <Navbar onAuth={setAuthMode} />
      <main>
        <HeroSection />
        <IntroSection />
        <DestinationsSection />
        <ExperiencesSection />
        <PackagesSection onSelect={setSelectedPackage} />
        <GallerySection />
        <WhyChooseSection />
        <TestimonialsSection />
        <FAQSection />
        <FinalCTASection onAuth={setAuthMode} />
      </main>
      <Footer
        onNewsletter={() => showToast("Newsletter preview only. No email was submitted.")}
        onAuth={setAuthMode}
      />
      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onModeChange={setAuthMode}
        onSubmitPreview={handleAuthSubmit}
      />
      <PackageModal
        travelPackage={selectedPackage}
        onClose={() => setSelectedPackage(null)}
        onReserve={handlePackageReserve}
      />
      <Toast message={toast} />
    </SmoothScrollProvider>
  );
}
