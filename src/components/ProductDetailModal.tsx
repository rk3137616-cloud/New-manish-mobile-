import {Box, MessageCircle, ShoppingBag, Truck, X} from 'lucide-react';
import {STORE_INFO, type Product} from '@/src/data/products';
import {formatINR, getTomorrowIST, type Language} from '@/src/utils/storeHelpers';

interface ProductDetailModalProps {
  product: Product | null;
  lang: Language;
  onClose: () => void;
  onInspect3D: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onOrderNow: (product: Product) => void;
}

export default function ProductDetailModal({
  product,
  lang,
  onClose,
  onInspect3D,
  onAddToCart,
  onOrderNow,
}: ProductDetailModalProps) {
  if (!product) return null;

  const tomorrow = getTomorrowIST();
  const discountPct =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;
  const priceText =
    product.category === 'services'
      ? `${lang === 'hi' ? 'शुरुआत' : 'From'} ${formatINR(product.price)}`
      : formatINR(product.price);

  const directWaUrl = `https://wa.me/${STORE_INFO.phoneRaw}?text=${encodeURIComponent(
    `Hello ${STORE_INFO.name} (Kashipur),\nI want to order *${product.name}* (${priceText}).\n1-Day Delivery by ${tomorrow}.\nPlease confirm.`,
  )}`;

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl max-h-[92vh] bg-white dark:bg-[#131d33] text-slate-900 dark:text-slate-100 rounded-t-2xl sm:rounded-2xl overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-[#2874f0] text-white">
          <h3 className="text-sm font-display font-semibold truncate">
            {product.brand} · {lang === 'hi' ? 'पूरी जानकारी' : 'Specifications'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="w-9 h-9 rounded-full bg-black/20 hover:bg-black/30 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Image Stage */}
        <div className="relative h-56 bg-slate-50 dark:bg-slate-900/70 flex items-center justify-center p-6 border-b border-slate-200 dark:border-slate-800">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="max-h-full max-w-full object-contain"
          />
          <button
            type="button"
            onClick={() => {
              onInspect3D(product);
              onClose();
            }}
            className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold flex items-center gap-1.5 cursor-pointer hover:bg-slate-800"
          >
            <Box className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? '3D में देखें' : 'View in 3D'}</span>
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400 flex items-center gap-2 tabular-nums">
              <span className="text-[#2874f0] dark:text-sky-400 font-semibold">{product.brand}</span>
              <span>·</span>
              <span>{product.rating} ★ ({product.reviews})</span>
            </div>
            <h2 className="text-lg sm:text-xl font-display font-bold mt-1 leading-snug">
              {product.name}
            </h2>
          </div>

          <div className="flex items-baseline gap-2.5 flex-wrap tabular-nums">
            <span className="text-2xl font-display font-bold">{priceText}</span>
            {product.mrp > product.price && (
              <span className="text-sm text-slate-400 line-through">{formatINR(product.mrp)}</span>
            )}
            {discountPct > 0 && (
              <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                {discountPct}% off
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs sm:text-sm font-medium">
            <Truck className="w-4 h-4 shrink-0" />
            <span>
              {lang === 'hi'
                ? `1-डे डिलीवरी: आज ऑर्डर करें, कल (${tomorrow}) काशीपुर में पाएं`
                : `1-Day Delivery: Order today, receive by ${tomorrow} in Kashipur`}
            </span>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{product.desc}</p>

          {/* Specs Table */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
            <table className="w-full text-xs sm:text-sm">
              <tbody>
                {product.specs.map(([key, val]) => (
                  <tr
                    key={key}
                    className="border-b last:border-b-0 border-slate-200 dark:border-slate-800"
                  >
                    <td className="w-2/5 px-3.5 py-2.5 bg-slate-50 dark:bg-slate-900/50 text-slate-500 dark:text-slate-400 font-medium">
                      {key}
                    </td>
                    <td className="px-3.5 py-2.5 font-semibold text-slate-800 dark:text-slate-100 tabular-nums">
                      {val}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* CTA Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            <button
              type="button"
              onClick={() => {
                onAddToCart(product);
                onClose();
              }}
              className="min-h-[44px] px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 font-semibold text-sm flex items-center justify-center gap-1.5 hover:border-[#2874f0] cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{lang === 'hi' ? 'बैग में जोड़ें' : 'Add to Bag'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOrderNow(product);
              }}
              className="min-h-[44px] px-3 py-2.5 rounded-xl bg-[#fb641b] hover:bg-[#e55612] text-white font-semibold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>{lang === 'hi' ? 'अभी खरीदें' : 'Buy Now (1-Day)'}</span>
            </button>
            <a
              href={directWaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-3 py-2.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] text-slate-950 font-bold text-sm flex items-center justify-center gap-1.5"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
