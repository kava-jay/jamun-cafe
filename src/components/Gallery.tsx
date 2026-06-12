import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { Reveal } from './Reveal';
import { INSTAGRAM } from '../data';

const IMGS = [
  { src: '/gallery/g1.jpg', span: 'row-span-2' },
  { src: '/gallery/g2.jpg', span: '' },
  { src: '/gallery/g4.jpg', span: '' },
  { src: '/gallery/g5.jpg', span: 'row-span-2' },
  { src: '/gallery/g3.jpg', span: '' },
  { src: '/gallery/g6.jpg', span: '' },
];

export default function Gallery() {
  return (
    <section id="gallery" className="relative py-24 md:py-32 bg-jamun-deep">
      <div className="mx-auto max-w-7xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <Reveal>
            <p className="text-xs tracking-[0.35em] uppercase text-lime mb-3">@thejamuncafe</p>
            <h2 className="font-display text-[clamp(2rem,5vw,4rem)] font-bold text-cream leading-tight">
              The <span className="italic text-lime">Gram</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a href={INSTAGRAM} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-lime/40 px-5 py-2.5 text-sm font-semibold text-lime hover:bg-lime/10 transition-colors">
              <Instagram className="w-4 h-4" /> Follow us
            </a>
          </Reveal>
        </div>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[220px] gap-3">
          {IMGS.map((im, i) => (
            <motion.a
              key={i}
              href={INSTAGRAM}
              target="_blank"
              rel="noreferrer"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.6 }}
              className={`group relative overflow-hidden rounded-2xl ${im.span}`}
            >
              <img src={im.src} alt="" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-jamun/0 group-hover:bg-jamun/50 transition-colors duration-400 grid place-items-center">
                <Instagram className="w-8 h-8 text-cream opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all duration-400" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
