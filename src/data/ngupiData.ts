export type DrinkCategory =
  | 'all'
  | 'signatures'
  | 'kopi-susu'
  | 'mocktails'
  | 'non-kopi'
  | 'bites';

export interface DrinkItem {
  id: string;
  name: string;
  category: Exclude<DrinkCategory, 'all'>;
  categoryLabel: string;
  price: number;
  tagline: string;
  notes: string[];
  visualStyle:
    | 'kopi-susu'
    | 'gula-aren'
    | 'butter-cinnamon'
    | 'matcha-berry'
    | 'citrus-blue'
    | 'oat-matcha'
    | 'americano'
    | 'croissant'
    | 'butter-toast';
  badge?: string;
  supportsHot: boolean;
  isFood?: boolean;
}

export interface StoreOutlet {
  id: string;
  name: string;
  area: string;
  address: string;
  hours: string;
  prepMinutes: string;
  vibeFeatures: string[];
}

export const STORE_OUTLETS: StoreOutlet[] = [
  {
    id: 'kemang',
    name: 'Ngupi Kemang Raya',
    area: 'Jakarta Selatan',
    address: 'Jl. Kemang Raya No. 48, Bangka',
    hours: '07:00 – 22:00',
    prepMinutes: '8–10 mins',
    vibeFeatures: ['Quiet Solo Corner', 'Outdoor Patio', 'Power Outlets'],
  },
  {
    id: 'senopati',
    name: 'Ngupi Senopati',
    area: 'Jakarta Selatan',
    address: 'Jl. Suryo No. 19, Kebayoran Baru',
    hours: '07:00 – 23:00',
    prepMinutes: '10–12 mins',
    vibeFeatures: ['Communal Long Table', 'Fast Wi-Fi', 'Acoustic Friendly'],
  },
  {
    id: 'tebet',
    name: 'Ngupi Tebet Timur',
    area: 'Jakarta Selatan',
    address: 'Jl. Tebet Timur Dalam II No. 12',
    hours: '08:00 – 22:00',
    prepMinutes: '7–9 mins',
    vibeFeatures: ['Study & Work Spots', 'Wheelchair Access', 'Cozy Booths'],
  },
  {
    id: 'bintaro',
    name: 'Ngupi Bintaro Sektor 9',
    area: 'Tangerang Selatan',
    address: 'Jl. Maleo Raya Blok JA-1, Bintaro',
    hours: '07:30 – 22:00',
    prepMinutes: '8–10 mins',
    vibeFeatures: ['Pet-Friendly Terrace', 'Board Games', 'Bright Sunlight'],
  },
];

export const MENU_DRINKS: DrinkItem[] = [
  {
    id: 'ngupi-susu-klasik',
    name: 'Ngupi Susu Klasik',
    category: 'signatures',
    categoryLabel: 'Ngupi Signature',
    price: 24000,
    tagline:
      'House blend espresso lembut dengan susu segar dan manis tipis yang ramah di lidah setiap hari.',
    notes: ['100% Arabica', 'Fresh Milk', 'Balanced Sweet'],
    visualStyle: 'kopi-susu',
    badge: 'Best Seller',
    supportsHot: true,
  },
  {
    id: 'kopi-susu-santai',
    name: 'Kopi Susu Gula Aren',
    category: 'kopi-susu',
    categoryLabel: 'Kopi Susu',
    price: 26000,
    tagline:
      'Espresso double ristretto bertemu karamel gula aren organik dan susu dingin yang silky.',
    notes: ['Organic Aren', 'Double Ristretto', 'Creamy'],
    visualStyle: 'gula-aren',
    badge: 'Crowd Favorite',
    supportsHot: true,
  },
  {
    id: 'buttery-cinnamon-latte',
    name: 'Buttery Cinnamon Espresso',
    category: 'signatures',
    categoryLabel: 'Ngupi Signature',
    price: 29000,
    tagline:
      'Espresso dingin berlapis salted butter foam gurih dengan sentuhan kayu manis hangat.',
    notes: ['Butter Foam', 'Cinnamon', 'Rich Espresso'],
    visualStyle: 'butter-cinnamon',
    badge: 'Seasonal Pick',
    supportsHot: false,
  },
  {
    id: 'citrus-blue-tonic',
    name: 'Citrus Breeze Espresso',
    category: 'mocktails',
    categoryLabel: 'Coffee Mocktail',
    price: 28000,
    tagline:
      'Kesegaran jeruk manis, daun mint, dan sparkling tonic yang dipadukan espresso ringan.',
    notes: ['Orange Zest', 'Fresh Mint', 'Sparkling'],
    visualStyle: 'citrus-blue',
    supportsHot: false,
  },
  {
    id: 'iced-cloud-americano',
    name: 'Honey Cloud Americano',
    category: 'kopi-susu',
    categoryLabel: 'Espresso',
    price: 22000,
    tagline:
      'Espresso single-origin berkarakter cokelat kacang dengan madu hutan tipis dan air dingin.',
    notes: ['Single Origin', 'Wild Honey', 'Crisp Finish'],
    visualStyle: 'americano',
    supportsHot: true,
  },
  {
    id: 'matcha-berry-cloud',
    name: 'Matcha Berry Latte',
    category: 'non-kopi',
    categoryLabel: 'Non-Coffee',
    price: 29000,
    tagline:
      'Tiga lapis ceria: matcha Uji, susu segar dingin, dan puree stroberi buatan sendiri.',
    notes: ['Uji Matcha', 'Strawberry Puree', 'Fresh Milk'],
    visualStyle: 'matcha-berry',
    badge: 'Non-Coffee Hit',
    supportsHot: false,
  },
  {
    id: 'just-one-more-matcha',
    name: 'Oat Matcha Cloud',
    category: 'non-kopi',
    categoryLabel: 'Non-Coffee',
    price: 28000,
    tagline:
      'Matcha lembut dengan oat milk gurih dan whipped cream ringan di atasnya.',
    notes: ['Ceremonial Matcha', 'Oat Milk', 'Light Cream'],
    visualStyle: 'oat-matcha',
    supportsHot: true,
  },
  {
    id: 'butter-croissant',
    name: 'Warm Butter Croissant',
    category: 'bites',
    categoryLabel: 'Pastries & Bites',
    price: 24000,
    tagline:
      'Lapisan pastry renyah dengan aroma butter Perancis yang hangat—teman pas untuk kopi pagimu.',
    notes: ['Baked Fresh', 'French Butter', 'Flaky'],
    visualStyle: 'croissant',
    supportsHot: false,
    isFood: true,
  },
  {
    id: 'kaya-butter-toast',
    name: 'Crispy Butter Sugar Toast',
    category: 'bites',
    categoryLabel: 'Pastries & Bites',
    price: 22000,
    tagline:
      'Roti panggang tebal dengan olesan butter karamel dan taburan gula tipis yang renyah.',
    notes: ['Thick Brioche', 'Salted Butter', 'Caramelized'],
    visualStyle: 'butter-toast',
    supportsHot: false,
    isFood: true,
  },
];
