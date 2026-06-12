import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Star, MapPin, Leaf, ChevronDown } from 'lucide-react';
import FloatingJamun from './FloatingJamun';
import Magnetic from './Magnetic';
import { MAPS, SWIGGY } from '../data';

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const yText = useTransform(scrollYProgress, [0, 1], [0, 140]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const scaleVid = useTransform(scrollYProgress, [0, 1], [1, 1.18]);

  return (
    <section id="home" ref={ref} className="relative min-h-[100svh] w-full overflow-hidden flex items-center">
      {/* Video bg */}
      <motion.div style={{ scale: scaleVid }} className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="h-full w-full object-cover"
          poster="/menu/jamun-shot.jpg"
        >
          <source src="/videos/hero.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-gradient-to-b from-jamun-deep/80 via-jamun/60 to-jamun-deep" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,transparent,rgba(46,12,48,0.7))]" />
      </motion.div>

      <FloatingJamun />

      <motion.div style={{ y: yText, opacity }} className="relative z-10 mx-auto max-w-6xl px-5 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.7 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs tracking-[0.25em] uppercase text-lime"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
          Kharadi, Pune · Open 4 PM – 12 AM
        </motion.div>

        <h1 className="mt-6 font-display font-black leading-[0.92] tracking-tight">
          <span className="block text-[clamp(2.6rem,9vw,7rem)] text-cream">
            {'India\u2019s Most'.split(' ').map((w, i) => (
              <motion.span key={i} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }} className="inline-block mr-3">{w}</motion.span>
            ))}
          </span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="block text-[clamp(2.6rem,9vw,7rem)] italic text-lime"
            style={{ fontStyle: 'italic' }}
          >
            Refreshing Jamun
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="block text-[clamp(2.6rem,9vw,7rem)] text-cream"
          >
            Experience
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="mx-auto mt-6 max-w-xl text-base md:text-lg text-cream/75"
        >
          Pure veg café famous for signature <span className="text-lime">Jamun Shots</span> &amp; loaded sandwiches. Crafted fresh, served chilled, made for the gram.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.75, duration: 0.8 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3"
        >
          <Magnetic>
            <a href="#menu" className="inline-flex items-center gap-2 rounded-full bg-lime px-7 py-3.5 font-semibold text-jamun-deep hover:scale-105 transition-transform">
              View Menu
            </a>
          </Magnetic>
          <Magnetic>
            <a href={SWIGGY} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 font-semibold text-jamun-deep hover:scale-105 transition-transform">
              Order Online
            </a>
          </Magnetic>
          <Magnetic>
            <a href={MAPS} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-3.5 font-semibold text-cream hover:bg-cream/10 transition-colors">
              Visit Cafe
            </a>
          </Magnetic>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-3 md:gap-4"
        >
          <div className="flex items-center gap-2 rounded-full glass px-4 py-2">
            <div className="flex">
              {[1,2,3,4].map(i => <Star key={i} className="w-3.5 h-3.5 fill-lime text-lime" />)}
              <Star className="w-3.5 h-3.5 text-lime" />
            </div>
            <span className="text-sm font-semibold text-cream">4.2</span>
            <span className="text-xs text-cream/60">Google</span>
          </div>
          <div className="flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-cream/85">
            <MapPin className="w-4 h-4 text-lime" /> Kharadi, Pune
          </div>
          <div className="flex items-center gap-2 rounded-full bg-lime/15 border border-lime/40 px-4 py-2 text-sm font-medium text-lime">
            <Leaf className="w-4 h-4" /> 100% Pure Veg
          </div>
        </motion.div>
      </motion.div>

      <motion.div
        style={{ opacity }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-cream/60"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </motion.div>
    </section>
  );
}
