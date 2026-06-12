import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flame, Leaf } from 'lucide-react';
import { MENU } from '../data';
import { Reveal } from './Reveal';

export default function MenuSection() {
  const [active, setActive] = useState(MENU[0].id);
  const cat = MENU.find((c) => c.id === active)!;

  return (
    <section id="menu" className="relative py-24 md:py-32 bg-jamun-deep">
      <div className="mx-auto max-w-7xl px-5">
        <Reveal className="text-center">
          <p className="text-xs tracking-[0.35em] uppercase text-lime mb-3">Crafted Fresh</p>
          <h2 className="font-display text-[clamp(2.2rem,6vw,4.5rem)] font-bold text-cream">
            The <span className="italic text-lime">Menu</span>
          </h2>
          <p className="mt-3 text-cream/60 max-w-md mx-auto">Tap a category to explore. Every dish, pure veg &amp; made to order.</p>
        </Reveal>

        {/* Category pills */}
        <div className="mt-12 flex flex-wrap justify-center gap-2.5">
          {MENU.map((c) => (
            <button
              key={c.id}
              onClick={() => setActive(c.id)}
              className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${active === c.id ? 'text-jamun-deep' : 'text-cream/70 hover:text-cream'}`}
            >
              {active === c.id && (
                <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-lime" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
              )}
              <span className="relative z-10">{c.label}</span>
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.4fr]"
          >
            {/* Feature image */}
            <div className="relative overflow-hidden rounded-3xl min-h-[280px] lg:min-h-full">
              <img src={cat.image} alt={cat.label} className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-jamun-deep via-jamun-deep/30 to-transparent" />
              <div className="absolute bottom-0 p-7">
                <h3 className="font-display text-3xl font-bold text-cream">{cat.label}</h3>
                <p className="mt-1 text-cream/70 text-sm max-w-xs">{cat.tagline}</p>
              </div>
            </div>

            {/* Items */}
            <div className="grid sm:grid-cols-2 gap-3">
              {cat.items.map((it, i) => (
                <motion.div
                  key={it.name}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="group relative rounded-2xl glass-light p-5 hover:bg-white/[0.1] transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Leaf className="w-3.5 h-3.5 text-lime shrink-0" />
                      <h4 className="font-semibold text-cream leading-snug">{it.name}</h4>
                    </div>
                    <div className="font-display text-lg font-bold text-lime whitespace-nowrap">₹{it.price}</div>
                  </div>
                  <p className="mt-2 text-sm text-cream/55 leading-relaxed">{it.desc}</p>
                  {it.popular && (
                    <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-lime/15 border border-lime/30 px-2.5 py-1 text-[11px] font-semibold text-lime">
                      <Flame className="w-3 h-3" /> Popular
                    </span>
                  )}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
