import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const treatments = [
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#1A1410" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="24" cy="20" r="10" />
        <path d="M18 16c0-2 2-4 6-4s6 2 6 4" />
        <path d="M20 24c2 1 6 1 8 0" />
        <path d="M22 28c0 0 1 2 2 2s2-2 2-2" />
        <path d="M14 36c2-4 6-6 10-6s8 2 10 6" />
        <path d="M8 40c2-6 7-10 16-10s14 4 16 10" />
        <path d="M32 12l4-4" />
        <circle cx="38" cy="6" r="2" />
      </svg>
    ),
    title: 'Revitalizing Facials',
    description: 'From hydrating glow treatments to advanced anti-aging therapies, our facials are tailored to your skin\'s unique needs using medical-grade technology.',
    duration: '60–90 min',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#1A1410" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 36c0-8 6-14 12-18" />
        <path d="M36 36c0-8-6-14-12-18" />
        <path d="M18 24c2-2 5-3 6-3s4 1 6 3" />
        <path d="M14 30c3-2 6-3 10-3s7 1 10 3" />
        <path d="M10 36c4-2 8-3 14-3s10 1 14 3" />
        <path d="M8 42c6-3 12-4 16-4s10 1 16 4" />
      </svg>
    ),
    title: 'Therapeutic Massage',
    description: 'Swedish, deep tissue, and hot stone therapies designed to release tension, improve circulation, and restore your body\'s natural balance.',
    duration: '60–120 min',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#1A1410" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 8c-6 0-10 6-10 12 0 4 2 7 4 9l-2 12h16l-2-12c2-2 4-5 4-9 0-6-4-12-10-12z" />
        <path d="M18 22c0-3 2-5 6-5s6 2 6 5" />
        <path d="M20 30c1 1 3 1 4 1s3 0 4-1" />
        <path d="M16 41h16" />
      </svg>
    ),
    title: 'Body Sculpting',
    description: 'Non-invasive contouring treatments that smooth, tone, and refine your silhouette using the latest in aesthetic body technology.',
    duration: '45–75 min',
  },
  {
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="#1A1410" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M24 8c-4 4-12 8-12 16 0 6 4 10 8 12" />
        <path d="M24 8c4 4 12 8 12 16 0 6-4 10-8 12" />
        <path d="M24 8v32" />
        <circle cx="24" cy="28" r="3" />
        <path d="M18 18c2-1 4-1 6-1s4 0 6 1" />
        <path d="M14 24c3-1 6-2 10-2s7 1 10 2" />
      </svg>
    ),
    title: 'Holistic Wellness',
    description: 'Integrative therapies combining aromatherapy, guided meditation, and energy work to nurture your complete well-being.',
    duration: '45–90 min',
  },
];

export default function TreatmentsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const imgInnerRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current.children,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: { trigger: headerRef.current, start: 'top 80%', once: true },
          }
        );
      }

      // Cards stagger
      if (cardsRef.current) {
        gsap.fromTo(
          cardsRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.12,
            scrollTrigger: { trigger: cardsRef.current, start: 'top 80%', once: true },
          }
        );
      }

      // Parallax on featured image
      if (imgInnerRef.current && imageRef.current) {
        gsap.to(imgInnerRef.current, {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="treatments" className="bg-ivory py-[100px] md:py-[120px]">
      <div className="max-w-content mx-auto px-6 md:px-[60px]">
        {/* Section Header */}
        <div ref={headerRef}>
          <span className="label-style text-rose">SIGNATURE TREATMENTS</span>
          <h2
            className="mt-4 font-display font-light text-espresso max-w-[700px]"
            style={{ fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: '1.1' }}
          >
            Curated experiences for your skin &amp; soul.
          </h2>
        </div>

        {/* Treatment Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 mt-16 md:mt-20"
        >
          {treatments.map((treatment) => (
            <div
              key={treatment.title}
              className="bg-white rounded-lg p-8 md:p-10 text-center border border-taupe transition-all duration-400 hover:-translate-y-1 hover:shadow-card-hover group"
            >
              <div className="mx-auto w-12 h-12 flex items-center justify-center">
                {treatment.icon}
              </div>
              <h3
                className="mt-6 font-display font-light text-espresso"
                style={{ fontSize: 'clamp(24px, 2.5vw, 28px)' }}
              >
                {treatment.title}
              </h3>
              <p className="mt-4 font-body text-[15px] text-espresso/70 leading-relaxed">
                {treatment.description}
              </p>
              <div className="mt-6 inline-block px-4 py-1.5 border border-taupe rounded-sm">
                <span className="font-body text-[11px] font-medium uppercase tracking-[1px] text-espresso/60">
                  {treatment.duration}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Image */}
        <div
          ref={imageRef}
          className="mt-16 md:mt-20 w-full h-[350px] md:h-[500px] rounded-lg overflow-hidden"
        >
          <img
            ref={imgInnerRef}
            src="/assets/treatments-featured.jpg"
            alt="Luxury spa treatment room"
            className="w-full h-[112%] object-cover will-change-transform"
          />
        </div>
      </div>
    </section>
  );
}
