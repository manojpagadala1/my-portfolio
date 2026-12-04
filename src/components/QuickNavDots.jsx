import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, scrollToSection } from './Navbar';

export default function QuickNavDots() {
  const [activeId, setActiveId] = useState('home');
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowTop(window.scrollY > 420);
      const marker = window.scrollY + 220;
      let current = NAV_ITEMS[0].id;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const sectionTop = el.getBoundingClientRect().top + window.scrollY;
          if (sectionTop <= marker) {
            current = item.id;
          }
        }
      }
      setActiveId(current);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Ultra-wide desktop right-side floating section navigator (hidden below 2xl to prevent content overlap) */}
      <nav
        aria-label="Quick section jump"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 2xl:flex"
      >
        {NAV_ITEMS.map((item) => {
          const active = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              aria-label={`Jump to ${item.label}`}
              className="group flex items-center gap-2.5 focus:outline-none"
            >
              <span
                className={`rounded-lg border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider backdrop-blur-md transition-all duration-200 ${
                  active
                    ? 'border-emeraldNeon/40 bg-emeraldNeon/15 text-emeraldNeon opacity-100'
                    : 'border-white/10 bg-obsidian/80 text-slate-400 opacity-0 group-hover:opacity-100'
                }`}
              >
                {item.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  active
                    ? 'h-3.5 w-3.5 bg-emeraldNeon shadow-[0_0_12px_rgba(0,245,160,0.85)]'
                    : 'h-2 w-2 bg-slate-600 group-hover:scale-125 group-hover:bg-cyanNeon'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Back to Top button */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.9 }}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => scrollToSection('home')}
            aria-label="Back to top"
            className="fixed bottom-6 right-5 z-30 hidden h-11 w-11 items-center justify-center rounded-2xl border border-emeraldNeon/45 bg-obsidian/90 text-emeraldNeon shadow-[0_0_24px_rgba(0,245,160,0.22)] backdrop-blur-xl transition-colors hover:bg-emeraldNeon hover:text-obsidian 2xl:flex"
          >
            <ArrowUp className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
