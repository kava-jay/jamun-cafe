import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Reveal, RevealText } from './Reveal';

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y1 = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const y2 = useTransform(scrollYProgress, [0, 1], [-40, 40]);

  return (
    <section id="about" ref={ref} className="relative py-24 md:py-32 bg-cream text-jamun-deep overflow-hidden">
      <div className="absolute top-10 right-6 font-display text-[20vw] font-black text-jamun/[0.04] leading-none select-none pointer-events-none">JAMUN</div>
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Reveal>
              <p className="text-xs tracking-[0.35em] uppercase text-berry mb-4">Our Story</p>
            </Reveal>
            <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-bold leading-[1.05]">
              <RevealText text="Born from a love for the" />
              <span className="block italic text-berry"><RevealText text="humble jamun." delay={0.2} /></span>
            </h2>
            <Reveal delay={0.2}>
              <div className="mt-7 space-y-4 text-lg text-jamun-deep/70 max-w-xl leading-relaxed">
                <p>The Jamun Cafe began with one simple obsession — turning India’s most underrated fruit into something unforgettable. Tucked in the heart of <span className="font-semibold text-berry">Kharadi, Pune</span>, we set out to reinvent the classic jamun into chilled, vibrant shots that hit different.</p>
                <p>What started with jamun shots quickly grew into a full-blown café culture: griddle-fresh sandwiches, loaded snacks and late-night vibes — all <span className="font-semibold">100% pure vegetarian.</span></p>
                <p>Today we’re Kharadi’s favourite refreshment stop, open till midnight, serving the city its most refreshing jamun experience — one shot at a time.</p>
              </div>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="mt-8 flex gap-8">
                {[['6+', 'Signature Shots'], ['100%', 'Pure Veg'], ['12AM', 'Open Till']].map(([n, l]) => (
                  <div key={l}>
                    <div className="font-display text-3xl font-bold text-berry">{n}</div>
                    <div className="text-sm text-jamun-deep/60">{l}</div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <div className="relative h-[500px]">
            <motion.div style={{ y: y1 }} className="absolute left-0 top-0 w-[62%] aspect-[3/4] rounded-3xl overflow-hidden shadow-2xl">
              <img src="/about/cafe-interior.jpg" alt="Café interior" className="h-full w-full object-cover" />
            </motion.div>
            <motion.div style={{ y: y2 }} className="absolute right-0 bottom-0 w-[55%] aspect-square rounded-3xl overflow-hidden shadow-2xl border-4 border-cream">
              <img src="/about/jamun-bowl.jpg" alt="Fresh jamun" className="h-full w-full object-cover" />
            </motion.div>
            <motion.img style={{ y: y2 }} src="/assets/jamun-cluster.png" alt="" className="absolute -left-6 bottom-10 w-28 animate-float drop-shadow-2xl" />
          </div>
        </div>
      </div>
    </section>
  );
}
