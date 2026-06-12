import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const pricingItems = [
  { name: 'Signature Glow Facial', desc: 'Deep hydration & luminosity', price: 185 },
  { name: 'Advanced Anti-Aging Therapy', desc: 'Collagen stimulation & renewal', price: 295 },
  { name: 'Swedish Relaxation Massage', desc: 'Full-body tension release', price: 165 },
  { name: 'Deep Tissue Therapy', desc: 'Targeted muscle relief', price: 195 },
  { name: 'Body Contouring Session', desc: 'Non-invasive sculpting', price: 245 },
  { name: 'Holistic Wellness Ritual', desc: 'Aromatherapy & energy balancing', price: 175 },
];

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const priceRefs = useRef<(HTMLSpanElement | null)[]>([]);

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

      // Pricing items stagger
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.1,
            scrollTrigger: { trigger: gridRef.current, start: 'top 80%', once: true },
          }
        );
      }

      // Price count-up
      priceRefs.current.forEach((el, i) => {
        if (!el) return;
        const target = pricingItems[i].price;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = '$' + Math.round(obj.val);
          },
        });
      });

      // CTA reveal
      if (ctaRef.current) {
        gsap.fromTo(
          ctaRef.current,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: ctaRef.current, start: 'top 85%', once: true },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="pricing" className="bg-espresso py-[100px] md:py-[160px]">
      <div className="max-w-content mx-auto px-6 md:px-[60px]">
        {/* Section Header */}
        <div ref={headerRef}>
          <span className="label-style text-rose">INVESTMENT</span>
          <h2
            className="mt-4 font-display font-light text-white max-w-[600px]"
            style={{ fontSize: 'clamp(40px, 6vw, 72px)', lineHeight: '1.1' }}
          >
            Transparent pricing for transformative care.
          </h2>
          <p className="mt-6 font-body text-base text-white/60 max-w-[480px]">
            All treatments include a complimentary skin consultation and post-treatment care kit.
          </p>
        </div>

        {/* Pricing Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 mt-16 md:mt-20"
        >
          {pricingItems.map((item, i) => (
            <div key={item.name}>
              <h3
                className="font-display font-light text-white"
                style={{ fontSize: 'clamp(24px, 2.5vw, 28px)' }}
              >
                {item.name}
              </h3>
              <div className="flex justify-between items-baseline mt-2">
                <span className="font-body text-sm text-white/50">{item.desc}</span>
                <span
                  ref={(el) => { priceRefs.current[i] = el; }}
                  className="font-display font-light text-rose text-4xl"
                >
                  $0
                </span>
              </div>
              <div className="w-full h-[1px] bg-white/10 mt-6" />
            </div>
          ))}
        </div>

        {/* CTA Row */}
        <div ref={ctaRef} className="mt-16 md:mt-20 flex flex-col sm:flex-row items-start sm:items-center gap-6 sm:gap-8">
          <p className="font-body text-base text-white/70">
            Not sure which treatment is right for you?
          </p>
          <button
            onClick={() => document.querySelector('#booking')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 bg-white text-espresso font-body text-xs font-medium uppercase tracking-[2px] rounded-sm transition-all duration-300 hover:bg-rose hover:text-white active:scale-[0.98] whitespace-nowrap"
          >
            Book a Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
}
