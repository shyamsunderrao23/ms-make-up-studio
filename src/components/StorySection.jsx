import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';

const STORY_MILESTONES = [
  { year: '2016', label: 'Founded in 2016.' },
  { year: '2019', label: '25+ Studio Artists' },
  { year: '2022', label: 'Launched Pro Line' },
];

const MAKEUP_SLIDES = [
  {
    src: '/images/story-makeup-1.jpg',
    alt: 'Makeup artist applying luminous bridal blush at MS MAKEUP STUDIO AND ACADEMY',
  },
  {
    src: '/images/journal-1.jpg',
    alt: 'Precision eyeliner and lash artistry at MS MAKE UP STUDIO AND ACADEMY',
  },
  {
    src: '/images/story-makeup-2.jpg',
    alt: 'Lip brush satin lipstick application at MS MAKE UP STUDIO AND ACADEMY',
  },
];

export default function StorySection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const sectionRef = useRef(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % MAKEUP_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.story-left-stagger', {
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      gsap.from('.story-media-box', {
        x: 36,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="bg-white py-16 sm:py-24">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Story & Milestones Column */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="story-left-stagger text-[11px] font-medium uppercase tracking-[0.14em] text-[#3A3531]">
                OUR STORY
              </p>
              <h2 className="story-left-stagger font-sans-ui text-3xl sm:text-4xl lg:text-[42px] font-normal tracking-[-0.02em] text-[#111111] mt-2 leading-[1.15]">
                Unveiling our passion for beauty
              </h2>

              <div className="story-left-stagger mt-6 space-y-4 text-sm sm:text-[15px] leading-[1.68] text-[#4E4842] max-w-[490px]">
                <p>
                  Driven by a desire to redefine beauty standards and celebrate individuality, we
                  embarked on a mission at MS MAKEUP STUDIO AND ACADEMY to create an experience that not only
                  delivers exceptional artistry but also fosters genuine confidence.
                </p>
                <p>
                  From humble beginnings, our studio has grown into a symbol of authenticity and
                  craftsmanship, guided by skin-first elegance and timeless technique.
                </p>
              </div>

              <div className="story-left-stagger mt-8">
                <a
                  href="#products"
                  className="inline-flex items-center justify-center rounded-full border border-[#111111]/60 px-7 py-3 text-xs sm:text-[13px] font-medium text-[#111111] hover:bg-[#111111] hover:text-white transition-colors"
                >
                  Explore Products
                </a>
              </div>
            </div>

            {/* Bottom Company Milestone Row */}
            <div className="story-left-stagger mt-12 lg:mt-16 pt-4">
              <p className="text-sm font-normal text-[#111111] mb-4">Company Milestone</p>
              <div className="grid grid-cols-3 gap-5 sm:gap-8 max-w-[500px]">
                {STORY_MILESTONES.map((item) => (
                  <div key={item.year}>
                    <p className="font-sans-ui text-3xl sm:text-[36px] font-normal tracking-[-0.02em] text-[#111111] leading-none">
                      {item.year}
                    </p>
                    <p className="text-xs text-[#5E574F] mt-2">{item.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Makeuping Image Carousel Column */}
          <div className="lg:col-span-6">
            <div className="story-media-box relative w-full h-[380px] sm:h-[480px] lg:h-full lg:min-h-[540px] overflow-hidden bg-[#F2ECE4]">
              {MAKEUP_SLIDES.map((slide, idx) => (
                <img
                  key={slide.src}
                  src={slide.src}
                  alt={slide.alt}
                  className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-700 ${
                    idx === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
                  }`}
                />
              ))}

              {/* Subtle bottom gradient for dot visibility */}
              <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/30 to-transparent pointer-events-none" />

              {/* 3 Interactive Slide Dots */}
              <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-10">
                {MAKEUP_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.src}
                    type="button"
                    aria-label={`View makeup artistry photo ${idx + 1}`}
                    onClick={() => setActiveSlide(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === activeSlide
                        ? 'bg-white scale-110 shadow-sm'
                        : 'bg-white/45 hover:bg-white/75'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
