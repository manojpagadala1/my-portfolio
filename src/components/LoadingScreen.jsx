import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setVisible(false), reducedMotion ? 100 : 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.4, ease: 'easeOut' } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-obsidian"
        >
          <div className="relative flex items-center justify-center">
            <div className="h-20 w-20 animate-spin rounded-full border-2 border-emeraldNeon/20 border-t-emeraldNeon" />
            <span className="absolute font-display text-lg font-bold tracking-widest text-emeraldNeon">
              PM
            </span>
          </div>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.32em] text-slate-400">
            Initializing 3D Portfolio
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
