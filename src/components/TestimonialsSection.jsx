import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';

const CLIENT_REVIEWS = [
  {
    id: 'review-1',
    service: '"Bridal HD Makeup"',
    quote:
      '“I wanted natural, luminous bridal skin that still felt lightweight all night. MS MAKEUP STUDIO AND ACADEMY nailed my look—my base stayed flawless for 14 hours straight without caking!”',
    name: 'Ananya Sharma',
    location: 'Bridal Client · Mumbai',
    image: '/images/story-makeup-1.jpg',
    imgPos: 'object-[22%_top]',
  },
  {
    id: 'review-2',
    service: 'Party & Reception Glam',
    quote:
      '“I’m always nervous about bold eye makeup, but the artists made it effortless! The wing was super clean and the satin lip lasted through dinner and dancing. Everyone asked who did my glam!”',
    name: 'Meera Nair',
    location: 'Reception Client · Bengaluru',
    image: '/images/hero-right-model.jpg',
    imgPos: 'object-top',
  },
  {
    id: 'review-3',
    service: '"Pro Makeup Academy"',
    quote:
      '“Joining the MS MAKEUP STUDIO AND ACADEMY certification batch transformed my confidence. From undertone theory to live bridal shoots, the hands-on mentorship gave me my first paying clients.”',
    name: 'Riya Kapoor',
    location: 'Academy Graduate · Delhi',
    image: '/images/look-1.jpg',
    imgPos: 'object-top',
  },
  {
    id: 'review-4',
    service: 'Editorial & Airbrush',
    quote:
      '“The airbrush finish looked invisible in person and radiant under studio flashlights. Best hygiene, luxury brushes, and warm artists who truly listen to your vision.”',
    name: 'Sana Merchant',
    location: 'Editorial Shoot · Pune',
    image: '/images/journal-1.jpg',
    imgPos: 'object-center',
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const maxIndex = CLIENT_REVIEWS.length - 1;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.reviews-header', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reviews-header',
          start: 'top 88%',
          once: true,
        },
      });

      gsap.from('.review-pair-card', {
        y: 34,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.reviews-viewport',
          start: 'top 84%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!trackRef.current) return;
    const cards = trackRef.current.querySelectorAll('.review-pair-card');
    const targetCard = cards[activeIndex];
    if (!targetCard) return;

    gsap.to(trackRef.current, {
      x: -targetCard.offsetLeft,
      duration: 0.65,
      ease: 'power3.out',
    });
  }, [activeIndex]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  return (
    <section ref={sectionRef} id="testimonials" className="bg-white py-16 sm:py-24 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-5 sm:px-10">
        {/* Header Row: TESTIMONIALS / Clients Review + Circular Arrow Controls */}
        <div className="reviews-header flex items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-[#3A3531]">
              TESTIMONIALS
            </p>
            <h2 className="font-sans-ui text-3xl sm:text-4xl lg:text-[40px] font-normal text-[#111111] tracking-[-0.02em] mt-1.5 leading-tight">
              Clients Review
            </h2>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 pb-1">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client review"
              className="w-9 h-9 rounded-full border border-[#DCD3C7] flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 12H5m6-6-6 6 6 6" />
              </svg>
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client review"
              className="w-9 h-9 rounded-full border border-[#DCD3C7] flex items-center justify-center text-[#111111] hover:bg-[#111111] hover:text-white hover:border-[#111111] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* Horizontal Paired Photo + Quote Track */}
        <div className="reviews-viewport overflow-hidden">
          <div ref={trackRef} className="relative flex gap-6 will-change-transform">
            {CLIENT_REVIEWS.map((review) => (
              <div
                key={review.id}
                className="review-pair-card shrink-0 w-full md:w-[calc(62%)] lg:w-[calc(54%)] grid grid-cols-1 sm:grid-cols-2 gap-5"
              >
                {/* Left Client Portrait */}
                <div className="aspect-[4/4.3] rounded-sm overflow-hidden bg-[#ECE7E0]">
                  <img
                    src={review.image}
                    alt={`${review.name} — ${review.service}`}
                    className={`w-full h-full object-cover ${review.imgPos}`}
                  />
                </div>

                {/* Right Warm Cream Quote Card */}
                <div className="aspect-auto sm:aspect-[4/4.3] rounded-sm bg-[#F7F1EB] p-7 sm:p-8 flex flex-col justify-between">
                  <p className="text-xs sm:text-[13px] font-medium text-[#111111]">
                    {review.service}
                  </p>

                  <blockquote className="text-sm sm:text-[15px] leading-[1.68] text-[#2B2623] my-6">
                    {review.quote}
                  </blockquote>

                  <div>
                    <p className="text-sm sm:text-[15px] font-medium text-[#111111]">
                      {review.name}
                    </p>
                    <p className="text-xs text-[#6E675F] mt-0.5">{review.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
