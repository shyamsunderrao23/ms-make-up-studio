import { useEffect, useRef } from 'react';
import { gsap } from '../lib/gsap';

const BENTO_MAKEUPS = {
  left: {
    id: 'bridal-makeup',
    eyebrow: 'SIGNATURE ARTISTRY',
    title: 'Bridal Makeup',
    cta: 'VIEW LOOKS',
    bg: 'bg-[#C8BEDF]',
    image: '/images/story-makeup-1.jpg',
    imgPos: 'object-[32%_center]',
    subtitle: 'Traditional, Reception & Luxury HD Bridal',
    duration: '150 Min Bridal Studio Session',
    description:
      'Bespoke bridal makeup crafted by MS MAKEUP STUDIO AND ACADEMY senior artists—waterproof, flash-friendly HD base, custom eye artistry, and hair & veil setting.',
  },
  middleTop: {
    id: 'hd-glow-makeup',
    eyebrow: 'SKIN-FIRST FINISH',
    title: 'HD & Airbrush',
    cta: 'EXPLORE LOOKS',
    bg: 'bg-[#F7F1CD]',
    image: '/images/hero-right-model.jpg',
    imgPos: 'object-top',
    subtitle: 'Airbrush & Luminous Glass-Skin Base',
    duration: '90 Min Studio Session',
    description:
      'Featherlight airbrush and HD complexion sculpting that looks effortlessly radiant both in person and on 4K wedding & studio cameras.',
  },
  middleBottom: {
    id: 'party-glam',
    eyebrow: 'EVENING GLAMOUR',
    title: 'Party & Engagement',
    cta: 'BOOK NOW',
    bg: 'bg-[#D8E5F0]',
    image: '/images/story-makeup-2.jpg',
    imgPos: 'object-center',
    subtitle: 'Sangeet, Cocktail & Red-Carpet Glam',
    duration: '75 Min Glam Session',
    description:
      'Soft smokey eyes, custom lash styling, and long-wear satin lips tailored to complement your outfit and celebration lighting.',
  },
  right: {
    id: 'editorial-runway',
    eyebrow: 'PRO STUDIO & ACADEMY',
    title: 'Editorial & Fashion',
    cta: 'BOOK SESSION',
    bg: 'bg-[#DFC18A]',
    image: '/images/port-creative.jpg',
    imgPos: 'object-center',
    subtitle: 'Editorial Shoots, Runway & Academy Training',
    duration: 'Portfolio Shoot & Masterclass',
    description:
      'High-fashion creative pigments, graphic liner, and portfolio-ready beauty direction by MS MAKEUP STUDIO AND ACADEMY lead educators.',
  },
};

export default function MakeupShowcaseSection({ onSelectMakeup }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.bento-card', {
        y: 36,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.bento-grid',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const { left, middleTop, middleBottom, right } = BENTO_MAKEUPS;

  return (
    <section ref={sectionRef} className="bg-white py-10 sm:py-16">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="bento-grid grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6">
          {/* Left Tall Lavender Card */}
          <article
            onClick={() => onSelectMakeup(left)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectMakeup(left)}
            className={`bento-card lg:col-span-4 relative min-h-[380px] lg:min-h-[480px] rounded-md overflow-hidden group cursor-pointer ${left.bg}`}
          >
            <img
              src={left.image}
              alt={left.title}
              className={`absolute inset-y-0 right-0 w-[68%] h-full object-cover ${left.imgPos} transition-transform duration-700 group-hover:scale-105`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#C8BEDF] via-[#C8BEDF]/85 via-45% to-transparent" />
            <div className="relative z-10 h-full flex flex-col justify-center p-7 sm:p-9 max-w-[66%]">
              <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-[#221F26]">
                {left.eyebrow}
              </p>
              <h3 className="font-sans-ui text-2xl sm:text-[28px] font-normal text-[#111111] mt-1.5 leading-tight">
                {left.title}
              </h3>
              <span className="mt-7 inline-block text-[11px] font-medium uppercase tracking-[0.12em] text-[#111111] group-hover:translate-x-1 transition-transform">
                {left.cta}
              </span>
            </div>
          </article>

          {/* Middle Stacked 2 Cards */}
          <div className="lg:col-span-4 flex flex-col gap-5 sm:gap-6">
            {/* Middle Top Cream-Yellow Card */}
            <article
              onClick={() => onSelectMakeup(middleTop)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectMakeup(middleTop)}
              className={`bento-card relative flex-1 min-h-[225px] rounded-md overflow-hidden group cursor-pointer ${middleTop.bg}`}
            >
              <img
                src={middleTop.image}
                alt={middleTop.title}
                className={`absolute inset-y-0 right-0 w-[58%] h-full object-cover ${middleTop.imgPos} transition-transform duration-700 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#F7F1CD] via-[#F7F1CD]/90 via-48% to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-center p-7 sm:p-8 max-w-[64%]">
                <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-[#2B281E]">
                  {middleTop.eyebrow}
                </p>
                <h3 className="font-sans-ui text-2xl sm:text-[26px] font-normal text-[#111111] mt-1.5 leading-tight">
                  {middleTop.title}
                </h3>
                <span className="mt-6 inline-block text-[11px] font-medium uppercase tracking-[0.12em] text-[#111111] group-hover:translate-x-1 transition-transform">
                  {middleTop.cta}
                </span>
              </div>
            </article>

            {/* Middle Bottom Ice-Blue Card */}
            <article
              onClick={() => onSelectMakeup(middleBottom)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && onSelectMakeup(middleBottom)}
              className={`bento-card relative flex-1 min-h-[225px] rounded-md overflow-hidden group cursor-pointer ${middleBottom.bg}`}
            >
              <img
                src={middleBottom.image}
                alt={middleBottom.title}
                className={`absolute inset-y-0 right-0 w-[58%] h-full object-cover ${middleBottom.imgPos} transition-transform duration-700 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#D8E5F0] via-[#D8E5F0]/90 via-48% to-transparent" />
              <div className="relative z-10 h-full flex flex-col justify-center p-7 sm:p-8 max-w-[64%]">
                <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-[#1E262E]">
                  {middleBottom.eyebrow}
                </p>
                <h3 className="font-sans-ui text-2xl sm:text-[26px] font-normal text-[#111111] mt-1.5 leading-tight">
                  {middleBottom.title}
                </h3>
                <span className="mt-6 inline-block w-fit text-[11px] font-medium uppercase tracking-[0.12em] text-[#111111] border-b border-[#111111] pb-0.5 group-hover:translate-x-1 transition-transform">
                  {middleBottom.cta}
                </span>
              </div>
            </article>
          </div>

          {/* Right Tall Golden-Sand Card */}
          <article
            onClick={() => onSelectMakeup(right)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectMakeup(right)}
            className={`bento-card lg:col-span-4 relative min-h-[380px] lg:min-h-[480px] rounded-md overflow-hidden group cursor-pointer ${right.bg}`}
          >
            <img
              src={right.image}
              alt={right.title}
              className={`absolute inset-y-0 right-0 w-[68%] h-full object-cover ${right.imgPos} transition-transform duration-700 group-hover:scale-105`}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#DFC18A] via-[#DFC18A]/85 via-45% to-transparent" />
            <div className="relative z-10 h-full flex flex-col justify-center p-7 sm:p-9 max-w-[66%]">
              <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.14em] text-[#292116]">
                {right.eyebrow}
              </p>
              <h3 className="font-sans-ui text-2xl sm:text-[28px] font-normal text-[#111111] mt-1.5 leading-tight">
                {right.title}
              </h3>
              <span className="mt-7 inline-block text-[11px] font-medium uppercase tracking-[0.12em] text-[#111111] group-hover:translate-x-1 transition-transform">
                {right.cta}
              </span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
