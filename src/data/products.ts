import shopHeroImg from '@/src/assets/images/shop_storefront_hero_1797302783195.jpg';
import vivoV70Img from '@/src/assets/images/flagship_vivo_v70_1797302781973.jpg';
import samsungS25Img from '@/src/assets/images/flagship_samsung_s25_1797302782456.jpg';
import oppoFindX8Img from '@/src/assets/images/flagship_oppo_findx8_1797302782386.jpg';
import accessoriesBundleImg from '@/src/assets/images/accessories_audio_bundle_1797302782647.jpg';
import repairLabImg from '@/src/assets/images/repair_lab_service_1797302783516.jpg';

export type CategoryId =
  | 'all'
  | 'vivo'
  | 'samsung'
  | 'oppo'
  | 'realme'
  | 'redmi'
  | 'motorola'
  | 'accessories'
  | 'services';

export type CameraStyle = 'circular' | 'quad' | 'pill' | 'dual';

export interface ProductModel3DConfig {
  chassisHex: string;
  backHex: string;
  accentHex: string;
  screenTopHex: string;
  screenBottomHex: string;
  cameraStyle: CameraStyle;
  finishLabel: string;
  tagline: string;
}

export interface Product {
  id: string;
  brand: string;
  category: Exclude<CategoryId, 'all'>;
  name: string;
  price: number;
  mrp: number;
  rating: string;
  reviews: string;
  image: string;
  bullets: string[];
  desc: string;
  specs: [string, string][];
  model3d: ProductModel3DConfig;
}

export const STORE_INFO = {
  name: 'New Manish Mobile',
  phoneDisplay: '+91 86810 92228',
  phoneRaw: '918681092228',
  address: 'New Sabji Mandi, Kashipur, Uttarakhand 244713',
  shortAddress: 'New Sabji Mandi, Kashipur',
  rating: '4.5',
  heroBanner: shopHeroImg,
};

function makeDeviceArtwork(
  brand: string,
  model: string,
  bodyTop: string,
  bodyBottom: string,
  screenTop: string,
  screenBottom: string,
  cameraStyle: CameraStyle = 'pill',
): string {
  const camModule =
    cameraStyle === 'circular'
      ? `<circle cx="56" cy="52" r="24" fill="#0f172a" stroke="#94a3b8" stroke-width="2"/>
         <circle cx="48" cy="46" r="6" fill="#020617" stroke="#64748b" stroke-width="1.5"/>
         <circle cx="64" cy="46" r="6" fill="#020617" stroke="#64748b" stroke-width="1.5"/>
         <circle cx="56" cy="60" r="6" fill="#020617" stroke="#64748b" stroke-width="1.5"/>`
      : `<rect x="12" y="14" width="38" height="62" rx="11" fill="#0f172a" stroke="#94a3b8" stroke-width="1.5"/>
         <circle cx="31" cy="28" r="7" fill="#020617" stroke="#64748b" stroke-width="1.5"/>
         <circle cx="31" cy="47" r="7" fill="#020617" stroke="#64748b" stroke-width="1.5"/>
         <circle cx="31" cy="63" r="4" fill="#fef3c7"/>`;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#f8fafc"/>
        <stop offset="100%" stop-color="#e2e8f0"/>
      </linearGradient>
      <linearGradient id="body" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bodyTop}"/>
        <stop offset="100%" stop-color="${bodyBottom}"/>
      </linearGradient>
      <linearGradient id="scr" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${screenTop}"/>
        <stop offset="100%" stop-color="${screenBottom}"/>
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="url(#bg)"/>
    <ellipse cx="200" cy="264" rx="112" ry="12" fill="rgba(15,23,42,0.12)"/>
    <g transform="translate(210,38) rotate(6)">
      <rect width="108" height="214" rx="20" fill="url(#body)" stroke="rgba(255,255,255,0.45)" stroke-width="2"/>
      ${camModule}
      <text x="54" y="190" text-anchor="middle" fill="rgba(255,255,255,0.78)" font-family="Arial,sans-serif" font-weight="800" font-size="11">${brand}</text>
    </g>
    <g transform="translate(82,28) rotate(-4)">
      <rect width="122" height="238" rx="22" fill="#091326" stroke="url(#body)" stroke-width="4"/>
      <rect x="6" y="6" width="110" height="226" rx="17" fill="url(#scr)"/>
      <circle cx="61" cy="15" r="3.5" fill="#020617"/>
      <text x="61" y="92" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="900" font-size="19">${brand}</text>
      <text x="61" y="114" text-anchor="middle" fill="rgba(255,255,255,0.85)" font-family="Arial,sans-serif" font-weight="700" font-size="11">${model}</text>
      <rect x="20" y="140" width="82" height="26" rx="6" fill="rgba(255,255,255,0.18)"/>
      <text x="61" y="157" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="700" font-size="9.5">5G READY · 120Hz</text>
    </g>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function makeAccessoryArtwork(title: string, subtitle: string, c1: string, c2: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
    <defs>
      <linearGradient id="ag" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="100%" stop-color="${c2}"/>
      </linearGradient>
    </defs>
    <rect width="400" height="300" fill="#f8fafc"/>
    <ellipse cx="200" cy="248" rx="108" ry="12" fill="rgba(15,23,42,0.1)"/>
    <rect x="88" y="48" width="224" height="176" rx="26" fill="url(#ag)"/>
    <circle cx="200" cy="112" r="28" fill="rgba(255,255,255,0.14)"/>
    <text x="200" y="158" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-weight="900" font-size="19">${title}</text>
    <text x="200" y="184" text-anchor="middle" fill="rgba(255,255,255,0.86)" font-family="Arial,sans-serif" font-weight="600" font-size="12">${subtitle}</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CATEGORIES: {id: CategoryId; label: string; hiLabel: string}[] = [
  {id: 'all', label: 'All Products', hiLabel: 'सभी उत्पाद'},
  {id: 'vivo', label: 'Vivo', hiLabel: 'वीवो'},
  {id: 'samsung', label: 'Samsung', hiLabel: 'सैमसंग'},
  {id: 'oppo', label: 'Oppo', hiLabel: 'ओप्पो'},
  {id: 'realme', label: 'Realme', hiLabel: 'रियलमी'},
  {id: 'redmi', label: 'Redmi', hiLabel: 'रेडमी'},
  {id: 'motorola', label: 'Motorola', hiLabel: 'मोटोरोला'},
  {id: 'accessories', label: 'Accessories', hiLabel: 'एक्सेसरीज'},
  {id: 'services', label: 'Repair', hiLabel: 'रिपेयर'},
];

export const PRODUCTS: Product[] = [
  {
    id: 'vivo-v70',
    brand: 'Vivo',
    category: 'vivo',
    name: 'vivo V70 5G (Passion Red, 256 GB)',
    price: 38999,
    mrp: 44999,
    rating: '4.6',
    reviews: '1,840',
    image: vivoV70Img,
    bullets: ['8 GB RAM | 256 GB ROM', '6.78" Curved AMOLED 120Hz', '50MP ZEISS Night Telephoto'],
    desc: 'Latest Vivo V70 5G with 50MP ZEISS Night Telephoto camera, sleek metal frame, and 80W FlashCharge.',
    specs: [
      ['Display', '6.78" Curved AMOLED 120Hz'],
      ['Processor', 'Snapdragon 7 Gen 4'],
      ['Rear Camera', '50MP ZEISS OIS + 50MP Telephoto'],
      ['Front Camera', '50MP Autofocus'],
      ['Battery', '5500 mAh + 80W FlashCharge'],
      ['RAM & Storage', '8 GB + 256 GB'],
      ['Warranty', '1 Year Brand Warranty'],
    ],
    model3d: {
      chassisHex: '#b91c1c',
      backHex: '#991b1b',
      accentHex: '#fca5a5',
      screenTopHex: '#dc2626',
      screenBottomHex: '#450a0a',
      cameraStyle: 'circular',
      finishLabel: 'Passion Red',
      tagline: 'ZEISS Night Telephoto',
    },
  },
  {
    id: 'vivo-t4-pro',
    brand: 'Vivo',
    category: 'vivo',
    name: 'vivo T4 Pro 5G (Nitro Blue, 256 GB)',
    price: 29999,
    mrp: 34999,
    rating: '4.5',
    reviews: '2,100',
    image: makeDeviceArtwork('vivo', 'T4 Pro 5G', '#0f172a', '#0284c7', '#0284c7', '#0f172a', 'circular'),
    bullets: ['8 GB RAM | 256 GB ROM', '6.77" AMOLED 120Hz · 4500 nits', '6500 mAh | 90W Fast Charge'],
    desc: 'Performance flagship with Snapdragon 7 Gen 4, 50MP Sony periscope lens, and 6500mAh long-lasting battery.',
    specs: [
      ['Display', '6.77" AMOLED 120Hz'],
      ['Processor', 'Snapdragon 7 Gen 4 5G'],
      ['Rear Camera', '50MP OIS + 50MP Periscope + 8MP'],
      ['Front Camera', '32MP'],
      ['Battery', '6500 mAh + 90W Fast Charge'],
      ['RAM & Storage', '8 GB + 256 GB'],
    ],
    model3d: {
      chassisHex: '#1d4ed8',
      backHex: '#0f172a',
      accentHex: '#38bdf8',
      screenTopHex: '#0284c7',
      screenBottomHex: '#082f49',
      cameraStyle: 'circular',
      finishLabel: 'Nitro Blue',
      tagline: '6500mAh · 90W FlashCharge',
    },
  },
  {
    id: 'vivo-y31-pro',
    brand: 'Vivo',
    category: 'vivo',
    name: 'vivo Y31 Pro 5G (Mocha Brown, 128 GB)',
    price: 19999,
    mrp: 23999,
    rating: '4.4',
    reviews: '950',
    image: makeDeviceArtwork('vivo', 'Y31 Pro 5G', '#78350f', '#d97706', '#b45309', '#1c1917', 'pill'),
    bullets: ['8 GB RAM | 128 GB ROM', '6.72" FHD+ 120Hz Display', '6500 mAh | Dimensity 7300'],
    desc: 'Everyday 5G powerhouse with 6500mAh battery, Dimensity 7300 processor, and rugged frame durability.',
    specs: [
      ['Display', '6.72" FHD+ 120Hz'],
      ['Processor', 'MediaTek Dimensity 7300'],
      ['Rear Camera', '50MP + 2MP'],
      ['Front Camera', '8MP'],
      ['Battery', '6500 mAh + 44W Charge'],
      ['RAM & Storage', '8 GB + 128 GB'],
    ],
    model3d: {
      chassisHex: '#92400e',
      backHex: '#78350f',
      accentHex: '#fbbf24',
      screenTopHex: '#d97706',
      screenBottomHex: '#27170c',
      cameraStyle: 'pill',
      finishLabel: 'Mocha Brown',
      tagline: '6500mAh All-Day 5G',
    },
  },
  {
    id: 'samsung-s25-ultra',
    brand: 'Samsung Galaxy',
    category: 'samsung',
    name: 'Samsung Galaxy S25 Ultra 5G (Titanium Silverblue, 256 GB)',
    price: 112999,
    mrp: 129999,
    rating: '4.8',
    reviews: '4,120',
    image: samsungS25Img,
    bullets: ['12 GB RAM | 256 GB ROM', '6.9" Dynamic AMOLED 2X 120Hz', '200MP Quad Camera + S Pen'],
    desc: 'Ultimate Galaxy S25 Ultra featuring a 200MP quad camera array, built-in S Pen, titanium frame, and Galaxy AI.',
    specs: [
      ['Display', '6.9" Dynamic AMOLED 2X 120Hz'],
      ['Processor', 'Snapdragon 8 Elite for Galaxy'],
      ['Rear Camera', '200MP + 50MP + 50MP + 10MP'],
      ['Front Camera', '12MP'],
      ['Battery', '5000 mAh + 45W + Wireless'],
      ['RAM & Storage', '12 GB + 256 GB'],
      ['Features', 'Built-in S Pen, IP68, Galaxy AI'],
    ],
    model3d: {
      chassisHex: '#64748b',
      backHex: '#475569',
      accentHex: '#cbd5e1',
      screenTopHex: '#1e3a8a',
      screenBottomHex: '#020617',
      cameraStyle: 'quad',
      finishLabel: 'Titanium Silverblue',
      tagline: '200MP · Built-in S Pen',
    },
  },
  {
    id: 'samsung-s24-fe',
    brand: 'Samsung Galaxy',
    category: 'samsung',
    name: 'Samsung Galaxy S24 FE 5G (Graphite, 256 GB)',
    price: 52999,
    mrp: 65999,
    rating: '4.6',
    reviews: '2,180',
    image: makeDeviceArtwork('SAMSUNG', 'Galaxy S24 FE', '#1e293b', '#334155', '#1d4ed8', '#090d16', 'quad'),
    bullets: ['8 GB RAM | 256 GB ROM', '6.7" Dynamic AMOLED 2X 120Hz', '50MP Triple OIS | IP68'],
    desc: 'Flagship Galaxy AI performance with 50MP OIS triple camera, bright AMOLED display, and IP68 water resistance.',
    specs: [
      ['Display', '6.7" Dynamic AMOLED 2X 120Hz'],
      ['Processor', 'Exynos 2400e'],
      ['Rear Camera', '50MP OIS + 12MP + 8MP'],
      ['Front Camera', '10MP'],
      ['Battery', '4900 mAh + 25W'],
      ['RAM & Storage', '8 GB + 256 GB'],
    ],
    model3d: {
      chassisHex: '#334155',
      backHex: '#1e293b',
      accentHex: '#94a3b8',
      screenTopHex: '#2563eb',
      screenBottomHex: '#0f172a',
      cameraStyle: 'quad',
      finishLabel: 'Graphite Slate',
      tagline: 'Galaxy AI · IP68',
    },
  },
  {
    id: 'samsung-m35',
    brand: 'Samsung Galaxy',
    category: 'samsung',
    name: 'Samsung Galaxy M35 5G (Thunder Grey, 128 GB)',
    price: 19999,
    mrp: 24999,
    rating: '4.5',
    reviews: '3,420',
    image: makeDeviceArtwork('SAMSUNG', 'Galaxy M35 5G', '#1e3a8a', '#3b82f6', '#1d4ed8', '#091326', 'pill'),
    bullets: ['6 GB RAM | 128 GB ROM', '6.6" Super AMOLED 120Hz', '6000 mAh | 50MP OIS Camera'],
    desc: 'Monster 6000mAh battery paired with crisp Super AMOLED 120Hz display and 50MP OIS camera.',
    specs: [
      ['Display', '6.6" Super AMOLED 120Hz'],
      ['Processor', 'Exynos 1380 5G'],
      ['Rear Camera', '50MP OIS + 8MP + 2MP'],
      ['Front Camera', '13MP'],
      ['Battery', '6000 mAh + 25W'],
      ['RAM & Storage', '6 GB + 128 GB'],
    ],
    model3d: {
      chassisHex: '#3b82f6',
      backHex: '#1e3a8a',
      accentHex: '#93c5fd',
      screenTopHex: '#2563eb',
      screenBottomHex: '#0a192f',
      cameraStyle: 'pill',
      finishLabel: 'Thunder Grey',
      tagline: '6000mAh Monster 5G',
    },
  },
  {
    id: 'samsung-a16',
    brand: 'Samsung Galaxy',
    category: 'samsung',
    name: 'Samsung Galaxy A16 5G (Light Green, 128 GB)',
    price: 15999,
    mrp: 18999,
    rating: '4.4',
    reviews: '760',
    image: makeDeviceArtwork('SAMSUNG', 'Galaxy A16 5G', '#065f46', '#34d399', '#059669', '#062c22', 'pill'),
    bullets: ['6 GB RAM | 128 GB ROM', '6.7" Super AMOLED 90Hz', '6 Years OS Updates'],
    desc: 'Value Galaxy 5G phone backed by 6 years of Android upgrades, Super AMOLED display, and 50MP triple camera.',
    specs: [
      ['Display', '6.7" Super AMOLED 90Hz'],
      ['Processor', 'Dimensity 6300 5G'],
      ['Rear Camera', '50MP + 5MP + 2MP'],
      ['Front Camera', '13MP'],
      ['Battery', '5000 mAh + 25W'],
      ['RAM & Storage', '6 GB + 128 GB'],
    ],
    model3d: {
      chassisHex: '#10b981',
      backHex: '#047857',
      accentHex: '#a7f3d0',
      screenTopHex: '#059669',
      screenBottomHex: '#022c22',
      cameraStyle: 'pill',
      finishLabel: 'Light Green',
      tagline: 'Super AMOLED · 6 Yr OS',
    },
  },
  {
    id: 'oppo-findx8',
    brand: 'Oppo',
    category: 'oppo',
    name: 'Oppo Find X8 5G (Star Grey, 256 GB)',
    price: 69999,
    mrp: 79999,
    rating: '4.7',
    reviews: '940',
    image: oppoFindX8Img,
    bullets: ['12 GB RAM | 256 GB ROM', '6.59" AMOLED 120Hz', '50MP Triple Hasselblad Camera'],
    desc: 'Flagship Hasselblad triple camera phone powered by Dimensity 9400 with IP68/IP69 protection.',
    specs: [
      ['Display', '6.59" AMOLED 120Hz'],
      ['Processor', 'MediaTek Dimensity 9400'],
      ['Rear Camera', '50MP + 50MP + 50MP Hasselblad'],
      ['Front Camera', '32MP'],
      ['Battery', '5000 mAh + 80W + Wireless'],
      ['RAM & Storage', '12 GB + 256 GB'],
    ],
    model3d: {
      chassisHex: '#64748b',
      backHex: '#334155',
      accentHex: '#e2e8f0',
      screenTopHex: '#0f766e',
      screenBottomHex: '#0f172a',
      cameraStyle: 'circular',
      finishLabel: 'Star Grey',
      tagline: 'Hasselblad Triple 50MP',
    },
  },
  {
    id: 'oppo-reno12',
    brand: 'Oppo',
    category: 'oppo',
    name: 'Oppo Reno 12 5G (Astral Silver, 256 GB)',
    price: 32999,
    mrp: 37999,
    rating: '4.5',
    reviews: '1,020',
    image: makeDeviceArtwork('oppo', 'Reno 12 5G', '#047857', '#10b981', '#059669', '#052e16', 'pill'),
    bullets: ['8 GB RAM | 256 GB ROM', '6.7" Curved AMOLED 120Hz', '80W SuperVOOC · AI Eraser'],
    desc: 'Ultra-slim curved AMOLED smartphone with AI Eraser 2.0, 50MP triple camera, and 80W SuperVOOC charging.',
    specs: [
      ['Display', '6.7" Curved AMOLED 120Hz'],
      ['Processor', 'Dimensity 7300 Energy'],
      ['Rear Camera', '50MP + 8MP + 2MP'],
      ['Front Camera', '32MP'],
      ['Battery', '5000 mAh + 80W SuperVOOC'],
      ['RAM & Storage', '8 GB + 256 GB'],
    ],
    model3d: {
      chassisHex: '#059669',
      backHex: '#064e3b',
      accentHex: '#6ee7b7',
      screenTopHex: '#10b981',
      screenBottomHex: '#022c22',
      cameraStyle: 'pill',
      finishLabel: 'Astral Silver',
      tagline: 'AI Portrait · 80W Charge',
    },
  },
  {
    id: 'oppo-a3-pro',
    brand: 'Oppo',
    category: 'oppo',
    name: 'Oppo A3 Pro 5G (Starry Purple, 128 GB)',
    price: 17999,
    mrp: 21999,
    rating: '4.4',
    reviews: '1,150',
    image: makeDeviceArtwork('oppo', 'A3 Pro 5G', '#4c1d95', '#8b5cf6', '#6d28d9', '#1e1b4b', 'pill'),
    bullets: ['8 GB RAM | 128 GB ROM', '6.67" 120Hz Display', '5100 mAh | 45W SuperVOOC'],
    desc: 'Damage-proof armor body 5G smartphone with 50MP AI camera and 45W SuperVOOC fast charging.',
    specs: [
      ['Display', '6.67" HD+ 120Hz'],
      ['Processor', 'Dimensity 6300 5G'],
      ['Rear Camera', '50MP + 2MP'],
      ['Front Camera', '8MP'],
      ['Battery', '5100 mAh + 45W'],
      ['RAM & Storage', '8 GB + 128 GB'],
    ],
    model3d: {
      chassisHex: '#7c3aed',
      backHex: '#4c1d95',
      accentHex: '#ddd6fe',
      screenTopHex: '#6d28d9',
      screenBottomHex: '#1e1b4b',
      cameraStyle: 'pill',
      finishLabel: 'Starry Purple',
      tagline: 'Damage-Proof Armor 5G',
    },
  },
  {
    id: 'realme-p4s',
    brand: 'Realme',
    category: 'realme',
    name: 'Realme P4s 5G (Titanium Gray, 128 GB)',
    price: 32999,
    mrp: 39999,
    rating: '4.4',
    reviews: '1,848',
    image: makeDeviceArtwork('realme', 'P4s 5G', '#78350f', '#f59e0b', '#d97706', '#18181b', 'circular'),
    bullets: ['8 GB RAM | 128 GB ROM', '6.78" 1.5K AMOLED 120Hz', '8000 mAh Battery | 80W'],
    desc: 'Massive 8000mAh endurance flagship with Dimensity 7400 Ultra and ultra-bright 1.5K AMOLED screen.',
    specs: [
      ['Display', '6.78" 1.5K AMOLED 120Hz'],
      ['Processor', 'Dimensity 7400 Ultra 5G'],
      ['Rear Camera', '50MP + 8MP'],
      ['Front Camera', '16MP'],
      ['Battery', '8000 mAh + 80W'],
      ['RAM & Storage', '8 GB + 128 GB'],
    ],
    model3d: {
      chassisHex: '#d97706',
      backHex: '#78350f',
      accentHex: '#fde68a',
      screenTopHex: '#f59e0b',
      screenBottomHex: '#1c1917',
      cameraStyle: 'circular',
      finishLabel: 'Titanium Amber',
      tagline: '8000mAh · 1.5K AMOLED',
    },
  },
  {
    id: 'realme-16x',
    brand: 'Realme',
    category: 'realme',
    name: 'Realme 16x 5G (Glory White, 128 GB)',
    price: 25999,
    mrp: 29999,
    rating: '4.5',
    reviews: '1,120',
    image: makeDeviceArtwork('realme', '16x 5G', '#334155', '#f59e0b', '#b45309', '#0f172a', 'pill'),
    bullets: ['8 GB RAM | 128 GB ROM', '6.72" 120Hz Display', '5500 mAh | 45W Fast Charge'],
    desc: 'Latest Realme 16x 5G with smooth 120Hz display, 50MP AI camera, and 45W rapid charging.',
    specs: [
      ['Display', '6.72" 120Hz'],
      ['Processor', 'Dimensity 6300 5G'],
      ['Rear Camera', '50MP + 2MP'],
      ['Front Camera', '16MP'],
      ['Battery', '5500 mAh + 45W'],
      ['RAM & Storage', '8 GB + 128 GB'],
    ],
    model3d: {
      chassisHex: '#f59e0b',
      backHex: '#475569',
      accentHex: '#fef3c7',
      screenTopHex: '#d97706',
      screenBottomHex: '#0f172a',
      cameraStyle: 'pill',
      finishLabel: 'Glory White',
      tagline: '120Hz Smooth 5G',
    },
  },
  {
    id: 'redmi-note17',
    brand: 'Redmi',
    category: 'redmi',
    name: 'Redmi Note 17 5G (Arctic Blue, 256 GB)',
    price: 27999,
    mrp: 31999,
    rating: '4.5',
    reviews: '2,430',
    image: makeDeviceArtwork('Redmi', 'Note 17 5G', '#0c4a6e', '#0284c7', '#0284c7', '#082f49', 'dual'),
    bullets: ['8 GB RAM | 256 GB ROM', '6.99" FHD+ AMOLED 120Hz', '6000 mAh | HyperOS'],
    desc: 'Big-screen Redmi Note 17 5G with vibrant 6.99" AMOLED display, Snapdragon 6 Gen 3, and 6000mAh battery.',
    specs: [
      ['Display', '6.99" FHD+ AMOLED 120Hz'],
      ['Processor', 'Snapdragon 6 Gen 3'],
      ['Rear Camera', '50MP + 8MP'],
      ['Front Camera', '16MP'],
      ['Battery', '6000 mAh + 45W'],
      ['RAM & Storage', '8 GB + 256 GB'],
    ],
    model3d: {
      chassisHex: '#0284c7',
      backHex: '#0c4a6e',
      accentHex: '#7dd3fc',
      screenTopHex: '#0ea5e9',
      screenBottomHex: '#082f49',
      cameraStyle: 'dual',
      finishLabel: 'Arctic Blue',
      tagline: '6.99" AMOLED · 6000mAh',
    },
  },
  {
    id: 'redmi-a7-pro',
    brand: 'Redmi',
    category: 'redmi',
    name: 'Redmi A7 Pro 5G (Mist Blue, 128 GB)',
    price: 12499,
    mrp: 14999,
    rating: '4.3',
    reviews: '1,950',
    image: makeDeviceArtwork('Redmi', 'A7 Pro 5G', '#1e3a8a', '#60a5fa', '#2563eb', '#0f172a', 'dual'),
    bullets: ['4 GB RAM | 128 GB ROM', '6.9" 120Hz Display', '6300 mAh | 33W Fast Charge'],
    desc: 'Affordable 5G phone with extra-large 6.9" 120Hz screen and long-lasting 6300mAh battery.',
    specs: [
      ['Display', '6.9" 120Hz'],
      ['Processor', 'Octa-Core 5G'],
      ['Rear Camera', '32MP AI Dual'],
      ['Front Camera', '8MP'],
      ['Battery', '6300 mAh + 33W'],
      ['RAM & Storage', '4 GB + 128 GB'],
    ],
    model3d: {
      chassisHex: '#2563eb',
      backHex: '#1e3a8a',
      accentHex: '#93c5fd',
      screenTopHex: '#3b82f6',
      screenBottomHex: '#0f172a',
      cameraStyle: 'dual',
      finishLabel: 'Mist Blue',
      tagline: 'Value 5G · 6300mAh',
    },
  },
  {
    id: 'moto-edge60',
    brand: 'Motorola',
    category: 'motorola',
    name: 'Motorola Edge 60 Fusion 5G (Slipstream, 256 GB)',
    price: 24999,
    mrp: 29999,
    rating: '4.5',
    reviews: '1,320',
    image: makeDeviceArtwork('MOTO', 'Edge 60 Fusion', '#0f172a', '#0ea5e9', '#0369a1', '#082f49', 'dual'),
    bullets: ['8 GB RAM | 256 GB ROM', '6.67" Quad-Curved AMOLED', '50MP Sony LYTIA | 68W Charge'],
    desc: 'Pantone-validated quad-curved pOLED phone with Sony LYTIA OIS camera and 68W TurboPower.',
    specs: [
      ['Display', '6.67" Quad-Curved AMOLED 120Hz'],
      ['Processor', 'Dimensity 7300'],
      ['Rear Camera', '50MP Sony LYTIA OIS + 13MP'],
      ['Front Camera', '32MP'],
      ['Battery', '5500 mAh + 68W'],
      ['RAM & Storage', '8 GB + 256 GB'],
    ],
    model3d: {
      chassisHex: '#0ea5e9',
      backHex: '#0f172a',
      accentHex: '#bae6fd',
      screenTopHex: '#0284c7',
      screenBottomHex: '#0c4a6e',
      cameraStyle: 'dual',
      finishLabel: 'Slipstream Blue',
      tagline: 'Quad-Curved · Sony OIS',
    },
  },
  {
    id: 'moto-g57-power',
    brand: 'Motorola',
    category: 'motorola',
    name: 'Motorola G57 Power 5G (Regatta, 128 GB)',
    price: 16999,
    mrp: 19999,
    rating: '4.4',
    reviews: '980',
    image: makeDeviceArtwork('MOTO', 'G57 Power 5G', '#1e3a8a', '#3b82f6', '#1d4ed8', '#091326', 'dual'),
    bullets: ['8 GB RAM | 128 GB ROM', '6.72" FHD+ 120Hz Display', '7000 mAh | 33W TurboPower'],
    desc: 'Two-day battery champion with 7000mAh power cell, Snapdragon 6s Gen 4, and Sony LYTIA camera.',
    specs: [
      ['Display', '6.72" FHD+ 120Hz'],
      ['Processor', 'Snapdragon 6s Gen 4'],
      ['Rear Camera', '50MP Sony LYTIA 600 + 8MP'],
      ['Front Camera', '8MP'],
      ['Battery', '7000 mAh + 33W'],
      ['RAM & Storage', '8 GB + 128 GB'],
    ],
    model3d: {
      chassisHex: '#1d4ed8',
      backHex: '#1e293b',
      accentHex: '#93c5fd',
      screenTopHex: '#2563eb',
      screenBottomHex: '#0f172a',
      cameraStyle: 'dual',
      finishLabel: 'Regatta Blue',
      tagline: '7000mAh Power 5G',
    },
  },
  {
    id: 'acc-audio-combo',
    brand: 'boAt & Noise',
    category: 'accessories',
    name: 'boAt Airdopes 161 + Noise ColorFit Pro 4 + PB400',
    price: 4999,
    mrp: 8499,
    rating: '4.6',
    reviews: '2,310',
    image: accessoriesBundleImg,
    bullets: ['boAt 50H TWS Earbuds', 'Noise 1.96" AMOLED Watch', '20000mAh 22.5W Power Bank'],
    desc: 'Complete original audio and power bundle featuring boAt Airdopes, Noise Bluetooth calling watch, and 22.5W power bank.',
    specs: [
      ['Earbuds', 'boAt Airdopes 161 (50H)'],
      ['Smartwatch', 'Noise ColorFit Pro 4 Max'],
      ['Power Bank', 'boAt PB400 20000mAh 22.5W'],
      ['Warranty', '1 Year Brand Warranty'],
    ],
    model3d: {
      chassisHex: '#334155',
      backHex: '#0f172a',
      accentHex: '#38bdf8',
      screenTopHex: '#0f172a',
      screenBottomHex: '#1e293b',
      cameraStyle: 'pill',
      finishLabel: 'Matte Black',
      tagline: 'Original Audio & Power',
    },
  },
  {
    id: 'acc-boat-pb',
    brand: 'boAt',
    category: 'accessories',
    name: 'boAt EnergyShroom PB400 20000mAh Power Bank (22.5W)',
    price: 1999,
    mrp: 2999,
    rating: '4.5',
    reviews: '1,430',
    image: makeAccessoryArtwork('boAt PB400 20000mAh', '22.5W Two-Way Fast Charge', '#0f172a', '#0284c7'),
    bullets: ['20000 mAh Li-Polymer', '22.5W Two-Way Fast Charging', 'Type-C + Dual USB-A'],
    desc: 'High-capacity boAt 20000mAh power bank with 22.5W fast charging and 12-layer Smart IC protection.',
    specs: [
      ['Capacity', '20000 mAh'],
      ['Output', '22.5W Max'],
      ['Ports', 'Type-C + 2x USB-A'],
      ['Warranty', '1 Year Brand Warranty'],
    ],
    model3d: {
      chassisHex: '#0284c7',
      backHex: '#0f172a',
      accentHex: '#7dd3fc',
      screenTopHex: '#0284c7',
      screenBottomHex: '#0f172a',
      cameraStyle: 'pill',
      finishLabel: 'Carbon Black',
      tagline: '20000mAh · 22.5W Fast',
    },
  },
  {
    id: 'acc-boat-airdopes',
    brand: 'boAt',
    category: 'accessories',
    name: 'boAt Airdopes 161 TWS Earbuds (50H Playback)',
    price: 1199,
    mrp: 2499,
    rating: '4.4',
    reviews: '4,820',
    image: makeAccessoryArtwork('boAt Airdopes 161', '50H Playback · ASAP Charge', '#1e293b', '#dc2626'),
    bullets: ['Up to 50 Hours Playback', 'ASAP Fast Charge & IWP', 'IPX4 Water Resistance'],
    desc: 'boAt Airdopes 161 wireless earbuds delivering 50H playback, crisp ENx calling, and Type-C ASAP charging.',
    specs: [
      ['Playback', 'Up to 50 Hours'],
      ['Charging', 'Type-C ASAP Charge'],
      ['Water Resistance', 'IPX4'],
      ['Warranty', '1 Year'],
    ],
    model3d: {
      chassisHex: '#dc2626',
      backHex: '#1e293b',
      accentHex: '#fca5a5',
      screenTopHex: '#991b1b',
      screenBottomHex: '#0f172a',
      cameraStyle: 'pill',
      finishLabel: 'Crimson Black',
      tagline: '50H Wireless Audio',
    },
  },
  {
    id: 'acc-charger-65w',
    brand: 'Accessories',
    category: 'accessories',
    name: '65W SuperVOOC / Type-C Fast Charger + 6A Cable',
    price: 1399,
    mrp: 1999,
    rating: '4.6',
    reviews: '620',
    image: makeAccessoryArtwork('65W Fast Charger', 'Type-C 6A Cable Included', '#1e1b4b', '#4f46e5'),
    bullets: ['65W Max Fast Output', '6A Type-C Cable Included', 'BIS Certified Adapter'],
    desc: 'Heavy-duty 65W fast charger with 6A Type-C cable compatible with Vivo, Oppo, Realme, Samsung, and Motorola.',
    specs: [
      ['Max Output', '65W'],
      ['Port', 'USB Type-C'],
      ['Cable', '6A Type-C Included'],
      ['Warranty', '6 Months'],
    ],
    model3d: {
      chassisHex: '#4f46e5',
      backHex: '#1e1b4b',
      accentHex: '#a5b4fc',
      screenTopHex: '#4338ca',
      screenBottomHex: '#0f172a',
      cameraStyle: 'pill',
      finishLabel: 'Matte White/Indigo',
      tagline: '65W Rapid Adapter',
    },
  },
  {
    id: 'srv-screen',
    brand: 'Repair Service',
    category: 'services',
    name: 'Mobile Screen & Display Replacement (All Brands)',
    price: 1200,
    mrp: 0,
    rating: '4.6',
    reviews: '340',
    image: repairLabImg,
    bullets: ['Vivo, Samsung, Oppo, Realme', 'Original / OEM Quality Panels', 'Same-Day 1–2 Hour Service'],
    desc: 'Professional cracked screen and OLED display replacement for all major smartphone brands with 6-month warranty.',
    specs: [
      ['Brands', 'All Android & iPhone'],
      ['Turnaround', '1–2 Hours Same Day'],
      ['Warranty', '6 Months Service Warranty'],
    ],
    model3d: {
      chassisHex: '#0f766e',
      backHex: '#134e4a',
      accentHex: '#5eead4',
      screenTopHex: '#0d9488',
      screenBottomHex: '#042f2e',
      cameraStyle: 'quad',
      finishLabel: 'OEM Display Lab',
      tagline: 'Same-Day Express Repair',
    },
  },
  {
    id: 'srv-battery',
    brand: 'Repair Service',
    category: 'services',
    name: 'Battery Replacement & Software / FRP Service',
    price: 899,
    mrp: 0,
    rating: '4.5',
    reviews: '420',
    image: makeAccessoryArtwork('Battery & Software Lab', '30-Min Express Service', '#134e4a', '#0d9488'),
    bullets: ['Genuine Capacity Battery', 'Dead Boot & OS Flashing', '6-Month Battery Warranty'],
    desc: 'Quick 30-minute battery swap, charging port repair, and OS flashing/FRP service at our Kashipur service bench.',
    specs: [
      ['Battery Service', '30–45 Minutes'],
      ['Software', 'Flashing, FRP, OS Update'],
      ['Warranty', '6 Months'],
    ],
    model3d: {
      chassisHex: '#0d9488',
      backHex: '#115e59',
      accentHex: '#99f6e4',
      screenTopHex: '#0f766e',
      screenBottomHex: '#042f2e',
      cameraStyle: 'pill',
      finishLabel: 'Service Bench',
      tagline: '30-Min Express Swap',
    },
  },
];
