import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 12, suffix: '', label: 'Expert Practitioners' },
  { value: 8500, suffix: '+', label: 'Happy Clients' },
  { value: 6, suffix: '', label: 'Years of Excellence' },
  { value: 100, suffix: '%', label: 'Natural Products' },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const body1Ref = useRef<HTMLParagraphElement>(null);
  const body2Ref = useRef<HTMLParagraphElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const statValuesRef = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal animations
      const elements = [labelRef.current, headingRef.current, body1Ref.current, body2Ref.current, signatureRef.current];
      elements.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 80%', once: true },
            delay: i * 0.1,
          }
        );
      });

      // Image reveal
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: imageRef.current, start: 'top 80%', once: true },
          }
        );
      }

      // Stats count-up
      statValuesRef.current.forEach((el, i) => {
        if (!el) return;
        const target = stats[i].value;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: statsRef.current, start: 'top 80%', once: true },
          onUpdate: () => {
            if (target >= 1000) {
              el.textContent = Math.round(obj.val).toLocaleString() + stats[i].suffix;
            } else {
              el.textContent = Math.round(obj.val) + stats[i].suffix;
            }
          },
        });
      });

      // Stats row reveal
      if (statsRef.current) {
        gsap.fromTo(
          statsRef.current,
          { y: 60, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: statsRef.current, start: 'top 80%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="bg-ivory py-[100px] md:py-section">
      <div className="max-w-content mx-auto px-6 md:px-[60px]">
        {/* Top Label */}
        <span ref={labelRef} className="label-style text-rose tracking-[3px] opacity-0">
          ABOUT AURA
        </span>

        {/* Main Content Row */}
        <div className="flex flex-col md:flex-row gap-12 md:gap-20 mt-12 items-center">
          {/* Image Column */}
          <div className="w-full md:w-[45%]">
            <img
              ref={imageRef}
              src="/assets/about-portrait.jpg"
              alt="Aesthetician's hands holding luxury skincare cream"
              className="w-full h-auto rounded-lg object-cover opacity-0"
            />
          </div>

          {/* Text Column */}
          <div className="w-full md:w-[55%]">
            <h2
              ref={headingRef}
              className="font-display font-light text-espresso leading-[1.15] opacity-0"
              style={{ fontSize: 'clamp(32px, 4vw, 56px)' }}
            >
              Where beauty becomes a ritual of self-love.
            </h2>

            <p
              ref={body1Ref}
              className="mt-8 font-body text-base md:text-lg text-espresso/80 leading-relaxed opacity-0"
            >
              At AURA, we believe that true beauty emerges from a place of deep well-being. Our approach combines advanced aesthetic science with time-honored wellness traditions, creating treatments that nurture both skin and spirit.
            </p>

            <p
              ref={body2Ref}
              className="mt-6 font-body text-base md:text-lg text-espresso/80 leading-relaxed opacity-0"
            >
              Every detail of your experience has been thoughtfully designed — from the moment you step through our doors to the lingering glow you carry home. Our expert practitioners use only the finest, sustainably sourced products, ensuring results that are as kind to the earth as they are transformative for your skin.
            </p>

            {/* Signature */}
            <div ref={signatureRef} className="mt-10 flex items-center gap-4 opacity-0">
              <span className="w-10 h-[1px] bg-rose" />
              <span className="font-body text-xs font-medium uppercase tracking-[2px] text-espresso/60">
                Est. 2019 — Beverly Hills
              </span>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div
          ref={statsRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 mt-20 md:mt-[100px] opacity-0"
        >
          {stats.map((stat, i) => (
            <div key={stat.label} className="text-center md:text-left">
              <span
                ref={(el) => { statValuesRef.current[i] = el; }}
                className="font-display italic font-light text-rose"
                style={{ fontSize: 'clamp(48px, 6vw, 64px)' }}
              >
                0
              </span>
              <p className="mt-2 font-body text-sm text-espresso/60">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
