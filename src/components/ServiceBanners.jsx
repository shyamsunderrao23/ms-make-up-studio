import { useEffect, useRef } from 'react';
import { SERVICE_BANNERS } from '../data/studioData';
import { gsap } from '../lib/gsap';

export default function ServiceBanners({ onSelectService }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.service-arch-card', {
        y: 42,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.service-arch-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="services" className="bg-white py-16 sm:py-24">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="service-arch-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7 sm:gap-8">
          {SERVICE_BANNERS.map((service) => {
            const archClass =
              service.arch === 'top' ? 'rounded-t-full rounded-b-none' : 'rounded-b-full rounded-t-none';

            return (
              <article
                key={service.id}
                onClick={() => onSelectService(service)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectService(service);
                  }
                }}
                className="service-arch-card group cursor-pointer flex flex-col items-center text-center"
              >
                <div
                  className={`w-full aspect-[4/4.6] overflow-hidden ${archClass} bg-gradient-to-br ${service.fallbackColor}`}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>

                <h3 className="font-sans-ui text-xl sm:text-[22px] font-normal text-[#111111] mt-5 tracking-[-0.01em]">
                  {service.title}
                </h3>

                <span className="mt-2 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#2B2623] group-hover:text-[#9B6542] transition-colors">
                  <span>{service.ctaLabel}</span>
                  <svg
                    className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.8}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
                  </svg>
                </span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
