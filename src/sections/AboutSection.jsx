import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, BookOpen, Code2, Cpu, GraduationCap, Sparkles } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { EDUCATION_TIMELINE, PERSONAL_INFO } from '../data/portfolioData';

gsap.registerPlugin(ScrollTrigger);

const VERIFIED_STATS = [
  { label: 'B.Tech CGPA', value: '7.86', icon: GraduationCap, accent: 'text-emeraldNeon' },
  { label: 'AP PGECET 2026', value: 'Rank 536', icon: Award, accent: 'text-cyanNeon' },
  { label: 'Core Stack', value: 'React + Python', icon: Code2, accent: 'text-violetNeon' },
  { label: 'Certifications', value: '4 Verified', icon: BookOpen, accent: 'text-emeraldNeon' },
];

export default function AboutSection() {
  const timelineRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !timelineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.edu-timeline-item', {
        opacity: 0,
        x: -24,
        duration: 0.65,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="About Me & Education"
          title="Engineering Mindset,"
          highlight="Software Craft"
          subtitle="Combining Electrical & Electronics Engineering discipline with full-stack software development."
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Formal Intro + Verified Highlights + Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="space-y-6 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="mb-4 flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-emeraldNeon/30 bg-emeraldNeon/10 text-emeraldNeon">
                  <Cpu className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {PERSONAL_INFO.shortName}
                  </h3>
                  <p className="font-mono text-xs text-cyanNeon">
                    {PERSONAL_INFO.roleSummary}
                  </p>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
                {PERSONAL_INFO.aboutParagraph}
              </p>

              {/* Soft Skills */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                  Core Strengths &amp; Interests
                </p>
                <div className="flex flex-wrap gap-2">
                  {PERSONAL_INFO.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-lg border border-emeraldNeon/20 bg-emeraldNeon/5 px-2.5 py-1 text-xs font-medium text-emeraldNeon"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Verified Stats Grid */}
            <div className="grid grid-cols-2 gap-3.5">
              {VERIFIED_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.label}
                    className="glass-panel glass-panel-hover rounded-2xl p-4"
                  >
                    <Icon className={`h-5 w-5 ${stat.accent}`} />
                    <p className="mt-2.5 font-display text-xl font-bold text-white sm:text-2xl">
                      {stat.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">{stat.label}</p>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Column: Education History Track (Most Recent First) */}
          <div ref={timelineRef} className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="h-5 w-5 text-emeraldNeon" />
                  <h3 className="font-display text-xl font-bold text-white">
                    Education Timeline
                  </h3>
                </div>
                <span className="rounded-full border border-cyanNeon/25 bg-cyanNeon/10 px-3 py-1 font-mono text-[11px] text-cyanNeon">
                  Most Recent First
                </span>
              </div>

              <div className="relative space-y-6 pl-7 before:absolute before:bottom-3 before:left-[11px] before:top-2 before:w-[2px] before:bg-gradient-to-b before:from-emeraldNeon before:via-cyanNeon before:to-violetNeon/30">
                {EDUCATION_TIMELINE.map((edu, index) => (
                  <article
                    key={edu.id}
                    className="edu-timeline-item relative rounded-2xl border border-white/10 bg-midnight/60 p-5 transition-colors hover:border-emeraldNeon/35"
                  >
                    {/* Glowing Node */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[23px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 ${
                        index === 0
                          ? 'border-emeraldNeon bg-emeraldNeon/30 shadow-[0_0_12px_rgba(0,245,160,0.8)]'
                          : 'border-cyanNeon bg-obsidian'
                      }`}
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    </span>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emeraldNeon/30 bg-emeraldNeon/10 px-3 py-0.5 font-mono text-xs font-semibold text-emeraldNeon">
                        <Sparkles className="h-3 w-3" />
                        {edu.period}
                      </span>
                      <span className="rounded-lg border border-cyanNeon/30 bg-cyanNeon/10 px-2.5 py-0.5 font-mono text-xs font-semibold text-cyanNeon">
                        {edu.scoreLabel}: {edu.scoreValue}
                      </span>
                    </div>

                    <h4 className="mt-3 font-display text-lg font-bold text-white">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-slate-300">
                      {edu.institution}
                    </p>

                    <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                      {edu.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emeraldNeon/80" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
