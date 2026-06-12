import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function BookingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax on background
      if (bgImageRef.current) {
        gsap.to(bgImageRef.current, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      }

      // Card slide in from right
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { x: 60, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );

        // Card elements stagger
        const cardChildren = cardRef.current.querySelectorAll('.card-animate');
        gsap.fromTo(
          cardChildren,
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.1,
            delay: 0.3,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              once: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="booking"
      className="relative w-full min-h-[600px] md:h-[80vh] overflow-hidden"
    >
      {/* Background Image */}
      <img
        ref={bgImageRef}
        src="/assets/booking-bg.jpg"
        alt="Luxury spa reception"
        className="absolute inset-0 w-full h-[115%] object-cover z-0 will-change-transform"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-espresso/50 z-[1]" />

      {/* Content Card */}
      <div className="relative z-[2] max-w-content mx-auto px-6 md:px-[60px] h-full flex items-center justify-start md:justify-end py-16 md:py-0">
        <div
          ref={cardRef}
          className="w-full md:max-w-[560px] bg-ivory rounded-lg p-10 md:p-16 opacity-0"
        >
          <span className="card-animate label-style text-rose opacity-0">
            BEGIN YOUR JOURNEY
          </span>

          <h2
            className="card-animate mt-4 font-display font-light text-espresso opacity-0"
            style={{ fontSize: 'clamp(32px, 4vw, 48px)', lineHeight: '1.15' }}
          >
            Book Your Experience Today
          </h2>

          <p className="card-animate mt-5 font-body text-base text-espresso/75 leading-relaxed opacity-0">
            Ready to reveal your most radiant self? Schedule your personalized consultation and let our experts create a treatment plan tailored just for you.
          </p>

          <div className="card-animate mt-8 flex flex-col gap-3 opacity-0">
            <div className="flex items-center gap-3 font-body text-base text-espresso">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              (310) 555-0192
            </div>
            <div className="flex items-center gap-3 font-body text-base text-espresso">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              hello@aurawellness.com
            </div>
          </div>

          <button
            className="card-animate mt-10 w-full py-4 bg-espresso text-ivory font-body text-xs font-medium uppercase tracking-[2px] rounded-sm transition-all duration-300 hover:bg-rose active:scale-[0.98] opacity-0"
          >
            Schedule Appointment
          </button>

          <p className="card-animate mt-5 text-center font-body text-xs text-espresso/50 tracking-[1px] opacity-0">
            Walk-ins welcome &bull; Open 7 days
          </p>
        </div>
      </div>
    </section>
  );
}
