import { Reveal } from './Reveal';
import { SWIGGY, ZOMATO, WHATSAPP } from '../data';
import { ArrowUpRight } from 'lucide-react';

const PLATFORMS = [
  { name: 'Swiggy', href: SWIGGY, color: '#FC8019', sub: 'Fast delivery across Kharadi', emoji: '\u{1F6F5}' },
  { name: 'Zomato', href: ZOMATO, color: '#E23744', sub: 'Order in a couple of taps', emoji: '\u{1F37D}\uFE0F' },
  { name: 'WhatsApp', href: WHATSAPP, color: '#25D366', sub: 'Direct order, no app needed', emoji: '\u{1F4AC}' },
];

export default function OrderOnline() {
  return (
    <section className="relative py-24 md:py-32 bg-jamun">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center">
          <p className="text-xs tracking-[0.35em] uppercase text-lime mb-3">Craving Right Now?</p>
          <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-bold text-cream">
            Order <span className="italic text-lime">Online</span>
          </h2>
          <p className="mt-3 text-cream/65 max-w-md mx-auto">Get your jamun fix delivered hot &amp; fresh, wherever you are in Pune.</p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PLATFORMS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.1}>
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="group relative flex h-56 flex-col justify-between overflow-hidden rounded-3xl p-7 lift"
                style={{ background: `linear-gradient(135deg, ${p.color}, ${p.color}cc)` }}
              >
                <div className="absolute -right-8 -bottom-8 text-[9rem] opacity-20 group-hover:scale-110 transition-transform duration-500">{p.emoji}</div>
                <div className="relative flex items-center justify-between">
                  <span className="text-4xl">{p.emoji}</span>
                  <ArrowUpRight className="w-7 h-7 text-white group-hover:rotate-45 transition-transform duration-300" />
                </div>
                <div className="relative">
                  <h3 className="font-display text-3xl font-bold text-white">{p.name}</h3>
                  <p className="mt-1 text-white/85">{p.sub}</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
