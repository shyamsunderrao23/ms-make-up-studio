import { useState } from 'react';
import { PORTFOLIO_ITEMS, PRODUCTS, SERVICE_BANNERS } from '../data/studioData';

export function BookingModal({ open, initialTopic, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(initialTopic || 'Bridal & Studio Makeup');
  const [date, setDate] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FBF8F3] text-[#111111] w-full max-w-lg rounded-2xl p-6 sm:p-8 shadow-2xl relative border border-[#E6DDD1]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close booking dialog"
          className="absolute top-5 right-5 text-sm text-[#6E675F] hover:text-[#111111] cursor-pointer"
        >
          ✕
        </button>

        <p className="text-[10px] uppercase tracking-[0.2em] text-[#7A7168]">
          MS MAKEUP STUDIO AND ACADEMY · Nizampet, Hyderabad 500090
        </p>
        <h3 className="font-serif-display text-2xl sm:text-3xl mt-1">
          {submitted ? 'Request Received' : 'Book a Session or Enroll'}
        </h3>

        {submitted ? (
          <div className="mt-5 space-y-4">
            <p className="text-sm text-[#4A443E] leading-relaxed">
              Thank you, <span className="font-semibold">{name}</span>. Our studio coordinator will reach out on{' '}
              <span className="font-semibold">{phone}</span> regarding{' '}
              <span className="font-semibold">{interest}</span>.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="w-full bg-[#111111] text-[#FBF8F3] py-3 text-xs uppercase tracking-[0.16em] rounded-lg hover:bg-black/85 transition-colors cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#6E675F] mb-1.5">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full border border-[#D8CFC3] bg-white/70 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111111]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#6E675F] mb-1.5">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="9652440024"
                  className="w-full border border-[#D8CFC3] bg-white/70 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111111]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.14em] text-[#6E675F] mb-1.5">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full border border-[#D8CFC3] bg-white/70 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111111]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.14em] text-[#6E675F] mb-1.5">
                Service or Academy Course
              </label>
              <select
                value={interest}
                onChange={(e) => setInterest(e.target.value)}
                className="w-full border border-[#D8CFC3] bg-white/70 rounded-lg px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#111111]"
              >
                <option>Bridal &amp; Studio Makeup</option>
                <option>Glamour Touch Party Styling</option>
                <option>12-Week Certified Makeup Mastery</option>
                <option>4-Week Pro Bridal Artistry Course</option>
                <option>Self-Grooming Weekend Workshop</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-[#111111] text-[#FBF8F3] py-3 text-xs uppercase tracking-[0.18em] rounded-lg hover:bg-black/85 transition-colors cursor-pointer"
            >
              Confirm Request
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function CartDrawer({ open, items, onClose, onUpdateQty, onClear }) {
  if (!open) return null;

  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end">
      <div className="bg-[#FBF8F3] text-[#111111] w-full max-w-md h-full flex flex-col justify-between p-6 shadow-2xl border-l border-[#E6DDD1]">
        <div>
          <div className="flex items-center justify-between border-b border-[#E6DDD1] pb-4">
            <h3 className="font-serif-display text-2xl">Your Studio Bag</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close bag"
              className="text-sm text-[#6E675F] hover:text-[#111111] cursor-pointer"
            >
              ✕
            </button>
          </div>

          {items.length === 0 ? (
            <p className="text-sm text-[#6E675F] mt-10 text-center">
              Your beauty bag is currently empty. Add products from our collection to get started.
            </p>
          ) : (
            <div className="mt-5 space-y-4 max-h-[62vh] overflow-y-auto pr-1">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 border-b border-[#EFE8DD] pb-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 rounded-lg object-cover bg-[#EFE8DD]"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-serif-display text-base truncate">{item.name}</h4>
                    <p className="text-xs text-[#6E675F]">${item.price.toFixed(2)}</p>
                  </div>
                  <div className="flex items-center gap-2 border border-[#D8CFC3] rounded-full px-2.5 py-1 text-xs">
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, -1)}
                      className="px-1 hover:opacity-60 cursor-pointer"
                    >
                      -
                    </button>
                    <span>{item.qty}</span>
                    <button
                      type="button"
                      onClick={() => onUpdateQty(item.id, 1)}
                      className="px-1 hover:opacity-60 cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-[#E6DDD1] pt-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#6E675F]">Estimated Total</span>
              <span className="font-serif-display text-xl">${total.toFixed(2)}</span>
            </div>
            <button
              type="button"
              onClick={() => {
                onClear();
                onClose();
              }}
              className="w-full bg-[#111111] text-[#FBF8F3] py-3 text-xs uppercase tracking-[0.18em] rounded-lg hover:bg-black/85 transition-colors cursor-pointer"
            >
              Reserve Studio Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export function DetailModal({ detail, onClose, onBook }) {
  if (!detail) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-[#FBF8F3] text-[#111111] w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-[#E6DDD1]">
        <div className="relative h-64 sm:h-80 bg-[#1B1917]">
          <img src={detail.image} alt={detail.title} className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close detail preview"
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/55 text-white flex items-center justify-center hover:bg-black cursor-pointer"
          >
            ✕
          </button>
        </div>
        <div className="p-6 sm:p-8">
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#7A7168]">
            {detail.category || detail.subtitle || detail.tag}
          </p>
          <h3 className="font-serif-display text-2xl sm:text-3xl mt-1.5">{detail.title}</h3>
          {detail.duration && (
            <p className="text-xs font-medium text-[#8B6B4F] mt-1">{detail.duration}</p>
          )}
          <p className="text-sm text-[#4D4740] leading-relaxed mt-3">
            {detail.description || detail.excerpt}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                onClose();
                onBook(detail.title);
              }}
              className="bg-[#111111] text-[#FBF8F3] px-6 py-2.5 text-xs uppercase tracking-[0.16em] rounded-lg hover:bg-black/85 transition-colors cursor-pointer"
            >
              Inquire / Book Now
            </button>
            <button
              type="button"
              onClick={onClose}
              className="border border-[#CFC5B8] px-6 py-2.5 text-xs uppercase tracking-[0.16em] rounded-lg hover:border-[#111111] transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SearchModal({ open, onClose, onSelectItem }) {
  const [query, setQuery] = useState('');
  if (!open) return null;

  const q = query.trim().toLowerCase();
  const entries = [
    ...SERVICE_BANNERS.map((s) => ({ ...s, kind: 'Service / Academy', section: '#services' })),
    ...PRODUCTS.map((p) => ({ ...p, title: p.name, kind: 'Product', section: '#products' })),
    ...PORTFOLIO_ITEMS.map((i) => ({ ...i, kind: 'Portfolio', section: '#portfolio' })),
  ].filter((item) => !q || item.title.toLowerCase().includes(q) || item.kind.toLowerCase().includes(q));

  return (
    <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-start justify-center pt-20 p-4">
      <div className="bg-[#FBF8F3] text-[#111111] w-full max-w-xl rounded-2xl p-6 shadow-2xl border border-[#E6DDD1]">
        <div className="flex items-center gap-3 border-b border-[#E1D8CC] pb-3">
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search bridal makeup, academy courses, products..."
            className="w-full bg-transparent text-sm focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="text-xs uppercase tracking-[0.14em] text-[#6E675F] hover:text-[#111111] cursor-pointer"
          >
            Close
          </button>
        </div>

        <div className="mt-4 max-h-72 overflow-y-auto divide-y divide-[#EFE8DD]">
          {entries.slice(0, 8).map((entry) => (
            <a
              key={`${entry.kind}-${entry.id}`}
              href={entry.section}
              onClick={() => {
                onSelectItem(entry);
                onClose();
              }}
              className="flex items-center justify-between py-3 hover:bg-[#F4EDE3] px-2 rounded-lg transition-colors"
            >
              <div>
                <p className="font-serif-display text-base">{entry.title}</p>
                <p className="text-[10px] uppercase tracking-[0.14em] text-[#7A7168]">{entry.kind}</p>
              </div>
              <span className="text-xs text-[#6E675F]">→</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
