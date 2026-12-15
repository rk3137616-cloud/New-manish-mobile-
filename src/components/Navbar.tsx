import {ShoppingBag} from 'lucide-react';
import {STORE_INFO} from '@/src/data/products';
import type {Language} from '@/src/utils/storeHelpers';

interface NavbarProps {
  lang: Language;
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({lang, cartCount, onOpenCart}: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 h-13 md:h-15 bg-white/95 dark:bg-[#0f172a]/95 border-b border-slate-200 dark:border-slate-800 backdrop-blur-md">
      <div className="max-w-6xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
        <a
          href="#top"
          className="text-base sm:text-lg font-display font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
        >
          {STORE_INFO.name}
        </a>

        <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
          <a
            href="#studio-3d"
            className="hover:text-[#2874f0] dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'hi' ? '3D शोकेस' : '3D Showcase'}
          </a>
          <a
            href="#catalog"
            className="hover:text-[#2874f0] dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'hi' ? 'मोबाइल और डील्स' : 'Mobiles'}
          </a>
          <a
            href="#catalog"
            onClick={() => {
              window.dispatchEvent(new CustomEvent('nmm:select-category', {detail: 'services'}));
            }}
            className="hover:text-[#2874f0] dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'hi' ? 'रिपेयर सर्विस' : 'Repair'}
          </a>
          <a
            href="#location"
            className="hover:text-[#2874f0] dark:hover:text-sky-400 transition-colors whitespace-nowrap shrink-0"
          >
            {lang === 'hi' ? 'स्टोर लोकेशन' : 'Visit Store'}
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenCart}
          className="px-4 py-2 rounded-lg bg-[#2874f0] hover:bg-[#1e5fd0] text-white text-xs sm:text-sm font-semibold flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
        >
          <ShoppingBag className="w-4 h-4" />
          <span className="tabular-nums">
            {lang === 'hi' ? `ऑर्डर बैग (${cartCount})` : `Order Bag (${cartCount})`}
          </span>
        </button>
      </div>
    </header>
  );
}
