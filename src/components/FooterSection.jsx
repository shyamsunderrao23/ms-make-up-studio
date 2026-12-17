import { useEffect, useRef, useState } from 'react';
import { gsap } from '../lib/gsap';

const CURRENT_YEAR = new Date().getFullYear();

export default function FooterSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const footerRef = useRef(null);
  const marqueeRef = useRef(null);
  const marqueeTweenRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      marqueeTweenRef.current = gsap.to(marqueeRef.current, {
        xPercent: -50,
        duration: 24,
        ease: 'none',
        repeat: -1,
      });

      gsap.from('.footer-col', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.footer-columns',
          start: 'top 90%',
          once: true,
        },
      });
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer ref={footerRef} id="contact" className="bg-[#111111] text-[#FBF8F3] overflow-hidden">
      {/* Oversized GSAP Scrolling Editorial Headline */}
      <div
        className="border-b border-[#262626] py-10 sm:py-14 overflow-hidden"
        onMouseEnter={() => marqueeTweenRef.current?.pause()}
        onMouseLeave={() => marqueeTweenRef.current?.resume()}
      >
        <div ref={marqueeRef} className="flex w-max">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center shrink-0">
              <span className="font-serif-display text-6xl sm:text-8xl md:text-[104px] tracking-[-0.015em] font-normal whitespace-nowrap px-6">
                Connect with us
              </span>
              <span className="font-serif-display text-6xl sm:text-8xl md:text-[104px] tracking-[-0.015em] font-normal text-[#C8B8A6] whitespace-nowrap px-6">
                Let&apos;s discuss
              </span>
              <span className="font-serif-display text-6xl sm:text-8xl md:text-[104px] tracking-[-0.015em] font-normal whitespace-nowrap px-6">
                MS MAKEUP STUDIO AND ACADEMY
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Main 4-Column Footer */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="footer-columns grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#242424]">
          {/* Col 1: Contact */}
          <div className="footer-col lg:col-span-4 space-y-4">
            <p className="text-xs text-[#9C968E]">Book your bridal look or academy batch</p>
            <a
              href="tel:9652440024"
              className="block font-serif-display text-3xl sm:text-[32px] text-white tracking-tight hover:text-[#C8B8A6] transition-colors"
            >
              9652440024
            </a>
            <p className="text-xs text-[#C8B8A6]">Nizampet, Hyderabad 500090</p>
            <p className="text-xs text-[#9C968E]">hello@msmakeupstudio.com</p>
            <div className="pt-3 flex flex-wrap gap-5 text-[11px] uppercase tracking-[0.14em] text-[#B8B1A8]">
              <a href="#contact" className="hover:text-white transition-colors">
                Instagram
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Facebook
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                YouTube
              </a>
              <a href="#contact" className="hover:text-white transition-colors">
                Pinterest
              </a>
            </div>
          </div>

          {/* Col 2: Pages */}
          <div className="footer-col lg:col-span-2">
            <h4 className="text-xs font-medium uppercase tracking-[0.15em] text-white mb-4">
              Pages
            </h4>
            <ul className="space-y-2.5 text-xs text-[#9C968E]">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Studio Services</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Academy Courses</a></li>
              <li><a href="#products" className="hover:text-white transition-colors">Products</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Portfolio</a></li>
              <li><a href="#testimonials" className="hover:text-white transition-colors">Reviews</a></li>
            </ul>
          </div>

          {/* Col 3: Utility */}
          <div className="footer-col lg:col-span-2">
            <h4 className="text-xs font-medium uppercase tracking-[0.15em] text-white mb-4">
              Academy Info
            </h4>
            <ul className="space-y-2.5 text-xs text-[#9C968E]">
              <li><a href="#services" className="hover:text-white transition-colors">Bridal Packages</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Pro Certification</a></li>
              <li><a href="#portfolio" className="hover:text-white transition-colors">Student Showcase</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Col 4: Subscribe */}
          <div className="footer-col lg:col-span-4">
            <h4 className="text-xs font-medium uppercase tracking-[0.15em] text-white mb-4">
              Join our newsletter
            </h4>
            <p className="text-xs text-[#9C968E] leading-relaxed mb-5 max-w-sm">
              Receive upcoming MS MAKEUP STUDIO AND ACADEMY batch dates, bridal seasonal offers, and beauty editorials.
            </p>
            <form onSubmit={handleSubscribe} className="flex items-center border-b border-[#3A3A3A] pb-2.5">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="w-full bg-transparent text-xs text-white placeholder-[#736D66] focus:outline-none"
              />
              <button
                type="submit"
                className="text-[11px] uppercase tracking-[0.15em] text-[#D8CFC5] hover:text-white transition-colors ml-3 shrink-0 cursor-pointer"
              >
                {subscribed ? 'Joined ✓' : 'Submit'}
              </button>
            </form>
            {subscribed && (
              <p className="text-[11px] text-[#C8B8A6] mt-2">
                Thank you for subscribing to MS MAKEUP STUDIO AND ACADEMY.
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 text-center space-y-4">
          <p className="text-[11px] text-[#7D776F]">
            &copy; {CURRENT_YEAR} MS MAKEUP STUDIO AND ACADEMY · Nizampet, Hyderabad 500090. All rights reserved.
          </p>
          <div>
            <button
              type="button"
              onClick={scrollToTop}
              className="text-[11px] uppercase tracking-[0.16em] text-[#B8B1A8] hover:text-white transition-colors cursor-pointer"
            >
              Back to top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
