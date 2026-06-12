import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Navigation from './components/Navigation';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import TransitionTextSection from './sections/TransitionTextSection';
import TreatmentsSection from './sections/TreatmentsSection';
import PricingSection from './sections/PricingSection';
import ResultsSection from './sections/ResultsSection';
import BookingSection from './sections/BookingSection';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    // Initialize Lenis smooth scroll
    const lenis = new Lenis({
      lerp: 0.12,
      duration: 1.2,
    });
    lenisRef.current = lenis;

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Cleanup
    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf as unknown as gsap.TickerCallback);
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div className="relative bg-ivory">
      <CustomCursor />
      <Navigation />

      <main>
        <HeroSection />
        <AboutSection />
        <TransitionTextSection line1="THE ART OF" line2="TRANSFORMATION" />
        <TreatmentsSection />
        <PricingSection />
        <TransitionTextSection line1="REAL" line2="RESULTS" />
        <ResultsSection />
        <BookingSection />
      </main>

      <Footer />
    </div>
  );
}
