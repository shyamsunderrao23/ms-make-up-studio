import { useEffect, useRef, useState } from 'react';
import { EXTRA_PRODUCTS, PRODUCTS } from '../data/studioData';
import { gsap } from '../lib/gsap';

export default function ProductsSection({ onAddToCart }) {
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bestsellers-header', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.bestsellers-header',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('.product-card', {
        y: 36,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.products-grid',
          start: 'top 85%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const displayedProducts = showAll ? [...PRODUCTS, ...EXTRA_PRODUCTS] : PRODUCTS;

  return (
    <section ref={sectionRef} id="products" className="bg-white py-16 sm:py-24">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        {/* Header Row: BESTSELLERS / Best Selling Products + View All ↗ */}
        <div className="bestsellers-header flex items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#3A3531]">
              BESTSELLERS
            </p>
            <h2 className="font-sans-ui text-3xl sm:text-4xl lg:text-[40px] font-normal text-[#111111] tracking-[-0.02em] mt-1.5 leading-tight">
              Best Selling Products
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#111111] hover:text-[#9B6542] transition-colors pb-1 cursor-pointer shrink-0"
          >
            <span>{showAll ? 'Show Less' : 'View All'}</span>
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17 17 7M9 7h8v8" />
            </svg>
          </button>
        </div>

        {/* 4-Column Minimalist Bestseller Product Grid */}
        <div className="products-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-7">
          {displayedProducts.map((product) => (
            <article key={product.id} className="product-card group text-left">
              <div className="relative aspect-[4/4.3] bg-[#F7F1EB] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center transition-transform duration-600 group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={() => onAddToCart(product)}
                  className="absolute bottom-3.5 left-1/2 -translate-x-1/2 bg-white/95 text-[#111111] text-[10px] font-medium uppercase tracking-[0.14em] px-5 py-2 rounded-full shadow-sm opacity-95 sm:opacity-0 sm:translate-y-2 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-300 hover:bg-[#111111] hover:text-white cursor-pointer whitespace-nowrap"
                >
                  Add to Bag
                </button>
              </div>

              <p className="text-[10px] font-medium uppercase tracking-[0.12em] text-[#6E675F] mt-4">
                {product.category}
              </p>
              <h3 className="font-sans-ui text-base sm:text-[18px] font-normal text-[#111111] mt-1 tracking-[-0.01em]">
                {product.name}
              </h3>
              <p className="text-xs sm:text-[13px] text-[#3A3531] mt-1.5">
                $ {product.price.toFixed(2)} USD
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
