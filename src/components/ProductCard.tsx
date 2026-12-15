import {Box, Eye, Heart, MessageCircle, ShoppingBag} from 'lucide-react';
import type {Product} from '@/src/data/products';
import {formatINR, type Language} from '@/src/utils/storeHelpers';

interface ProductCardProps {
  product: Product;
  lang: Language;
  isWishlisted: boolean;
  isActive3D: boolean;
  onToggleWish: (id: string) => void;
  onInspect3D: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
  onQuickOrder: (product: Product) => void;
}

export default function ProductCard({
  product,
  lang,
  isWishlisted,
  isActive3D,
  onToggleWish,
  onInspect3D,
  onOpenDetails,
  onQuickOrder,
}: ProductCardProps) {
  const discountPct =
    product.mrp > product.price
      ? Math.round(((product.mrp - product.price) / product.mrp) * 100)
      : 0;

  const priceDisplay =
    product.category === 'services'
      ? `${lang === 'hi' ? 'शुरुआत' : 'From'} ${formatINR(product.price)}`
      : formatINR(product.price);

  return (
    <article
      className={`group flex flex-col rounded-2xl bg-white dark:bg-[#131d33] border transition-transform duration-150 hover:-translate-y-0.5 overflow-hidden ${
        isActive3D
          ? 'border-[#2874f0] ring-1 ring-[#2874f0]/40'
          : 'border-slate-200 dark:border-slate-800'
      }`}
    >
      {/* Image Canvas */}
      <div
        onClick={() => onOpenDetails(product)}
        className="relative h-52 sm:h-56 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-center p-4 cursor-pointer overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain transition-transform duration-200 group-hover:scale-[1.03]"
        />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleWish(product.id);
          }}
          aria-label={`Save ${product.name} to wishlist`}
          className="absolute top-2.5 right-2.5 w-10 h-10 rounded-full bg-white/95 dark:bg-slate-800/95 border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 hover:text-rose-500 transition-colors cursor-pointer"
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
        </button>
      </div>

      {/* Card Body */}
      <div className="p-4 flex flex-col flex-1 gap-2">
        {/* Clean Unboxed Metadata */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
          <span className="font-semibold text-[#2874f0] dark:text-sky-400">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span>{product.rating} ★</span>
          <span aria-hidden="true">·</span>
          <span>{product.reviews}</span>
        </div>

        <h3
          onClick={() => onOpenDetails(product)}
          className="text-sm sm:text-[15px] font-display font-semibold text-slate-900 dark:text-white leading-snug line-clamp-2 cursor-pointer hover:text-[#2874f0] dark:hover:text-sky-400 transition-colors"
        >
          {product.name}
        </h3>

        <ul className="space-y-1 text-xs text-slate-600 dark:text-slate-300 mt-0.5">
          {product.bullets.slice(0, 3).map((b) => (
            <li key={b} className="truncate">
              · {b}
            </li>
          ))}
        </ul>

        {/* Price Block */}
        <div className="mt-auto pt-3 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex items-baseline gap-2 flex-wrap tabular-nums">
            <span className="text-lg font-display font-bold text-slate-900 dark:text-white">
              {priceDisplay}
            </span>
            {product.mrp > product.price && (
              <span className="text-xs text-slate-400 line-through">{formatINR(product.mrp)}</span>
            )}
            {discountPct > 0 && (
              <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {discountPct}% off
              </span>
            )}
          </div>
          <p className="text-[11px] font-medium text-emerald-700 dark:text-emerald-400 mt-0.5">
            {lang === 'hi' ? 'फ्री 1-डे होम डिलीवरी' : 'Free 1-Day Delivery · COD'}
          </p>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-3 gap-1.5 pt-2">
          <button
            type="button"
            onClick={() => onInspect3D(product)}
            className={`min-h-[40px] px-2 rounded-lg text-xs font-semibold border flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer transition-colors ${
              isActive3D
                ? 'bg-[#2874f0] text-white border-[#2874f0]'
                : 'bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:border-[#2874f0]'
            }`}
          >
            <Box className="w-3.5 h-3.5" />
            <span>3D</span>
          </button>
          <button
            type="button"
            onClick={() => onOpenDetails(product)}
            className="min-h-[40px] px-2 rounded-lg text-xs font-semibold bg-slate-50 dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:border-[#2874f0] flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>{lang === 'hi' ? 'विवरण' : 'Specs'}</span>
          </button>
          <button
            type="button"
            onClick={() => onQuickOrder(product)}
            className="min-h-[40px] px-2 rounded-lg text-xs font-semibold bg-[#fb641b] hover:bg-[#e55612] text-white flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer transition-colors"
          >
            {product.category === 'services' ? (
              <MessageCircle className="w-3.5 h-3.5" />
            ) : (
              <ShoppingBag className="w-3.5 h-3.5" />
            )}
            <span>{lang === 'hi' ? 'ऑर्डर' : 'Buy'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
