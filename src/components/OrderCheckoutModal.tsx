import {useState} from 'react';
import {MessageCircle, Minus, Plus, Trash2, Truck, X} from 'lucide-react';
import {STORE_INFO, type Product} from '@/src/data/products';
import {
  buildWhatsAppOrderUrl,
  formatINR,
  getTomorrowIST,
  type Language,
} from '@/src/utils/storeHelpers';

export interface CartItem {
  product: Product;
  qty: number;
}

interface OrderCheckoutModalProps {
  isOpen: boolean;
  items: CartItem[];
  lang: Language;
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
}

export default function OrderCheckoutModal({
  isOpen,
  items,
  lang,
  onClose,
  onUpdateQty,
  onRemoveItem,
}: OrderCheckoutModalProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Cash on Delivery (COD)');

  if (!isOpen) return null;

  const totalAmount = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const tomorrow = getTomorrowIST();
  const waUrl = buildWhatsAppOrderUrl({
    items,
    customerName,
    customerPhone,
    address,
    paymentMethod,
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/75 flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg max-h-[92vh] bg-white dark:bg-[#131d33] text-slate-900 dark:text-slate-100 rounded-t-2xl sm:rounded-2xl overflow-y-auto border border-slate-200 dark:border-slate-800 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between px-4 py-3 bg-[#2874f0] text-white">
          <h3 className="text-sm font-display font-semibold flex items-center gap-2">
            <MessageCircle className="w-4 h-4" />
            {lang === 'hi' ? '1-डे डिलीवरी WhatsApp ऑर्डर' : 'Order Summary · 1-Day Delivery'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="w-9 h-9 rounded-full bg-black/20 hover:bg-black/30 flex items-center justify-center cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 space-y-4">
          {items.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <p className="text-base font-display font-semibold">
                {lang === 'hi' ? 'आपका ऑर्डर बैग खाली है' : 'Your order bag is empty'}
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {lang === 'hi'
                  ? 'ऑर्डर करने के लिए कोई भी स्मार्टफोन या एक्सेसरीज चुनें।'
                  : 'Select any smartphone, accessory, or repair service to place an order.'}
              </p>
            </div>
          ) : (
            <>
              {/* Itemized Cart List */}
              <div className="space-y-2.5">
                {items.map(({product, qty}) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-14 h-14 object-contain rounded-lg bg-white p-1 shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs sm:text-sm font-semibold truncate">{product.name}</p>
                      <p className="text-xs sm:text-sm font-bold text-emerald-700 dark:text-emerald-400 tabular-nums mt-0.5">
                        {formatINR(product.price * qty)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, -1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 rounded-lg border border-slate-300 dark:border-slate-700 flex items-center justify-center hover:border-[#2874f0] cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm font-bold tabular-nums">{qty}</span>
                      <button
                        type="button"
                        onClick={() => onUpdateQty(product.id, 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 rounded-lg border border-slate-300 dark:border-slate-700 flex items-center justify-center hover:border-[#2874f0] cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        aria-label="Remove item"
                        className="w-8 h-8 rounded-lg text-slate-400 hover:text-rose-500 flex items-center justify-center cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Total Strip */}
              <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/70 text-sm font-semibold tabular-nums">
                <span>{lang === 'hi' ? 'कुल राशि' : 'Total Payable'}</span>
                <span className="text-lg font-display font-bold text-slate-900 dark:text-white">
                  {formatINR(totalAmount)}
                </span>
              </div>

              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-medium">
                <Truck className="w-4 h-4 shrink-0" />
                <span>
                  {lang === 'hi'
                    ? `1-डे डिलीवरी: कल (${tomorrow}) काशीपुर में`
                    : `1-Day Delivery: Tomorrow (${tomorrow}) in Kashipur`}
                </span>
              </div>

              {/* Delivery Form */}
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    {lang === 'hi' ? 'आपका पूरा नाम *' : 'Your Full Name *'}
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={lang === 'hi' ? 'पूरा नाम दर्ज करें' : 'Enter full name'}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm outline-none focus:border-[#2874f0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    {lang === 'hi' ? 'मोबाइल नंबर *' : 'Mobile Number *'}
                  </label>
                  <input
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm outline-none focus:border-[#2874f0] tabular-nums"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    {lang === 'hi' ? 'काशीपुर में डिलीवरी पता *' : 'Delivery Address in Kashipur *'}
                  </label>
                  <input
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Gali / Mohalla, Kashipur"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm outline-none focus:border-[#2874f0]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    {lang === 'hi' ? 'पेमेंट का तरीका' : 'Payment Method'}
                  </label>
                  <select
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm outline-none focus:border-[#2874f0]"
                  >
                    <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
                    <option value="UPI / Online Payment">UPI / Online Payment</option>
                    <option value="Store Pickup (New Sabji Mandi)">
                      Store Pickup (New Sabji Mandi)
                    </option>
                  </select>
                </div>
              </div>

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {lang === 'hi'
                    ? `WhatsApp पर ऑर्डर भेजें (${STORE_INFO.phoneDisplay})`
                    : `Send Order on WhatsApp (${STORE_INFO.phoneDisplay})`}
                </span>
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
