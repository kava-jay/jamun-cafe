import { Instagram, MapPin, Clock, Phone } from 'lucide-react';
import { WHATSAPP, PHONE, MAPS, INSTAGRAM } from '../data';

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Menu', href: '#menu' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Bulk Orders', href: '#bulk' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative bg-charcoal pt-20 pb-28 lg:pb-12 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-lime/40 to-transparent" />
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <img src="/assets/logo-mark.png" alt="" className="w-12 h-12 object-contain" />
              <div>
                <div className="font-display text-2xl font-bold text-cream">The Jamun Cafe</div>
                <div className="text-[10px] tracking-[0.35em] text-lime uppercase">जामुन कैफे</div>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-cream/55 leading-relaxed">
              India&rsquo;s most refreshing jamun experience. Pure veg café in Kharadi, Pune &mdash; famous for signature jamun shots &amp; loaded sandwiches.
            </p>
            <div className="mt-6 flex gap-3">
              <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="grid place-items-center w-10 h-10 rounded-full glass-light text-cream hover:text-lime transition-colors"><Instagram className="w-5 h-5" /></a>
              <a href={WHATSAPP} target="_blank" rel="noreferrer" className="grid place-items-center w-10 h-10 rounded-full glass-light text-cream hover:text-lime transition-colors">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current"><path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.817 11.817 0 018.413 3.488 11.824 11.824 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 001.51 5.26l-.999 3.648 3.477-1.115z"/></svg>
              </a>
              <a href={PHONE} className="grid place-items-center w-10 h-10 rounded-full glass-light text-cream hover:text-lime transition-colors"><Phone className="w-5 h-5" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-cream mb-4">Quick Links</h4>
            <ul className="space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.href}><a href={l.href} className="text-cream/55 hover:text-lime transition-colors">{l.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-cream mb-4">Reach Us</h4>
            <ul className="space-y-3 text-cream/55">
              <li className="flex gap-2"><MapPin className="w-4 h-4 text-lime shrink-0 mt-0.5" /><a href={MAPS} target="_blank" rel="noreferrer" className="hover:text-lime transition-colors">Kharadi, Pune 411014</a></li>
              <li className="flex gap-2"><Clock className="w-4 h-4 text-lime shrink-0 mt-0.5" /> 4:00 PM – 12:00 AM, Daily</li>
              <li className="flex gap-2"><Phone className="w-4 h-4 text-lime shrink-0 mt-0.5" /><a href={PHONE} className="hover:text-lime transition-colors">+91 99999 88888</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-cream/40">
          <p>© {new Date().getFullYear()} The Jamun Cafe. All rights reserved.</p>
          <p>Made with 💜 in Pune · 100% Pure Veg</p>
        </div>
      </div>
    </footer>
  );
}
