import React from 'react';
import { motion } from 'framer-motion';
import { Award, BadgeCheck, Calendar, Trophy } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../data/portfolioData';

export default function CredentialsSection() {
  return (
    <section id="credentials" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Credentials & Honors"
          title="Certifications &"
          highlight="Achievements"
          subtitle="Verified academic certifications and competitive recognitions."
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Certifications */}
          <div className="lg:col-span-7">
            <div className="mb-5 flex items-center gap-2.5">
              <BadgeCheck className="h-5 w-5 text-emeraldNeon" />
              <h3 className="font-display text-xl font-bold text-white">
                Certifications
              </h3>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg border border-emeraldNeon/25 bg-emeraldNeon/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emeraldNeon">
                        {cert.issuer}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-slate-400">
                        <Calendar className="h-3 w-3 text-cyanNeon" />
                        {cert.date}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-base font-bold leading-snug text-white">
                      {cert.title}
                    </h4>
                  </div>
                  <p className="mt-3 font-mono text-xs text-cyanNeon">{cert.domain}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Achievements */}
          <div className="lg:col-span-5">
            <div className="mb-5 flex items-center gap-2.5">
              <Trophy className="h-5 w-5 text-cyanNeon" />
              <h3 className="font-display text-xl font-bold text-white">
                Achievements
              </h3>
            </div>

            <div className="space-y-4">
              {ACHIEVEMENTS.map((ach, idx) => (
                <motion.div
                  key={ach.id}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glass-panel glass-panel-hover rounded-2xl p-5"
                >
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyanNeon/30 bg-cyanNeon/10 text-cyanNeon">
                      <Award className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-base font-bold text-white">
                          {ach.title}
                        </h4>
                        <span className="rounded-full border border-emeraldNeon/30 bg-emeraldNeon/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-emeraldNeon">
                          {ach.badge}
                        </span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:text-sm">
                        {ach.detail}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
