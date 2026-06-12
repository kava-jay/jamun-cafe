import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

interface Fruit {
  src: string;
  size: number;
  top: string;
  left: string;
  delay: number;
  speed: number;
  rotate: number;
}

const FRUITS: Fruit[] = [
  { src: '/assets/jamun-fruit.png', size: 110, top: '12%', left: '6%', delay: 0, speed: -120, rotate: -12 },
  { src: '/assets/jamun-cluster.png', size: 150, top: '20%', left: '78%', delay: 1.2, speed: -200, rotate: 8 },
  { src: '/assets/jamun-fruit.png', size: 70, top: '60%', left: '14%', delay: 0.6, speed: -80, rotate: 18 },
  { src: '/assets/jamun-fruit.png', size: 90, top: '70%', left: '85%', delay: 1.8, speed: -160, rotate: -20 },
  { src: '/assets/jamun-cluster.png', size: 80, top: '42%', left: '90%', delay: 0.3, speed: -60, rotate: 5 },
];

export default function FloatingJamun() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });

  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 overflow-hidden">
      {FRUITS.map((f, i) => (
        <Item key={i} fruit={f} progress={scrollYProgress} />
      ))}
    </div>
  );
}

function Item({ fruit, progress }: { fruit: Fruit; progress: ReturnType<typeof useScroll>['scrollYProgress'] }) {
  const y = useTransform(progress, [0, 1], [0, fruit.speed]);
  return (
    <motion.div
      style={{ y, top: fruit.top, left: fruit.left, width: fruit.size }}
      className="absolute"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 0.9, scale: 1 }}
      transition={{ delay: fruit.delay + 1, duration: 1, ease: 'easeOut' }}
    >
      <div className="animate-float" style={{ animationDelay: `${fruit.delay}s` }}>
        <img
          src={fruit.src}
          alt=""
          style={{ rotate: `${fruit.rotate}deg`, filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.5))' }}
          className="w-full h-auto"
        />
      </div>
    </motion.div>
  );
}
