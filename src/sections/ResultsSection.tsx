import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const results = [
  { image: '/assets/result-1.jpg', name: 'Emily R.', treatment: 'Signature Glow Facial' },
  { image: '/assets/result-2.jpg', name: 'Jessica T.', treatment: 'Anti-Aging Therapy' },
  { image: '/assets/result-3.jpg', name: 'Amanda K.', treatment: 'Wellness Ritual' },
];

export default function ResultsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const testimonialRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const stat1Ref = useRef<HTMLSpanElement>(null);
  const stat2Ref = useRef<HTMLSpanElement>(null);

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

      // Result cards stagger
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            stagger: 0.15,
            scrollTrigger: { trigger: gridRef.current, start: 'top 80%', once: true },
          }
        );
      }

      // Testimonial reveal
      if (testimonialRef.current) {
        gsap.fromTo(
          testimonialRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: { trigger: testimonialRef.current, start: 'top 80%', once: true },
          }
        );
      }

      // Mini stats count-up
      if (stat1Ref.current) {
        const obj1 = { val: 0 };
        gsap.to(obj1, {
          val: 4.9,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 85%', once: true },
          onUpdate: () => {
            if (stat1Ref.current) stat1Ref.current.textContent = obj1.val.toFixed(1);
          },
        });
      }

      if (stat2Ref.current) {
        const obj2 = { val: 0 };
        gsap.to(obj2, {
          val: 2400,
          duration: 1.5,
          ease: 'power2.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 85%', once: true },
          onUpdate: () => {
            if (stat2Ref.current) stat2Ref.current.textContent = Math.round(obj2.val).toLocaleString() + '+';
          },
        });
      }

      // Stats reveal
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: { trigger: statsRef.current, start: 'top 85%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="results" className="bg-ivory py-[100px] md:py-[120px]">
      <div className="max-w-content mx-auto px-6 md:px-[60px]">
        {/* Section Header */}
        <div ref={headerRef}>
          <span className="label-style text-rose">TRANSFORMATIONS</span>
          <h2
            className="mt-4 font-display font-light text-espresso max-w-[600px]"
            style={{ fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: '1.1' }}
          >
            The results speak for themselves.
          </h2>
        </div>

        {/* Results Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 md:mt-20"
        >
          {results.map((result) => (
            <div key={result.name} className="group">
              <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden">
                <img
                  src={result.image}
                  alt={`${result.name}'s transformation`}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-[1.03] group-hover:brightness-[1.02]"
                />
                <div className="absolute inset-0 bg-espresso/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-body text-xs font-medium uppercase tracking-[2px] text-white">
                    View Details
                  </span>
                </div>
              </div>
              <h3 className="mt-5 font-display text-2xl font-light text-espresso">
                {result.name}
              </h3>
              <p className="mt-1 font-body text-xs font-medium uppercase tracking-[1px] text-rose">
                {result.treatment}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonial */}
        <div
          ref={testimonialRef}
          className="mt-20 md:mt-[100px] bg-white rounded-lg p-10 md:p-[60px] border border-taupe text-center"
        >
          <span
            className="font-display font-light text-rose/30 leading-[0.5] block"
            style={{ fontSize: 'clamp(80px, 10vw, 120px)' }}
          >
            &ldquo;
          </span>
          <p
            className="font-display font-light text-espresso max-w-[800px] mx-auto mt-6"
            style={{ fontSize: 'clamp(24px, 3vw, 32px)', lineHeight: '1.4' }}
          >
            AURA completely transformed not just my skin, but how I feel about myself. Every visit feels like a retreat, and the results have been beyond what I imagined.
          </p>
          <p className="mt-8 font-body text-sm font-medium text-espresso/60 tracking-[1px]">
            — Sarah M., Glow Facial Client
          </p>
        </div>

        {/* Mini Stats */}
        <div
          ref={statsRef}
          className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-8 sm:gap-12"
        >
          <div className="text-center">
            <span
              ref={stat1Ref}
              className="font-display italic font-light text-rose"
              style={{ fontSize: 'clamp(36px, 4vw, 48px)' }}
            >
              0
            </span>
            <p className="mt-1 font-body text-[13px] text-espresso/60">Average Rating</p>
          </div>
          <div className="text-center">
            <span
              ref={stat2Ref}
              className="font-display italic font-light text-rose"
              style={{ fontSize: 'clamp(36px, 4vw, 48px)' }}
            >
              0
            </span>
            <p className="mt-1 font-body text-[13px] text-espresso/60">5-Star Reviews</p>
          </div>
        </div>
      </div>
    </section>
  );
}
