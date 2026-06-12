import { Reveal } from './Reveal';
import { Star } from 'lucide-react';

const ITEMS = [
  { name: 'Classic Jamun Shot', price: 69, img: '/menu/jamun-shot.jpg', tag: '#1 Best Seller' },
  { name: 'Cheese Volcano Loaded', price: 199, img: '/menu/loaded-sandwich.jpg', tag: 'Cheesy Favourite' },
  { name: 'Jamun Cafe Special Grill', price: 149, img: '/menu/sandwich.jpg', tag: 'Signature' },
  { name: 'Jamun Cold Coffee', price: 129, img: '/menu/beverage.jpg', tag: 'Trending' },
];

export default function BestSellers() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-b from-jamun-deep to-jamun">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="text-xs tracking-[0.35em] uppercase text-lime mb-3">Fan Favourites</p>
            <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-bold text-cream leading-tight">
              Best <span className="italic text-lime">Sellers</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a href="#menu" className="text-sm font-semibold text-lime hover:underline">See full menu →</a>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <Reveal key={it.name} delay={i * 0.08}>
              <div className="group relative overflow-hidden rounded-3xl bg-jamun-deep lift">
                <div className="relative h-64 overflow-hidden">
                  <img src={it.img} alt={it.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-jamun-deep via-transparent to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-lime px-3 py-1 text-[11px] font-bold text-jamun-deep">{it.tag}</span>
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1 text-lime">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-semibold text-cream">{it.name}</h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-display text-2xl font-bold text-lime">₹{it.price}</span>
                    <span className="text-xs text-cream/50">Pure Veg</span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
