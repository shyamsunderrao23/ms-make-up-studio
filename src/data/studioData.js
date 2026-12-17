export const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'CATEGORIES', href: '#services' },
  { label: 'SHOP', href: '#products' },
  { label: 'PORTFOLIO', href: '#portfolio' },
  { label: 'RESOURCES', href: '#testimonials', hasDropdown: true },
  { label: 'CONTACT', href: '#contact' },
];

export const RESOURCE_LINKS = [
  { label: 'Portfolio Gallery', href: '#portfolio' },
  { label: 'Studio Services', href: '#services' },
  { label: 'Clients Review', href: '#testimonials' },
  { label: 'Book Consultation', action: 'booking' },
];

export const SERVICE_BANNERS = [
  {
    id: 'skin-care',
    title: 'Skin Care',
    subtitle: 'Hydra-Glow Bridal Prep & Botanical Facials',
    duration: '60 – 90 Min Studio Ritual',
    ctaLabel: 'SHOP NOW',
    arch: 'top',
    description:
      'Glass-skin prep, lymphatic sculpting, and barrier-hydrating treatments designed by MS MAKEUP STUDIO AND ACADEMY specialists for a luminous base.',
    image: '/images/svc-skincare.jpg',
    fallbackColor: 'from-stone-200 to-stone-300',
  },
  {
    id: 'hair-care',
    title: 'Hair Care',
    subtitle: 'Bridal Updos, Blowouts & Keratin Spa',
    duration: '45 – 120 Min Salon Session',
    ctaLabel: 'SHOP NOW',
    arch: 'bottom',
    description:
      'Editorial waves, traditional floral bridal buns, silky blowouts, and restorative scalp therapy at MS MAKEUP STUDIO AND ACADEMY.',
    image: '/images/svc-haircare.jpg',
    fallbackColor: 'from-amber-50 to-stone-200',
  },
  {
    id: 'fragrance',
    title: 'Fragrance',
    subtitle: 'Signature Studio Scents & Bridal Mists',
    duration: 'Curated Studio Collection',
    ctaLabel: 'SHOP NOW',
    arch: 'top',
    description:
      'Delicate floral, warm amber, and long-wear botanical hair & body mists crafted to complete your MS MAKEUP STUDIO AND ACADEMY look.',
    image: '/images/svc-fragrance.jpg',
    fallbackColor: 'from-neutral-100 to-stone-200',
  },
  {
    id: 'makeup',
    title: 'Makeup',
    subtitle: 'HD Bridal, Party & Editorial Artistry',
    duration: '90 – 150 Min Studio Service',
    ctaLabel: 'SHOP NOW',
    arch: 'bottom',
    description:
      'Custom-blended HD & airbrush bridal, engagement, and red-carpet makeup tailored to your undertones and lighting.',
    image: '/images/svc-makeup.jpg',
    fallbackColor: 'from-stone-100 to-stone-200',
  },
];

export const PRODUCTS = [
  {
    id: 'precision-liquid-eyeliner',
    name: 'Precision Liquid Eyeliner',
    price: 72.0,
    category: 'EYE SHADOW',
    description: 'Clean botanical eye primer & liner balm formulated for smudge-proof editorial definition.',
    image: '/images/best-1.jpg',
  },
  {
    id: 'enchanted-garden',
    name: 'Enchanted Garden',
    price: 85.0,
    category: 'BODY CREAM',
    description: 'Concentrated botanical body & skin elixir infused with natural rosehip and sweet almond oil.',
    image: '/images/best-2.jpg',
  },
  {
    id: 'floral-eau-de-parfum',
    name: 'Floral Eau de Parfum',
    price: 110.0,
    category: 'LONG LASTING',
    description: 'Signature frosted-glass floral eau de parfum with white jasmine, iris, and warm sandalwood.',
    image: '/images/best-3.jpg',
  },
  {
    id: 'hair-growth-serum',
    name: 'Hair Growth Serum',
    price: 60.0,
    category: 'SMOOTH HAIR',
    description: 'Dual-step deep nourishment scalp & hair care duo crafted for glossy studio-ready hair.',
    image: '/images/best-4.jpg',
  },
];

export const EXTRA_PRODUCTS = [
  {
    id: 'matte-lipstick',
    name: 'Matte Lipstick',
    price: 24.0,
    category: 'VELVET LIP',
    description: 'Richly pigmented, weightless velvet-matte lipstick infused with botanical oils for all-day studio wear.',
    image: '/images/prod-lipstick.jpg',
  },
  {
    id: 'makeup-eyeshadow',
    name: 'Makeup Eyeshadow',
    price: 42.0,
    category: 'PRO PALETTE',
    description: '18 ultra-blendable rose, bronze, and editorial shimmer shades curated by MS MAKEUP STUDIO AND ACADEMY artists.',
    image: '/images/prod-eyeshadow.jpg',
  },
  {
    id: 'velvet-foundation',
    name: 'Velvet Foundation',
    price: 38.0,
    category: 'HD COMPLEXION',
    description: 'Breathable second-skin liquid foundation with soft-focus luminosity designed for bridal and camera work.',
    image: '/images/prod-foundation.jpg',
  },
  {
    id: 'satin-lip-set',
    name: 'Satin Lip Set',
    price: 54.0,
    category: 'STUDIO KIT',
    description: 'Curated quartet of signature crimson, rosewood, and berry satin lipsticks for every skin undertone.',
    image: '/images/prod-lipset.jpg',
  },
];

export const BRAND_PARTNERS = [
  { name: 'Harmony', icon: 'spark' },
  { name: 'Glamour', icon: 'diamond' },
  { name: 'LuxeSkin', icon: 'flower' },
  { name: 'Artistry', icon: 'crown' },
  { name: 'Radiance', icon: 'sun' },
  { name: 'Velvet', icon: 'heart' },
];

export const PORTFOLIO_ITEMS = [
  {
    id: 'beauty-canvas',
    category: 'EDITORIAL ARTISTRY',
    filterGroup: 'Editorial',
    title: 'Beauty Canvas Collection',
    image: '/images/port-canvas.jpg',
    description: 'Avant-garde luminous skin and UV pigment storytelling created by our senior MS MAKEUP STUDIO AND ACADEMY artists.',
  },
  {
    id: 'glamour-portfolio',
    category: 'STUDIO DUO',
    filterGroup: 'Bridal',
    title: 'Glamour Artistry Portfolio',
    image: '/images/port-glamour.jpg',
    description: 'High-contrast color blocking and twin editorial styling for seasonal beauty campaign shoots.',
  },
  {
    id: 'creative-beauty',
    category: 'RUNWAY LOOKS',
    filterGroup: 'Editorial',
    title: 'Creative Beauty Showcase',
    image: '/images/port-creative.jpg',
    description: 'Vibrant violet and gold graphic eye artistry paired with glass-finish berry lips.',
  },
  {
    id: 'artistic-vision',
    category: 'ACADEMY SHOWCASE',
    filterGroup: 'Academy',
    title: 'Artistic Vision Showcase',
    image: '/images/port-vision.jpg',
    description: 'Botanical couture styling and sculpted editorial complexion from our graduating mastery batch.',
  },
  {
    id: 'floral-bridal-glow',
    category: 'BRIDAL ARTISTRY',
    filterGroup: 'Bridal',
    title: 'Royal Floral Bridal Look',
    image: '/images/hero-left-model.jpg',
    description: 'Soft sculpted matte complexion paired with bold crimson velvet lips and fresh floral hair styling.',
  },
  {
    id: 'crimson-editorial-profile',
    category: 'FASHION SHOOT',
    filterGroup: 'Editorial',
    title: 'Sculpted Crimson Glam',
    image: '/images/banner-mastery.jpg',
    description: 'Luminous glass-skin cheekbone highlight paired with statement red brows and satin matte lips.',
  },
  {
    id: 'soft-bridal-prep',
    category: 'BRIDAL STUDIO',
    filterGroup: 'Bridal',
    title: 'Dewy Bridal Finish',
    image: '/images/story-makeup-1.jpg',
    description: 'Weightless bridal glow and custom soft-pink blush application in our sunlit studio suite.',
  },
  {
    id: 'neon-runway-batch',
    category: 'ACADEMY PORTFOLIO',
    filterGroup: 'Academy',
    title: 'Neon Runway Illumination',
    image: '/images/look-2.jpg',
    description: 'Studio lighting and chromatic pigment mastery created during our advanced pro academy workshop.',
  },
];

export const JOURNAL_ARTICLES = [
  {
    id: 'glow-getter',
    tag: 'TECHNIQUE · 5 MIN READ',
    title: 'Glow getter in makeup mastery',
    excerpt:
      'Inside the MS MAKEUP STUDIO AND ACADEMY brush techniques for seamless liner precision, custom lash placement, and camera-ready radiance.',
    image: '/images/journal-1.jpg',
  },
  {
    id: 'face-forward',
    tag: 'ACADEMY · 4 MIN READ',
    title: 'Face forward the art of makeup',
    excerpt:
      'How our certified academy mentors train aspiring artists to balance skin prep, undertone matching, and timeless editorial structure.',
    image: '/images/journal-2.jpg',
  },
];

export const LOOKBOOK_STRIP = [
  { id: 'look-1', alt: 'Magenta editorial studio portrait', image: '/images/look-1.jpg' },
  { id: 'look-2', alt: 'Neon crimson high-fashion beauty', image: '/images/look-2.jpg' },
  { id: 'look-3', alt: 'Academy blush application session', image: '/images/look-3.jpg' },
  { id: 'look-4', alt: 'Floral bridal glamour portrait', image: '/images/hero-left-model.jpg' },
];
