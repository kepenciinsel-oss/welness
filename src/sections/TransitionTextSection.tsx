import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface TransitionTextSectionProps {
  line1: string;
  line2: string;
}

export default function TransitionTextSection({ line1, line2 }: TransitionTextSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const line1Ref = useRef<HTMLDivElement>(null);
  const line2Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (!line1Ref.current || !line2Ref.current) return;

      const chars1 = line1Ref.current.querySelectorAll('.char');
      const chars2 = line2Ref.current.querySelectorAll('.char');

      // Line 1: spread from right to left (negative)
      chars1.forEach((char, i) => {
        gsap.fromTo(
          char,
          { x: 0 },
          {
            x: `${-1.5 * i}em`,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          }
        );
      });

      // Line 2: spread from left to right (positive)
      chars2.forEach((char, i) => {
        gsap.fromTo(
          char,
          { x: 0 },
          {
            x: `${1.5 * i}em`,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [line1, line2]);

  const renderChars = (text: string, className: string) => (
    <div className={`whitespace-nowrap inline-flex ${className}`}>
      {text.split('').map((char, i) => (
        <span
          key={i}
          className="char inline-block"
          style={{ display: 'inline-block', willChange: 'transform' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className="w-full min-h-[400px] md:h-[50vh] bg-ivory overflow-hidden relative flex items-center"
    >
      {/* Line 1 - Left, subtle */}
      <div
        ref={line1Ref}
        className="absolute left-6 md:left-[60px] font-display font-light text-espresso/[0.15] leading-none"
        style={{ fontSize: 'clamp(64px, 10vw, 120px)' }}
      >
        {renderChars(line1, '')}
      </div>

      {/* Line 2 - Right, focal */}
      <div
        ref={line2Ref}
        className="absolute right-6 md:right-[60px] font-display font-light text-espresso leading-none"
        style={{ fontSize: 'clamp(64px, 10vw, 120px)' }}
      >
        {renderChars(line2, '')}
      </div>
    </section>
  );
}
