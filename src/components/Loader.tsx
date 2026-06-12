import { motion } from 'framer-motion';

export default function Loader({ done }: { done: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: done ? 0 : 1 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      style={{ pointerEvents: done ? 'none' : 'all' }}
      className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-[#2e0c30]"
    >
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: done ? 1.4 : 1, opacity: done ? 0 : 1 }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        <img src="/assets/jamun-fruit.png" alt="" className="w-24 h-24 object-contain animate-float" />
      </motion.div>
      <div className="mt-8 font-display text-2xl tracking-tight text-cream">
        The Jamun Cafe
      </div>
      <div className="mt-1 text-xs tracking-[0.4em] uppercase text-lime">जामुन कैफे</div>
      <div className="mt-6 h-[3px] w-44 overflow-hidden rounded-full bg-white/10">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: done ? '100%' : '85%' }}
          transition={{ duration: 1.6, ease: 'easeInOut' }}
          className="h-full bg-gradient-to-r from-berry to-lime"
        />
      </div>
    </motion.div>
  );
}
