import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function SectionHeading({ eyebrow, title, highlight, subtitle }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const titleWords = title ? title.split(' ') : [];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="mb-12 max-w-2xl"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.4 }}
        className="mb-3 inline-flex items-center gap-2 rounded-full border border-emeraldNeon/30 bg-emeraldNeon/10 px-3.5 py-1 font-mono text-xs uppercase tracking-[0.2em] text-emeraldNeon shadow-[0_0_20px_rgba(0,245,160,0.14)]"
      >
        <span className="h-1.5 w-1.5 animate-ping rounded-full bg-emeraldNeon" />
        {eyebrow}
      </motion.div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
        {titleWords.map((word, idx) => (
          <span key={`${word}-${idx}`} className="mr-2.5 inline-block overflow-hidden align-bottom">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={isInView ? { y: '0%', opacity: 1 } : { y: '100%', opacity: 0 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block"
            >
              {word}
            </motion.span>
          </span>
        ))}
        {highlight && (
          <span className="relative inline-block align-bottom">
            <motion.span
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
              transition={{ duration: 0.5, delay: titleWords.length * 0.08 + 0.05 }}
              className="text-gradient-animated inline-block"
            >
              {highlight}
            </motion.span>
            <motion.span
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{
                duration: 0.6,
                delay: titleWords.length * 0.08 + 0.18,
                ease: 'easeOut',
              }}
              className="mt-1 block h-[3px] w-full origin-left rounded-full bg-gradient-to-r from-emeraldNeon via-cyanNeon to-violetNeon"
            />
          </span>
        )}
      </h2>

      {subtitle && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-3 text-base leading-relaxed text-slate-400 sm:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
