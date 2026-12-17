import { useEffect, useRef, useState } from 'react';
import { PORTFOLIO_ITEMS } from '../data/studioData';
import { gsap } from '../lib/gsap';

const FILTER_TABS = ['All', 'Bridal', 'Editorial', 'Academy'];

export default function PortfolioSection({ onSelectPortfolio }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);

  const filteredItems =
    activeFilter === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.filterGroup === activeFilter);

  const visibleItems =
    activeFilter === 'All' && !showAll ? filteredItems.slice(0, 4) : filteredItems;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.portfolio-header', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.portfolio-header',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('.portfolio-card', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.portfolio-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="portfolio" className="bg-white py-16 sm:py-24">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        {/* Header Row matching Bestsellers & Clients Review */}
        <div className="portfolio-header flex flex-col md:flex-row md:items-end justify-between gap-5 mb-8 sm:mb-10">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#3A3531]">
              PORTFOLIO
            </p>
            <h2 className="font-sans-ui text-3xl sm:text-4xl lg:text-[40px] font-normal text-[#111111] tracking-[-0.02em] mt-1.5 leading-tight">
              Portfolio Gallery
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {FILTER_TABS.map((tab) => {
              const active = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveFilter(tab)}
                  className={`px-3.5 py-1.5 rounded text-[11px] font-medium uppercase tracking-[0.12em] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#F5EFE6] text-[#111111]'
                      : 'text-[#5E574F] hover:text-[#111111]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}

            {activeFilter === 'All' && (
              <button
                type="button"
                onClick={() => setShowAll((prev) => !prev)}
                className="ml-2 inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#111111] hover:text-[#9B6542] transition-colors cursor-pointer"
              >
                <span>{showAll ? 'Show Less' : 'View All'}</span>
                <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* Clean 4-Column Editorial Grid */}
        <div className="portfolio-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {visibleItems.map((item) => (
            <article
              key={item.id}
              onClick={() => onSelectPortfolio(item)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectPortfolio(item);
                }
              }}
              className="portfolio-card group cursor-pointer text-left"
            >
              <div className="relative aspect-[4/4.4] bg-[#F7F1EB] rounded-sm overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute bottom-3.5 left-1/2 -translate-x-1/2 bg-white/95 text-[#111111] text-[10px] font-medium uppercase tracking-[0.14em] px-4 py-2 rounded-full shadow-sm opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 whitespace-nowrap">
                  View Look
                </span>
              </div>

              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6E675F] mt-4">
                {item.category}
              </p>
              <h3 className="font-sans-ui text-base sm:text-[18px] font-normal text-[#111111] mt-1 tracking-[-0.01em] group-hover:text-[#9B6542] transition-colors">
                {item.title}
              </h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
