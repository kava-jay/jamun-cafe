import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { REVIEWS } from '../data';
import { Reveal } from './Reveal';

export default function Reviews() {
  const [idx, setIdx] = useState(0);
  const perView = 3;

  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % REVIEWS.length), 3500);
    return () => clearInterval(t);
  }, []);

  const visible = Array.from({ length: perView }, (_, i) => REVIEWS[(idx + i) % REVIEWS.length]);

  return (
    <section id="reviews" className="relative py-24 md:py-32 bg-cream text-jamun-deep overflow-hidden">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid items-center gap-8 md:grid-cols-2">
          <Reveal>
            <p className="text-xs tracking-[0.35em] uppercase text-berry mb-3">Loved in Pune</p>
            <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-tight">
              What our <span className="italic text-berry">guests</span> say.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex items-center gap-5 md:justify-end">
              <div className="text-center">
                <div className="font-display text-6xl font-black text-berry">4.2</div>
                <div className="flex justify-center gap-0.5 mt-1">
                  {[1,2,3,4].map(s => <Star key={s} className="w-4 h-4 fill-berry text-berry" />)}
                  <Star className="w-4 h-4 text-berry" />
                </div>
                <div className="text-sm text-jamun-deep/60 mt-1">Google Rating</div>
              </div>
              <div className="h-16 w-px bg-jamun-deep/15" />
              <div>
                <div className="font-display text-3xl font-bold">500+</div>
                <div className="text-sm text-jamun-deep/60">Happy reviews</div>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((r) => (
              <motion.div
                key={r.name + idx}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="relative rounded-3xl bg-white p-7 shadow-[0_10px_40px_-15px_rgba(74,21,75,0.25)]"
              >
                <Quote className="w-9 h-9 text-lime" />
                <p className="mt-3 text-jamun-deep/80 leading-relaxed">“{r.text}”</p>
                <div className="mt-5 flex items-center gap-3">
                  <div className="grid place-items-center w-11 h-11 rounded-full bg-gradient-to-br from-berry to-jamun text-cream font-display font-bold">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-semibold">{r.name}</div>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: r.rating }).map((_, s) => <Star key={s} className="w-3 h-3 fill-lime-deep text-lime-deep" />)}
                      <span className="ml-1 text-xs text-jamun-deep/50">{r.tag}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <div className="mt-8 flex justify-center gap-2">
          {REVIEWS.map((_, i) => (
            <button key={i} onClick={() => setIdx(i)} className={`h-2 rounded-full transition-all ${i === idx ? 'w-8 bg-berry' : 'w-2 bg-jamun-deep/20'}`} aria-label={`Go to review ${i + 1}`} />
          ))}
        </div>
      </div>
    </section>
  );
}
