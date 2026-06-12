import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import ScrollIndicator from '../components/ScrollIndicator';

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const titleLine1Ref = useRef<HTMLDivElement>(null);
  const titleLine2Ref = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollIndicatorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 });

    // Label fade in
    tl.fromTo(
      labelRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      0.1
    );

    // Mask text reveal - Line 1
    tl.fromTo(
      titleLine1Ref.current,
      { '--progress': 0 },
      { '--progress': 1, duration: 1.8, ease: 'power2.out' },
      0.4
    );

    // Mask text reveal - Line 2
    tl.fromTo(
      titleLine2Ref.current,
      { '--progress': 0 },
      { '--progress': 1, duration: 1.8, ease: 'power2.out' },
      0.6
    );

    // Subtitle
    tl.fromTo(
      subtitleRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      1.5
    );

    // CTA buttons
    tl.fromTo(
      ctaRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out' },
      1.8
    );

    // Scroll indicator
    tl.fromTo(
      scrollIndicatorRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.5 },
      2.0
    );
  }, []);

  const scrollTo = (id: string) => {
    const el = document.querySelector(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={sectionRef} className="relative w-full min-h-[100dvh] overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/hero-poster.jpg"
        className="absolute inset-0 w-full h-full object-cover z-0"
        aria-hidden="true"
      >
        <source src="/assets/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Dark Gradient Overlay */}
      <div
        className="absolute inset-0 z-[1]"
        style={{
          background: 'linear-gradient(180deg, rgba(26,20,16,0.45) 0%, rgba(26,20,16,0.25) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-[2] flex flex-col items-center justify-center min-h-[100dvh] max-w-content mx-auto px-6 text-center">
        {/* Top Label */}
        <span
          ref={labelRef}
          className="label-style text-white tracking-[4px] opacity-0"
        >
          BEAUTY &amp; WELLNESS CENTER
        </span>

        {/* Hero Title */}
        <div className="mt-6">
          {/* Line 1: Reveal Your */}
          <div
            ref={titleLine1Ref}
            className="relative font-display font-light text-white leading-none tracking-tight"
            style={{
              fontSize: 'clamp(56px, 10vw, 120px)',
              ['--progress' as string]: 0,
            }}
          >
            <span
              className="block"
              style={{
                clipPath: 'inset(0 calc(100% - var(--progress) * 100%) 0 0)',
              }}
            >
              Reveal Your
            </span>
          </div>

          {/* Line 2: Inner Radiance */}
          <div
            ref={titleLine2Ref}
            className="relative font-display font-light text-white leading-none tracking-tight -mt-1 md:-mt-2"
            style={{
              fontSize: 'clamp(56px, 10vw, 120px)',
              ['--progress' as string]: 0,
            }}
          >
            <span
              className="block"
              style={{
                clipPath: 'inset(0 calc(100% - var(--progress) * 100%) 0 0)',
              }}
            >
              Inner Radiance
            </span>
          </div>
        </div>

        {/* Subtitle */}
        <p
          ref={subtitleRef}
          className="mt-8 font-body text-base md:text-lg text-white/85 max-w-[480px] opacity-0"
        >
          Where science meets serenity. Experience transformative treatments in an oasis of calm.
        </p>

        {/* CTA Buttons */}
        <div ref={ctaRef} className="mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6 opacity-0">
          <button
            onClick={() => scrollTo('#booking')}
            className="px-10 py-4 bg-white text-espresso font-body text-xs font-medium uppercase tracking-[2px] rounded-sm transition-all duration-300 hover:bg-rose hover:text-white active:scale-[0.98]"
          >
            Book Your Experience
          </button>
          <button
            onClick={() => scrollTo('#treatments')}
            className="px-10 py-4 bg-transparent border border-white text-white font-body text-xs font-medium uppercase tracking-[2px] rounded-sm transition-all duration-300 hover:bg-white hover:text-espresso active:scale-[0.98]"
          >
            Explore Treatments
          </button>
        </div>

        {/* Scroll Indicator */}
        <div ref={scrollIndicatorRef} className="opacity-0">
          <ScrollIndicator />
        </div>
      </div>
    </section>
  );
}
