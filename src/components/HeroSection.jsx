import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

export default function HeroSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-split-left', {
        x: -36,
        opacity: 0,
        duration: 0.9,
      })
        .from(
          '.hero-split-center',
          {
            y: 28,
            opacity: 0,
            duration: 0.85,
          },
          '-=0.7'
        )
        .from(
          '.hero-split-right',
          {
            x: 36,
            opacity: 0,
            duration: 0.9,
          },
          '-=0.8'
        )
        .from(
          '.hero-center-copy',
          {
            y: 22,
            opacity: 0,
            duration: 0.7,
            stagger: 0.1,
          },
          '-=0.55'
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="home" className="bg-[#FCF5EB] overflow-hidden">
      {/* Full-Width 3-Column Split Hero Banner */}
      <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-0 min-h-[540px] lg:min-h-[650px]">
        {/* Left Beauty Portrait Panel */}
        <div className="hero-split-left relative h-[360px] md:h-auto overflow-hidden bg-[#E7E7E5]">
          <img
            src="/images/hero-split-left.jpg"
            alt="Natural beauty & skincare treatment at MS MAKEUP STUDIO AND ACADEMY"
            className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-700"
          />
        </div>

        {/* Center Warm Terracotta Brand Panel */}
        <div className="hero-split-center bg-[#9B6542] text-white flex flex-col items-center justify-center text-center px-8 sm:px-10 py-14 md:py-16">
          <p className="hero-center-copy text-xs sm:text-[13px] font-normal tracking-[0.04em] text-white/90 mb-3">
            The Brushstroke of Brilliance
          </p>

          <h1 className="hero-center-copy font-sans-ui text-4xl sm:text-[44px] lg:text-[50px] font-medium leading-[1.12] tracking-[-0.02em] text-white max-w-[400px]">
            Empowering Beauty for Every Woman
          </h1>

          <p className="hero-center-copy text-sm sm:text-[15px] leading-[1.6] text-white/90 max-w-[360px] mt-5">
            We offer a curated selection designed to elevate your daily routine and highlight your natural beauty.
          </p>

          <div className="hero-center-copy mt-8">
            <a
              href="#products"
              className="inline-flex items-center justify-center rounded-full bg-white text-[#111111] px-8 py-3 text-sm font-medium hover:bg-[#FAF4EC] transition-colors shadow-sm"
            >
              Shop Now
            </a>
          </div>
        </div>

        {/* Right Beauty Portrait Panel */}
        <div className="hero-split-right relative h-[360px] md:h-auto overflow-hidden bg-[#E7E7E5]">
          <img
            src="/images/hero-split-right.jpg"
            alt="Glowing skin & makeup studio portrait at MS MAKEUP STUDIO AND ACADEMY"
            className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-700"
          />
        </div>
      </div>
    </section>
  );
}
