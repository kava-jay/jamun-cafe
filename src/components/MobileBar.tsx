import { Phone, MessageCircle, Navigation, ShoppingBag } from 'lucide-react';
import { WHATSAPP, PHONE, MAPS, SWIGGY } from '../data';

const ITEMS = [
  { icon: Phone, label: 'Call', href: PHONE, color: 'text-cream' },
  { icon: MessageCircle, label: 'WhatsApp', href: WHATSAPP, color: 'text-[#25D366]' },
  { icon: Navigation, label: 'Directions', href: MAPS, color: 'text-cream' },
  { icon: ShoppingBag, label: 'Order', href: SWIGGY, color: 'text-lime' },
];

export default function MobileBar() {
  return (
    <div className="fixed bottom-0 inset-x-0 z-50 lg:hidden">
      <div className="mx-3 mb-3 grid grid-cols-4 rounded-2xl glass overflow-hidden">
        {ITEMS.map((it) => (
          <a
            key={it.label}
            href={it.href}
            target={it.href.startsWith('http') ? '_blank' : undefined}
            rel="noreferrer"
            className="flex flex-col items-center gap-1 py-2.5 active:bg-white/10 transition-colors"
          >
            <it.icon className={`w-5 h-5 ${it.color}`} />
            <span className="text-[10px] font-medium text-cream/80">{it.label}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
