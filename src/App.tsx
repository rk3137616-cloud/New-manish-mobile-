import {useEffect, useMemo, useRef, useState, type ChangeEvent} from 'react';
import {
  Box,
  Camera,
  ExternalLink,
  Languages,
  MapPin,
  MessageCircle,
  Moon,
  Phone,
  Search,
  ShoppingBag,
  Sun,
} from 'lucide-react';
import Navbar from '@/src/components/Navbar';
import PhoneShowcase3D from '@/src/components/PhoneShowcase3D';
import ProductCard from '@/src/components/ProductCard';
import ProductDetailModal from '@/src/components/ProductDetailModal';
import OrderCheckoutModal, {type CartItem} from '@/src/components/OrderCheckoutModal';
import {
  CATEGORIES,
  PRODUCTS,
  STORE_INFO,
  type CategoryId,
  type Product,
} from '@/src/data/products';
import {
  getStoreStatusIST,
  safeLocalGet,
  safeLocalSet,
  type Language,
} from '@/src/utils/storeHelpers';

const FEATURED_3D_IDS = [
  'vivo-v70',
  'samsung-s25-ultra',
  'oppo-findx8',
  'realme-p4s',
  'redmi-note17',
  'moto-edge60',
];

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    safeLocalGet('nmm_theme') === 'dark' ? 'dark' : 'light',
  );
  const [lang, setLang] = useState<Language>(() =>
    safeLocalGet('nmm_lang') === 'hi' ? 'hi' : 'en',
  );
  const [category, setCategory] = useState<CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [active3DProduct, setActive3DProduct] = useState<Product>(PRODUCTS[0]);
  const [detailProduct, setDetailProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([{product: PRODUCTS[0], qty: 1}]);
  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const raw = safeLocalGet('nmm_wishlist');
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });
  const [shopBannerUrl, setShopBannerUrl] = useState<string>(
    () => safeLocalGet('nmm_shop_img') || STORE_INFO.heroBanner,
  );
  const [storeStatus, setStoreStatus] = useState(() => getStoreStatusIST());
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimeoutRef = useRef<number | null>(null);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    safeLocalSet('nmm_theme', theme);
  }, [theme]);

  useEffect(() => {
    safeLocalSet('nmm_lang', lang);
  }, [lang]);

  // Live IST store status refresh
  useEffect(() => {
    const id = window.setInterval(() => {
      setStoreStatus(getStoreStatusIST());
    }, 30000);
    return () => window.clearInterval(id);
  }, []);

  // Listen to navbar quick category event
  useEffect(() => {
    const handler = (e: Event) => {
      const custom = e as CustomEvent<CategoryId>;
      if (custom.detail) setCategory(custom.detail);
    };
    window.addEventListener('nmm:select-category', handler);
    return () => window.removeEventListener('nmm:select-category', handler);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimeoutRef.current) window.clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = window.setTimeout(() => setToastMsg(null), 2200);
  };

  const featured3DProducts = useMemo(
    () => PRODUCTS.filter((p) => FEATURED_3D_IDS.includes(p.id)),
    [],
  );

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = category === 'all' || p.category === category;
      const searchMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.bullets.join(' ').toLowerCase().includes(q);
      return catMatch && searchMatch;
    });
  }, [category, searchQuery]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems],
  );

  const handleToggleWish = (id: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
      safeLocalSet('nmm_wishlist', JSON.stringify(next));
      showToast(
        exists
          ? lang === 'hi'
            ? 'विशलिस्ट से हटाया गया'
            : 'Removed from saved items'
          : lang === 'hi'
            ? 'विशलिस्ट में सहेजा गया'
            : 'Saved to wishlist',
      );
      return next;
    });
  };

  const handleInspect3D = (product: Product) => {
    setActive3DProduct(product);
    document.getElementById('studio-3d')?.scrollIntoView({behavior: 'smooth', block: 'center'});
  };

  const handleAddToCart = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) => (i.product.id === product.id ? {...i, qty: i.qty + 1} : i));
      }
      return [...prev, {product, qty: 1}];
    });
    showToast(lang === 'hi' ? 'ऑर्डर बैग में जोड़ा गया' : 'Added to Order Bag');
  };

  const handleQuickOrder = (product: Product) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) return prev;
      return [{product, qty: 1}, ...prev];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId ? {...item, qty: Math.max(0, item.qty + delta)} : item,
        )
        .filter((item) => item.qty > 0),
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setShopBannerUrl(reader.result);
        safeLocalSet('nmm_shop_img', reader.result);
        showToast(lang === 'hi' ? 'दुकान की फोटो अपडेट हुई' : 'Shop photo updated');
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div id="top" className="min-h-screen flex flex-col pb-20 md:pb-6">
      <Navbar lang={lang} cartCount={totalCartCount} onOpenCart={() => setCartOpen(true)} />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 pt-5 sm:pt-8 space-y-10 sm:space-y-12">
        {/* HERO + 3D STUDIO SPLIT */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left Storefront Info & Hero */}
          <div className="lg:col-span-6 flex flex-col justify-between rounded-2xl bg-white dark:bg-[#131d33] border border-slate-200 dark:border-slate-800 overflow-hidden">
            {/* Storefront Visual */}
            <div className="relative h-48 sm:h-56 bg-slate-900 overflow-hidden">
              <img
                src={shopBannerUrl}
                alt="New Manish Mobile Showroom in Kashipur"
                referrerPolicy="no-referrer"
                onError={() => setShopBannerUrl(STORE_INFO.heroBanner)}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent" />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="absolute top-3 right-3 px-3 py-1.5 rounded-lg bg-white/95 text-slate-900 text-xs font-semibold flex items-center gap-1.5 hover:bg-white cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5 text-[#2874f0]" />
                <span>{lang === 'hi' ? 'फोटो बदलें' : 'Set Shop Photo'}</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handlePhotoUpload}
              />
              <div className="absolute bottom-3 left-4 right-4 text-white">
                <p className="text-xs font-medium text-sky-200">
                  {STORE_INFO.shortAddress} · 1-Day Delivery
                </p>
                <p className="text-base sm:text-lg font-display font-bold">
                  Vivo · Samsung · Oppo · Realme · Redmi · Motorola
                </p>
              </div>
            </div>

            {/* Store Copy + Toolbar */}
            <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
              <div className="space-y-3">
                {/* Toolbar Controls (Language & Theme below header contract) */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                      {STORE_INFO.rating} ★
                    </span>
                    <span aria-hidden="true">·</span>
                    <span
                      className={
                        storeStatus.isOpen
                          ? 'text-emerald-700 dark:text-emerald-400 font-medium'
                          : 'text-rose-600 dark:text-rose-400 font-medium'
                      }
                    >
                      {lang === 'hi' ? storeStatus.labelHi : storeStatus.labelEn}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setLang((l) => (l === 'en' ? 'hi' : 'en'))}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1 hover:border-[#2874f0] cursor-pointer"
                    >
                      <Languages className="w-3.5 h-3.5 text-[#2874f0]" />
                      <span>{lang === 'hi' ? 'English' : 'हिंदी'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
                      aria-label="Toggle color theme"
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold flex items-center gap-1 hover:border-[#2874f0] cursor-pointer"
                    >
                      {theme === 'dark' ? (
                        <>
                          <Sun className="w-3.5 h-3.5 text-amber-400" />
                          <span>Light</span>
                        </>
                      ) : (
                        <>
                          <Moon className="w-3.5 h-3.5 text-slate-700" />
                          <span>Dark</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 dark:text-white leading-tight text-balance">
                  {lang === 'hi'
                    ? '3D में देखें और 1-डे डिलीवरी में नया 5G स्मार्टफोन मंगाएं'
                    : 'Inspect 5G Smartphones in 3D with 1-Day Kashipur Delivery'}
                </h1>

                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {lang === 'hi'
                    ? 'न्यू मनीष मोबाइल, नई सब्जी मंडी काशीपुर। Vivo, Samsung, Oppo, Realme, Redmi और boAt/Noise की असली एक्सेसरीज व त्वरित मोबाइल रिपेयरिंग।'
                    : 'Shop genuine Vivo, Samsung Galaxy, Oppo, Realme, Redmi, and Motorola 5G smartphones plus original boAt & Noise accessories with Cash on Delivery.'}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="#catalog"
                  className="min-h-[44px] px-5 py-2.5 rounded-xl bg-[#2874f0] hover:bg-[#1e5fd0] text-white text-sm font-semibold flex items-center gap-2 transition-colors"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{lang === 'hi' ? 'मोबाइल देखें' : 'Browse Catalog'}</span>
                </a>
                <a
                  href={`https://wa.me/${STORE_INFO.phoneRaw}?text=${encodeURIComponent(
                    'Hello New Manish Mobile, I want to enquire about a smartphone.',
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] text-slate-950 text-sm font-bold flex items-center gap-2 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={`tel:+${STORE_INFO.phoneRaw}`}
                  className="min-h-[44px] px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 text-sm font-semibold flex items-center gap-2 hover:border-[#2874f0] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#2874f0]" />
                  <span>{STORE_INFO.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Interactive 3D WebGL Smartphone Stage */}
          <div id="studio-3d" className="lg:col-span-6 flex flex-col">
            <PhoneShowcase3D
              product={active3DProduct}
              featuredProducts={featured3DProducts}
              onSelectProduct={setActive3DProduct}
              onOrderProduct={handleQuickOrder}
            />
          </div>
        </section>

        {/* FULL-WIDTH 4-COLUMN STORE GUARANTEES STRIP */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              title: lang === 'hi' ? '1-डे एक्सप्रेस डिलीवरी' : '1-Day Express Delivery',
              sub: lang === 'hi' ? 'काशीपुर में होम डिलीवरी' : 'Doorstep across Kashipur',
            },
            {
              title: lang === 'hi' ? 'नो कॉस्ट EMI उपलब्ध' : 'Zero-Cost EMI Options',
              sub: lang === 'hi' ? 'आसान मासिक किश्तें' : 'Instant in-store approval',
            },
            {
              title: lang === 'hi' ? 'पुराना फोन एक्सचेंज' : 'Smartphone Exchange',
              sub: lang === 'hi' ? 'पुरानी डिवाइस की बेस्ट कीमत' : 'Top value for your old phone',
            },
            {
              title: lang === 'hi' ? '100% ओरिजिनल वारंटी' : '100% Genuine Sealed Box',
              sub: lang === 'hi' ? 'आधिकारिक ब्रांड वारंटी' : 'Official brand GST invoice',
            },
          ].map((item) => (
            <div
              key={item.title}
              className="p-4 rounded-2xl bg-white dark:bg-[#131d33] border border-slate-200 dark:border-slate-800"
            >
              <p className="text-sm font-display font-semibold text-slate-900 dark:text-white">
                {item.title}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{item.sub}</p>
            </div>
          ))}
        </section>

        {/* PRODUCT CATALOG */}
        <section id="catalog" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-display font-bold text-slate-900 dark:text-white">
                {lang === 'hi'
                  ? 'स्मार्टफोन, एक्सेसरीज और रिपेयर'
                  : 'Smartphones, Accessories & Repair'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 tabular-nums mt-0.5">
                {filteredProducts.length}{' '}
                {lang === 'hi' ? 'उत्पाद उपलब्ध' : 'products available · Tap 3D to inspect'}
              </p>
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={
                  lang === 'hi'
                    ? 'Vivo, Samsung, Oppo, boAt खोजें...'
                    : 'Search Vivo, Samsung, Oppo, boAt...'
                }
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white dark:bg-[#131d33] border border-slate-200 dark:border-slate-800 text-sm outline-none focus:border-[#2874f0]"
              />
            </div>
          </div>

          {/* Interactive Brand & Category Filter Buttons */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {CATEGORIES.map((cat) => {
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#2874f0] text-white'
                      : 'bg-white dark:bg-[#131d33] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-800 hover:border-[#2874f0]'
                  }`}
                >
                  {lang === 'hi' ? cat.hiLabel : cat.label}
                </button>
              );
            })}
          </div>

          {/* Grid */}
          {filteredProducts.length === 0 ? (
            <div className="p-10 rounded-2xl bg-white dark:bg-[#131d33] border border-slate-200 dark:border-slate-800 text-center space-y-2">
              <p className="text-base font-display font-semibold">
                {lang === 'hi' ? 'कोई उत्पाद नहीं मिला' : 'No matching products found'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg bg-[#2874f0] text-white text-xs font-semibold cursor-pointer"
              >
                {lang === 'hi' ? 'सभी उत्पाद दिखाएं' : 'Reset Filters'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  lang={lang}
                  isWishlisted={wishlist.includes(product.id)}
                  isActive3D={active3DProduct.id === product.id}
                  onToggleWish={handleToggleWish}
                  onInspect3D={handleInspect3D}
                  onOpenDetails={setDetailProduct}
                  onQuickOrder={handleQuickOrder}
                />
              ))}
            </div>
          )}
        </section>

        {/* STORE HOURS & KASHIPUR MAP */}
        <section
          id="location"
          className="rounded-2xl bg-white dark:bg-[#131d33] border border-slate-200 dark:border-slate-800 p-5 sm:p-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            <div className="flex flex-col justify-between space-y-4">
              <div>
                <h2 className="text-xl font-display font-bold text-slate-900 dark:text-white">
                  {lang === 'hi'
                    ? 'स्टोर का समय और पता'
                    : 'Store Hours & Kashipur Showroom'}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-1 flex items-center gap-1.5">
                  <MapPin className="w-4 h-4 text-[#2874f0] shrink-0" />
                  <span>{STORE_INFO.address}</span>
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
                <table className="w-full text-xs sm:text-sm tabular-nums">
                  <tbody>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <td className="px-4 py-2.5 font-medium text-slate-600 dark:text-slate-300">
                        Monday – Tuesday
                      </td>
                      <td className="px-4 py-2.5 text-right font-semibold text-emerald-700 dark:text-emerald-400">
                        09:00 AM – 10:00 PM
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <td className="px-4 py-2.5 font-medium text-slate-600 dark:text-slate-300">
                        Wednesday
                      </td>
                      <td className="px-4 py-2.5 text-right font-semibold text-rose-600 dark:text-rose-400">
                        Closed
                      </td>
                    </tr>
                    <tr className="border-b border-slate-200 dark:border-slate-800">
                      <td className="px-4 py-2.5 font-medium text-slate-600 dark:text-slate-300">
                        Thursday – Sunday
                      </td>
                      <td className="px-4 py-2.5 text-right font-semibold text-emerald-700 dark:text-emerald-400">
                        09:00 AM – 10:00 PM
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-2.5 font-medium text-slate-600 dark:text-slate-300">
                        Phone & WhatsApp
                      </td>
                      <td className="px-4 py-2.5 text-right font-semibold">
                        <a
                          href={`tel:+${STORE_INFO.phoneRaw}`}
                          className="text-[#2874f0] dark:text-sky-400 hover:underline"
                        >
                          {STORE_INFO.phoneDisplay}
                        </a>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              <div className="flex-1 min-h-[210px] rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                <iframe
                  title="New Manish Mobile Kashipur Map"
                  loading="lazy"
                  className="w-full h-full min-h-[210px] border-0"
                  src="https://www.google.com/maps?q=New+Sabji+Mandi,+Kashipur,+Uttarakhand+244713&output=embed"
                />
              </div>
              <a
                href="https://www.google.com/maps/search/?api=1&query=New+Sabji+Mandi,+Kashipur,+Uttarakhand+244713"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-[#2874f0] hover:bg-[#1e5fd0] text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>{lang === 'hi' ? 'Google मैप दिशा देखें' : 'Open in Google Maps'}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* CLEAN FOOTER */}
      <footer className="mt-10 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0f172a] py-6 px-4 text-center text-xs text-slate-500 dark:text-slate-400">
        <p className="font-semibold text-slate-700 dark:text-slate-200">
          {STORE_INFO.name} · {STORE_INFO.address}
        </p>
        <p className="mt-1">
          Vivo · Samsung · Oppo · Realme · Redmi · Motorola · boAt & Noise · 1-Day Delivery
        </p>
      </footer>

      {/* THUMB-FRIENDLY COMPACT MOBILE BOTTOM NAVIGATION (< 15% aggregate sticky height) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-white/95 dark:bg-[#0f172a]/95 border-t border-slate-200 dark:border-slate-800 backdrop-blur-md grid grid-cols-4"
      >
        <a
          href={`tel:+${STORE_INFO.phoneRaw}`}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
        >
          <Phone className="w-4 h-4 text-emerald-600" />
          <span>{lang === 'hi' ? 'कॉल' : 'Call'}</span>
        </a>
        <a
          href="#studio-3d"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
        >
          <Box className="w-4 h-4 text-[#2874f0]" />
          <span>3D View</span>
        </a>
        <a
          href="#catalog"
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200"
        >
          <Search className="w-4 h-4 text-[#2874f0]" />
          <span>{lang === 'hi' ? 'मोबाइल' : 'Catalog'}</span>
        </a>
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4 text-[#fb641b]" />
          <span className="tabular-nums">
            {lang === 'hi' ? `बैग (${totalCartCount})` : `Bag (${totalCartCount})`}
          </span>
        </button>
      </nav>

      {/* TOAST */}
      {toastMsg && (
        <div className="fixed bottom-18 md:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold shadow-lg">
          {toastMsg}
        </div>
      )}

      {/* MODALS */}
      <ProductDetailModal
        product={detailProduct}
        lang={lang}
        onClose={() => setDetailProduct(null)}
        onInspect3D={handleInspect3D}
        onAddToCart={handleAddToCart}
        onOrderNow={handleQuickOrder}
      />

      <OrderCheckoutModal
        isOpen={cartOpen}
        items={cartItems}
        lang={lang}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
      />
    </div>
  );
}
