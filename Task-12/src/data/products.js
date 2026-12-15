export const products = [
  {
    id: 'arc-lamp',
    name: 'Arc Table Lamp',
    category: 'Lighting',
    price: 129,
    description: 'A warm, sculptural glow for slow evenings.',
    image:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=85',
    tone: 'sand',
  },
  {
    id: 'everyday-tote',
    name: 'Everyday Canvas Tote',
    category: 'Accessories',
    price: 38,
    description: 'Room for the little things and everything else.',
    image:
      'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=900&q=85',
    tone: 'sage',
  },
  {
    id: 'stoneware-set',
    name: 'Stoneware Cup Set',
    category: 'Kitchen',
    price: 54,
    description: 'Hand-finished cups made for your daily ritual.',
    image:
      'https://images.unsplash.com/photo-1514228742587-6b1558fCCA3d?auto=format&fit=crop&w=900&q=85',
    tone: 'clay',
  },
  {
    id: 'linen-throw',
    name: 'Soft Linen Throw',
    category: 'Home',
    price: 96,
    description: 'Lightweight texture, woven for year-round comfort.',
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85',
    tone: 'blue',
  },
  {
    id: 'still-water-bottle',
    name: 'Still Water Bottle',
    category: 'Accessories',
    price: 32,
    description: 'A considered companion for days on the move.',
    image:
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=900&q=85',
    tone: 'sage',
  },
  {
    id: 'form-vase',
    name: 'Form Ceramic Vase',
    category: 'Home',
    price: 72,
    description: 'An organic silhouette, lovely with or without stems.',
    image:
      'https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=900&q=85',
    tone: 'clay',
  },
];

export const formatPrice = (price) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(price);
