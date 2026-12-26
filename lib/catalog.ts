// Original sample catalogue for this demo. Fictional products and prices,
// written for this project only — not a real shop and nothing is for sale.

export interface Product {
  id: string;
  name: string;
  category: 'audio' | 'power' | 'desk' | 'carry';
  priceUsd: number;
  blurb: string;
  tags: string[];
}

export const PRODUCTS: Product[] = [
  { id: 'p01', name: 'Aurora Buds Lite', category: 'audio', priceUsd: 49, blurb: 'Wireless earbuds with a pocketable charging case and clear call microphones.', tags: ['earbuds', 'wireless', 'calls', 'music', 'budget'] },
  { id: 'p02', name: 'Studio Over-Ear Headphones', category: 'audio', priceUsd: 129, blurb: 'Cushioned over-ear headphones for long listening sessions at a desk.', tags: ['headphones', 'music', 'comfort', 'desk'] },
  { id: 'p03', name: 'Pocket Speaker Mini', category: 'audio', priceUsd: 39, blurb: 'Small Bluetooth speaker for a bedside table or a picnic blanket.', tags: ['speaker', 'bluetooth', 'portable', 'budget'] },
  { id: 'p04', name: 'VoltPack 10000', category: 'power', priceUsd: 29, blurb: '10,000 mAh power bank with USB-C fast charging for one phone refill and a bit more.', tags: ['power bank', 'usb-c', 'charging', 'travel', 'budget'] },
  { id: 'p05', name: 'VoltPack 20000 Pro', category: 'power', priceUsd: 55, blurb: '20,000 mAh power bank that can top up a phone and a tablet on the same trip.', tags: ['power bank', 'usb-c', 'charging', 'travel', 'tablet'] },
  { id: 'p06', name: 'Braided USB-C Cable 2m', category: 'power', priceUsd: 12, blurb: 'Two-metre braided USB-C cable that reaches from a wall socket to a sofa.', tags: ['cable', 'usb-c', 'charging', 'budget'] },
  { id: 'p07', name: 'Ergo Laptop Stand', category: 'desk', priceUsd: 45, blurb: 'Folding aluminium stand that raises a laptop screen to eye level.', tags: ['laptop', 'stand', 'ergonomic', 'desk', 'work'] },
  { id: 'p08', name: 'QuietKeys Mechanical Keyboard', category: 'desk', priceUsd: 89, blurb: 'Compact mechanical keyboard with soft switches for shared rooms.', tags: ['keyboard', 'typing', 'desk', 'work', 'quiet'] },
  { id: 'p09', name: 'GlowDesk Lamp', category: 'desk', priceUsd: 34, blurb: 'Dimmable desk lamp with warm-to-cool light for evening work.', tags: ['lamp', 'light', 'desk', 'budget'] },
  { id: 'p10', name: 'Everyday Tech Pouch', category: 'carry', priceUsd: 24, blurb: 'Zip pouch that keeps cables, chargers and earbuds in one place in a bag.', tags: ['pouch', 'organiser', 'travel', 'cables', 'budget'] },
  { id: 'p11', name: 'Slim Laptop Sleeve 14', category: 'carry', priceUsd: 38, blurb: 'Padded sleeve for a 14-inch laptop with a front pocket for a charger.', tags: ['laptop', 'sleeve', 'travel', 'protection'] },
  { id: 'p12', name: 'Trail Daypack 18L', category: 'carry', priceUsd: 72, blurb: '18-litre daypack with a padded laptop section and a rain cover.', tags: ['backpack', 'travel', 'laptop', 'rain'] },
];

export interface SearchFilters {
  query?: string;
  category?: Product['category'];
  maxPriceUsd?: number;
}

/** Read-only catalogue search used by the MCP tool and the page. */
export function searchProducts(filters: SearchFilters = {}): Product[] {
  const words = (filters.query ?? '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean);
  return PRODUCTS.filter((product) => {
    if (filters.category && product.category !== filters.category) return false;
    if (filters.maxPriceUsd !== undefined && product.priceUsd > filters.maxPriceUsd) return false;
    if (words.length === 0) return true;
    const haystack = `${product.name} ${product.category} ${product.blurb} ${product.tags.join(' ')}`.toLowerCase();
    return words.some((word) => haystack.includes(word));
  });
}
