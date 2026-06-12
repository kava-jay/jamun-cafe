import { Sparkles, Leaf, Sandwich, Moon, Bike } from 'lucide-react';
import { Reveal } from './Reveal';

const ITEMS = [
  { icon: Sparkles, title: 'Best Jamun Shots', desc: 'Fresh-pressed jamun crafted into 6+ signature shots you won\u2019t find anywhere else.', num: '01' },
  { icon: Leaf, title: '100% Pure Veg', desc: 'Every single item on our menu is purely vegetarian — no compromises, ever.', num: '02' },
  { icon: Sandwich, title: 'Fresh Sandwiches', desc: 'Grilled to order with premium veggies, melty cheese and our secret chutney.', num: '03' },
  { icon: Moon, title: 'Late Night Caf\u00e9', desc: 'Open till midnight — your go-to spot for late evening cravings & hangouts.', num: '04' },
  { icon: Bike, title: 'Swiggy & Zomato', desc: 'Craving from home? We deliver hot &amp; fresh across Kharadi and nearby.', num: '05' },
];

export default function WhyUs() {
  return (
    <section className="relative py-24 md:py-32 bg-jamun-deep">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal>
          <p className="text-xs tracking-[0.35em] uppercase text-lime mb-3">Why The Jamun Cafe</p>
          <h2 className="font-display text-[clamp(2rem,5vw,3.8rem)] font-bold leading-tight text-cream max-w-2xl">
            Five reasons you’ll <span className="italic text-lime">keep coming</span> back.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ITEMS.map((it, i) => (
            <Reveal key={it.title} delay={i * 0.08}>
              <div className="group relative h-full overflow-hidden rounded-3xl glass-light p-7 lift">
                <div className="absolute -right-6 -top-8 font-display text-8xl font-black text-white/[0.04] group-hover:text-lime/10 transition-colors">{it.num}</div>
                <div className="relative">
                  <div className="grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br from-berry to-jamun group-hover:from-lime group-hover:to-lime-deep transition-colors duration-500">
                    <it.icon className="w-6 h-6 text-cream group-hover:text-jamun-deep transition-colors duration-500" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-cream">{it.title}</h3>
                  <p className="mt-2 text-cream/65 leading-relaxed" dangerouslySetInnerHTML={{ __html: it.desc }} />
                </div>
              </div>
            </Reveal>
          ))}
          <Reveal delay={0.4}>
            <div className="flex h-full flex-col justify-center rounded-3xl bg-gradient-to-br from-lime to-lime-deep p-7 text-jamun-deep">
              <div className="font-display text-5xl font-black">4.2★</div>
              <p className="mt-2 font-semibold">Rated by 100s of happy Punekars on Google.</p>
              <a href="#reviews" className="mt-4 inline-flex w-fit items-center gap-2 rounded-full bg-jamun-deep px-5 py-2.5 text-sm font-semibold text-cream">Read Reviews</a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
