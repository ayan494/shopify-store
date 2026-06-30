import { Product, Review, FAQ, PurchaseItem, BadgeMeta } from '@/types';

export const PRODUCTS: Product[] = [
  {
    id: 'earbuds',
    name: 'Orenza Aria Earbuds Pro',
    cat: 'Audio',
    icon: 'p-earbuds',
    price: 179,
    was: 219,
    rating: 4.8,
    reviews: 2341,
    stock: 7,
    badges: ['sale', 'best'],
    desc: 'Adaptive noise-cancelling earbuds with 38-hour battery and IP67 luxury finish — engineered for refined acoustics.',
  },
  {
    id: 'watch',
    name: 'Orenza Chronos Smartwatch',
    cat: 'Wearables',
    icon: 'p-watch',
    price: 329,
    was: 389,
    rating: 4.9,
    reviews: 1802,
    stock: 12,
    badges: ['best'],
  },
  {
    id: 'gun',
    name: 'Orenza Vitality Recovery Gun',
    cat: 'Recovery',
    icon: 'p-gun',
    price: 249,
    was: 299,
    rating: 4.7,
    reviews: 986,
    stock: 5,
    badges: ['sale', 'trend'],
    desc: '6-speed percussive recovery, whisper-quiet motor, 4-hour battery — refined performance recovery.',
  },
  {
    id: 'hoodie',
    name: 'Orenza Luxe Compression Hoodie',
    cat: 'Apparel',
    icon: 'p-hoodie',
    price: 98,
    was: null,
    rating: 4.8,
    reviews: 1540,
    stock: 23,
    badges: ['new'],
  },
  {
    id: 'leggings',
    name: 'Orenza Essence Leggings',
    cat: 'Apparel',
    icon: 'p-leggings',
    price: 68,
    was: 84,
    rating: 4.9,
    reviews: 3102,
    stock: 9,
    badges: ['sale', 'best'],
    desc: 'Four-way stretch, squat-proof fabric with a hidden waistband pocket built for long runs and longer lifts.',
  },
  {
    id: 'tee',
    name: 'Orenza Elite Performance Tee',
    cat: 'Apparel',
    icon: 'p-tee',
    price: 58,
    was: null,
    rating: 4.6,
    reviews: 742,
    stock: 31,
    badges: [],
  },
  {
    id: 'gloves',
    name: 'Orenza Grip Training Gloves',
    cat: 'Training',
    icon: 'p-gloves',
    price: 42,
    was: null,
    rating: 4.7,
    reviews: 512,
    stock: 4,
    badges: ['trend'],
  },
  {
    id: 'bottle',
    name: 'Orenza Hydra Water Bottle',
    cat: 'Training',
    icon: 'p-bottle',
    price: 34,
    was: null,
    rating: 4.8,
    reviews: 2890,
    stock: 40,
    badges: ['best'],
  },
];

export const BADGE_META: Record<string, BadgeMeta> = {
  sale: { cls: 'badge-sale', label: 'Sale' },
  new: { cls: 'badge-new', label: 'New' },
  trend: { cls: 'badge-trend', label: '🔥 Trending' },
  best: { cls: 'badge-best', label: 'Best Seller' },
};

export const FREE_SHIP_THRESHOLD = 75;

export const REVIEWS: Review[] = [
  {
    name: 'Maya R.',
    loc: 'Austin, TX',
    rating: 5,
    product: 'Orenza Aria Earbuds Pro',
    text: 'Three marathons in and these haven\'t fallen out once. The case alone has saved my battery anxiety forever.',
  },
  {
    name: 'Devon K.',
    loc: 'Toronto, ON',
    rating: 5,
    product: 'Orenza Chronos Smartwatch',
    text: 'Switched from a big-name brand and honestly the sleep tracking alone was worth it. Looks sharp with a suit too.',
  },
  {
    name: 'Priya N.',
    loc: 'London, UK',
    rating: 4,
    product: 'Orenza Essence Leggings',
    text: 'Squat-tested, dog-walk-tested, plane-ride-tested. Zero see-through moments. Ordering a second pair.',
  },
  {
    name: 'Jordan B.',
    loc: 'Denver, CO',
    rating: 5,
    product: 'Orenza Vitality Recovery Gun',
    text: 'My physio noticed the difference in my calves within two weeks. Quiet enough to use while on a call.',
  },
  {
    name: 'Sofia M.',
    loc: 'Lisbon, PT',
    rating: 5,
    product: 'Orenza Luxe Compression Hoodie',
    text: 'Feels like it costs three times as much. Holds its shape after a dozen washes, which is rare these days.',
  },
  {
    name: 'Liam O.',
    loc: 'Dublin, IE',
    rating: 4,
    product: 'Orenza Grip Training Gloves',
    text: 'Grip is genuinely better on deadlift day. Took a session to break in but now I don\'t lift without them.',
  },
];

export const FAQS: FAQ[] = [
  {
    q: 'How long does shipping take?',
    a: 'Most orders ship within 24 hours and arrive in 2–4 business days domestically. International orders typically take 6–12 business days.',
  },
  {
    q: 'What\'s your return policy?',
    a: 'You have 30 days from delivery to return any unworn, unwashed item for a full refund — no restocking fees, no questions asked.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Yes — we currently ship to 34 countries. Duties and taxes are calculated at checkout so there are no surprises at the door.',
  },
  {
    q: 'Is my payment information secure?',
    a: 'Always. Every transaction runs through a 256-bit encrypted, PCI-compliant checkout, and we never store your full card details.',
  },
  {
    q: 'How do I track my order?',
    a: 'You\'ll get a tracking link by email the moment your order ships. You can also track it anytime from your account dashboard.',
  },
  {
    q: 'Do products come with a warranty?',
    a: 'All Orenza electronics carry a 1-year limited warranty against manufacturing defects. Apparel is covered under our standard 30-day return policy.',
  },
];

export const PURCHASE_FEED: PurchaseItem[] = [
  { name: 'Sarah', city: 'Austin', product: 'Orenza Aria Earbuds Pro' },
  { name: 'Marcus', city: 'Brooklyn', product: 'Orenza Chronos Smartwatch' },
  { name: 'Elena', city: 'Miami', product: 'Orenza Essence Leggings' },
  { name: 'Tom', city: 'Seattle', product: 'Orenza Vitality Recovery Gun' },
  { name: 'Aisha', city: 'Chicago', product: 'Orenza Luxe Compression Hoodie' },
  { name: 'Noah', city: 'Vancouver', product: 'Orenza Grip Training Gloves' },
  { name: 'Lucia', city: 'San Diego', product: 'Orenza Hydra Water Bottle' },
];
