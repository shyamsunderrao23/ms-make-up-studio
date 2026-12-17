import { useEffect, useRef, useState } from 'react';
import { NAV_LINKS, RESOURCE_LINKS } from '../data/studioData';
import { gsap } from '../lib/gsap';

export default function Navbar({ cartCount, onOpenCart, onOpenBooking, onOpenSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const headerRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(headerRef.current, {
        y: -16,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header ref={headerRef} className="sticky top-0 z-40 bg-white">
      {/* Top Warm Cream Utility Strip */}
      <div className="bg-[#FAF4EC] border-b border-[#EAE0D2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-10 flex items-center justify-between text-xs text-[#2B2623]">
          <p className="truncate pr-4 tracking-[0.01em]">
            Sophistication Meets Uncompromised Elegance
          </p>

          <div className="flex items-center h-full shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="hidden sm:flex items-center gap-2.5 pr-5 h-full text-[#6E655D] hover:text-[#111111] transition-colors cursor-pointer"
            >
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="m20 20-3.5-3.5" />
              </svg>
              <span>Search here...</span>
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              className="hidden md:flex items-center px-4 h-full border-l border-[#E4DACB] hover:bg-[#F3EADF] transition-colors cursor-pointer"
            >
              Find a store
            </button>

            <button
              type="button"
              onClick={onOpenBooking}
              aria-label="Book session or studio visit"
              className="flex items-center justify-center px-3.5 h-full border-l border-[#E4DACB] hover:bg-[#F3EADF] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <circle cx="12" cy="8" r="3.8" />
                <path strokeLinecap="round" d="M5 19.5a7 7 0 0 1 14 0" />
              </svg>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Open shopping cart"
              className="relative flex items-center justify-center px-3.5 h-full border-l border-[#E4DACB] hover:bg-[#F3EADF] transition-colors cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.6}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 5h2.2l2.1 9.5h9.8l2-7.2H7.2" />
                <circle cx="9.5" cy="18.5" r="1.2" />
                <circle cx="16.8" cy="18.5" r="1.2" />
              </svg>
              {cartCount > 0 && (
                <span className="ml-1 min-w-[16px] h-[16px] px-1 rounded-full bg-[#9B6542] text-white text-[10px] font-semibold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main White Navigation Bar */}
      <div className="bg-white border-b border-[#EAE0D2]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            className="font-sans-ui text-xl sm:text-[24px] font-medium tracking-[-0.02em] text-[#111111] whitespace-nowrap"
          >
            MS MAKE UP STUDIO
          </a>

          {/* Right-Aligned Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Primary navigation">
            {NAV_LINKS.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setResourcesOpen(true)}
                  onMouseLeave={() => setResourcesOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setResourcesOpen((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 bg-[#F5EFE6] text-[#111111] px-3 py-1.5 rounded text-[11px] font-medium tracking-[0.12em] uppercase hover:bg-[#ECE2D4] transition-colors cursor-pointer"
                  >
                    <span>{link.label}</span>
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="m6 9 6 6 6-6" />
                    </svg>
                  </button>

                  {resourcesOpen && (
                    <div className="absolute right-0 top-full pt-2 w-48 z-50">
                      <div className="bg-white border border-[#EAE0D2] rounded-lg shadow-lg py-2">
                        {RESOURCE_LINKS.map((item) =>
                          item.action === 'booking' ? (
                            <button
                              key={item.label}
                              type="button"
                              onClick={() => {
                                setResourcesOpen(false);
                                onOpenBooking();
                              }}
                              className="block w-full text-left px-4 py-2 text-xs text-[#2B2623] hover:bg-[#FAF4EC] cursor-pointer"
                            >
                              {item.label}
                            </button>
                          ) : (
                            <a
                              key={item.label}
                              href={item.href}
                              onClick={() => setResourcesOpen(false)}
                              className="block px-4 py-2 text-xs text-[#2B2623] hover:bg-[#FAF4EC]"
                            >
                              {item.label}
                            </a>
                          )
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-[11px] font-medium tracking-[0.12em] uppercase text-[#1A1816] hover:text-[#9B6542] transition-colors"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          {/* Mobile Actions */}
          <div className="flex lg:hidden items-center gap-3">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search"
              className="text-[#111111] p-1 cursor-pointer"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                <circle cx="11" cy="11" r="7" />
                <path strokeLinecap="round" d="m20 20-3.5-3.5" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              className="text-[#111111] p-1 cursor-pointer"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.7}>
                {mobileOpen ? (
                  <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
                ) : (
                  <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-[#EAE0D2] bg-white px-6 py-4 flex flex-col gap-3">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-xs font-medium tracking-[0.14em] uppercase text-[#2A2622] py-1"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
