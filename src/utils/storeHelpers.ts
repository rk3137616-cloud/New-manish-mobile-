import {STORE_INFO, type Product} from '@/src/data/products';

export type Language = 'en' | 'hi';

export interface StoreStatus {
  isOpen: boolean;
  isWednesday: boolean;
  labelEn: string;
  labelHi: string;
}

export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function getTomorrowIST(): string {
  try {
    const now = new Date();
    const ist = new Date(now.toLocaleString('en-US', {timeZone: 'Asia/Kolkata'}));
    ist.setDate(ist.getDate() + 1);
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return `${days[ist.getDay()]}, ${ist.getDate()} ${months[ist.getMonth()]}`;
  } catch {
    return 'Tomorrow';
  }
}

export function getStoreStatusIST(): StoreStatus {
  try {
    const now = new Date();
    const ist = new Date(now.toLocaleString('en-US', {timeZone: 'Asia/Kolkata'}));
    const day = ist.getDay();
    const hour = ist.getHours();
    const isWednesday = day === 3;
    const isOpen = !isWednesday && hour >= 9 && hour < 22;

    if (isWednesday) {
      return {
        isOpen: false,
        isWednesday: true,
        labelEn: 'Closed Today (Wednesday)',
        labelHi: 'आज बंद है (बुधवार)',
      };
    }
    if (isOpen) {
      return {
        isOpen: true,
        isWednesday: false,
        labelEn: 'Open Now · Until 10:00 PM',
        labelHi: 'अभी खुला है · रात 10 बजे तक',
      };
    }
    return {
      isOpen: false,
      isWednesday: false,
      labelEn: 'Closed · Opens 9:00 AM',
      labelHi: 'बंद है · सुबह 9 बजे खुलेगा',
    };
  } catch {
    return {
      isOpen: true,
      isWednesday: false,
      labelEn: '09:00 AM – 10:00 PM',
      labelHi: 'सुबह 9:00 – रात 10:00',
    };
  }
}

export function buildWhatsAppOrderUrl(params: {
  items: {product: Product; qty: number}[];
  customerName: string;
  customerPhone: string;
  address: string;
  paymentMethod: string;
}): string {
  const {items, customerName, customerPhone, address, paymentMethod} = params;
  const deliveryDate = getTomorrowIST();
  const totalAmount = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);

  const itemLines = items
    .map(
      (item, idx) =>
        `${idx + 1}. *${item.product.name}* × ${item.qty} = ${formatINR(item.product.price * item.qty)}`,
    )
    .join('\n');

  const msg = [
    `*NEW ORDER — ${STORE_INFO.name.toUpperCase()} (KASHIPUR)*`,
    '',
    itemLines,
    `*Total:* ${formatINR(totalAmount)}`,
    '',
    `*Customer:* ${customerName.trim() || '[Customer Name]'}`,
    `*Mobile:* ${customerPhone.trim() || '[Mobile Number]'}`,
    `*Address:* ${address.trim() || '[Address in Kashipur]'}`,
    `*Payment:* ${paymentMethod}`,
    `*Delivery:* 1-Day Express Delivery (By ${deliveryDate})`,
    '',
    'Please confirm my order.',
  ].join('\n');

  return `https://wa.me/${STORE_INFO.phoneRaw}?text=${encodeURIComponent(msg)}`;
}

export function safeLocalGet(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function safeLocalSet(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore storage errors
  }
}
