import { useState } from 'react';
import FooterSection from './components/FooterSection';
import HeroSection from './components/HeroSection';
import MakeupShowcaseSection from './components/MakeupShowcaseSection';
import Navbar from './components/Navbar';
import PortfolioSection from './components/PortfolioSection';
import ProductsSection from './components/ProductsSection';
import ServiceBanners from './components/ServiceBanners';
import StorySection from './components/StorySection';
import { BookingModal, CartDrawer, DetailModal, SearchModal } from './components/StudioModals';
import TestimonialsSection from './components/TestimonialsSection';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingTopic, setBookingTopic] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDetail, setActiveDetail] = useState(null);
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    window.setTimeout(() => setToast(''), 2400);
  };

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`Added "${product.name}" to your studio bag`);
  };

  const handleUpdateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const handleOpenBooking = (topic = '') => {
    setBookingTopic(topic);
    setBookingOpen(true);
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="min-h-screen bg-[#FCF5EB] text-[#111111]">
      <Navbar
        cartCount={totalCount}
        onOpenCart={() => setCartOpen(true)}
        onOpenBooking={() => handleOpenBooking()}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main>
        <HeroSection />
        <ServiceBanners onSelectService={(service) => setActiveDetail(service)} />
        <StorySection />
        <ProductsSection onAddToCart={handleAddToCart} />
        <MakeupShowcaseSection onSelectMakeup={(look) => setActiveDetail(look)} />
        <PortfolioSection onSelectPortfolio={(item) => setActiveDetail(item)} />
        <TestimonialsSection />
      </main>

      <FooterSection />

      {/* Modals & Drawers */}
      <BookingModal
        open={bookingOpen}
        initialTopic={bookingTopic}
        onClose={() => setBookingOpen(false)}
      />
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onClear={() => {
          setCartItems([]);
          showToast('Studio order request reserved! We will contact you shortly.');
        }}
      />
      <DetailModal
        detail={activeDetail}
        onClose={() => setActiveDetail(null)}
        onBook={(topic) => handleOpenBooking(topic)}
      />
      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectItem={(item) => {
          if (item.kind !== 'Product') setActiveDetail(item);
        }}
      />

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#111111] text-[#FBF8F3] text-xs tracking-wide px-5 py-3 rounded-full shadow-lg">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;
