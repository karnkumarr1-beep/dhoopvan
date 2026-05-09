// src/lib/products.ts
export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice: number;
  description: string;
  longDescription: string;
  ingredients: string[];
  benefits: string[];
  usage: string[];
  weight: string;
  sticks: string;
  burnTime: string;
  color: string;
  accentColor: string;
  emoji: string;
  badge?: string;
  inStock: boolean;
  rating: number;
  reviews: number;
}

export const products: Product[] = [
  {
    id: 'rose',
    name: 'Rose Sambrani',
    subtitle: 'Prem ki Khushbu',
    price: 149,
    originalPrice: 199,
    description: 'Pure rose petals & natural resin — a fragrance of divine love',
    longDescription: 'Crafted from handpicked Damask rose petals blended with ancient sambrani resin, this cup dhoop carries the essence of devotion. Each cup burns for 45 minutes, filling your space with the soft, romantic aura of fresh roses — perfect for morning puja and meditation.',
    ingredients: ['Damask Rose Petals', 'Sambrani Resin', 'Sandalwood Powder', 'Pure Ghee', 'Natural Binding Agents'],
    benefits: ['Reduces stress and anxiety', 'Enhances love & positivity', 'Purifies surrounding energy', 'Aids in deep meditation', 'Natural mood elevator'],
    usage: ['Place cup on a heat-resistant holder', 'Light the edge of the cup', 'Let it self-ignite fully', 'Enjoy 45 minutes of fragrance', 'Never leave unattended'],
    weight: '50g (8 cups)',
    sticks: '8 cups',
    burnTime: '45 mins/cup',
    color: '#8B1A4A',
    accentColor: '#D4708A',
    emoji: '🌹',
    badge: 'Bestseller',
    inStock: true,
    rating: 4.9,
    reviews: 847,
  },
  {
    id: 'mogra',
    name: 'Mogra Sambrani',
    subtitle: 'Pavitrata ki Sugandh',
    price: 149,
    originalPrice: 199,
    description: 'Pure jasmine essence — the fragrance of purity and peace',
    longDescription: 'Mogra (Jasmine) has been used in Indian temples for centuries. Our Mogra Sambrani captures the intoxicating scent of night-blooming jasmine blended with sacred resins. The fragrance awakens clarity of mind and deep peace — ideal for evening meditation and prayers.',
    ingredients: ['Mogra (Jasmine) Flowers', 'Loban Resin', 'Vetiver Root', 'Natural Charcoal', 'Herbal Binders'],
    benefits: ['Calms the mind instantly', 'Enhances spiritual awareness', 'Natural stress relief', 'Promotes restful sleep', 'Clears negative energy'],
    usage: ['Place cup on a heat-resistant holder', 'Light the edge of the cup', 'Let it self-ignite fully', 'Enjoy 45 minutes of fragrance', 'Never leave unattended'],
    weight: '50g (8 cups)',
    sticks: '8 cups',
    burnTime: '45 mins/cup',
    color: '#1C3A2D',
    accentColor: '#4A8C66',
    emoji: '🌸',
    badge: 'Pure & Natural',
    inStock: true,
    rating: 4.8,
    reviews: 623,
  },
  {
    id: 'guggal',
    name: 'Guggal Sambrani',
    subtitle: 'Shuddhikaran ki Shakti',
    price: 169,
    originalPrice: 229,
    description: 'Sacred Guggal resin — the ancient purifier of spaces and souls',
    longDescription: 'Guggal (Commiphora wightii) is the most sacred resin in Hindu and Ayurvedic traditions, used for thousands of years in havans and pujas for deep purification. Our pure Guggal Sambrani is made from authentic Indian Guggal resin with no synthetic additives. This is the most powerful spiritual cleanser in our collection.',
    ingredients: ['Pure Indian Guggal Resin', 'Camphor', 'Cow Dung Ash', 'Sacred Herbs', 'Marigold Petals'],
    benefits: ['Deep space purification', 'Removes negative energies', 'Antibacterial properties', 'Sacred havan fragrance', 'Mental clarity and focus'],
    usage: ['Place cup on a heat-resistant holder', 'Light the edge of the cup', 'Let it self-ignite fully', 'Enjoy 45 minutes of fragrance', 'Never leave unattended'],
    weight: '60g (8 cups)',
    sticks: '8 cups',
    burnTime: '50 mins/cup',
    color: '#5C3D22',
    accentColor: '#C9A84C',
    emoji: '🔥',
    badge: 'Most Sacred',
    inStock: true,
    rating: 4.9,
    reviews: 1204,
  },
  {
    id: 'loban',
    name: 'Loban Sambrani',
    subtitle: 'Raksha aur Shanti',
    price: 159,
    originalPrice: 209,
    description: 'Benzoin resin — the protector, the healer, the ancient guardian',
    longDescription: 'Loban (Benzoin/Styrax) has been burned in sacred spaces across Asia and the Middle East for millennia. Known for its protective and healing properties, our Loban Sambrani creates a warm, sweet-balsamic smoke that is said to ward off negative energies and invite divine blessings into the home.',
    ingredients: ['Pure Loban (Benzoin) Resin', 'Frankincense', 'Sweet Basil', 'Neem Powder', 'Natural Resins'],
    benefits: ['Powerful protection shield', 'Heals emotional wounds', 'Aids respiratory health', 'Creates sacred atmosphere', 'Ancient wisdom fragrance'],
    usage: ['Place cup on a heat-resistant holder', 'Light the edge of the cup', 'Let it self-ignite fully', 'Enjoy 45 minutes of fragrance', 'Never leave unattended'],
    weight: '55g (8 cups)',
    sticks: '8 cups',
    burnTime: '45 mins/cup',
    color: '#2C3E50',
    accentColor: '#7F8C8D',
    emoji: '✨',
    inStock: true,
    rating: 4.7,
    reviews: 512,
  },
  {
    id: 'sandal',
    name: 'Sandal Sambrani',
    subtitle: 'Shanti aur Gyaan',
    price: 199,
    originalPrice: 279,
    description: 'Mysore sandalwood — the crown jewel of Indian sacred fragrances',
    longDescription: 'The most prized fragrance in all of Indian spirituality — Mysore Sandalwood. Our Sandal Sambrani uses authentic sandalwood powder sourced from Karnataka, blended with rare Kashmiri saffron and aged Sambrani resin. This is a truly luxurious and deeply sacred experience, beloved by yogis and devotees alike.',
    ingredients: ['Mysore Sandalwood Powder', 'Kashmir Saffron', 'Aged Sambrani Resin', 'Vetiver', 'Rose Attar'],
    benefits: ['Supreme mental clarity', 'Deepest meditation aid', 'Anti-inflammatory properties', 'Divine connection enhancer', 'Luxury & sacred combined'],
    usage: ['Place cup on a heat-resistant holder', 'Light the edge of the cup', 'Let it self-ignite fully', 'Enjoy 50 minutes of fragrance', 'Never leave unattended'],
    weight: '60g (8 cups)',
    sticks: '8 cups',
    burnTime: '50 mins/cup',
    color: '#6B4423',
    accentColor: '#D4A853',
    emoji: '🌿',
    badge: 'Premium',
    inStock: true,
    rating: 5.0,
    reviews: 389,
  },
];

export const getProductById = (id: string) => products.find(p => p.id === id);
