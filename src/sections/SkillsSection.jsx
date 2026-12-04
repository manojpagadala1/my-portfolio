import React from 'react';
import { motion } from 'framer-motion';
import {
  SiArduino,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNetlify,
  SiPython,
  SiReact,
  SiRender,
  SiVercel,
} from 'react-icons/si';
import { FaCss3Alt } from 'react-icons/fa6';
import { VscVscode } from 'react-icons/vsc';
import { Bug, CheckCircle2, Database, Lightbulb, Server, Workflow } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import TiltCard from '../components/TiltCard';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  python: { Icon: SiPython, color: '#3776AB', glow: 'rgba(55,118,171,0.28)' },
  javascript: { Icon: SiJavascript, color: '#F7DF1E', glow: 'rgba(247,223,30,0.24)' },
  html5: { Icon: SiHtml5, color: '#E34F26', glow: 'rgba(227,79,38,0.28)' },
  css3: { Icon: FaCss3Alt, color: '#1572B6', glow: 'rgba(21,114,182,0.28)' },
  react: { Icon: SiReact, color: '#61DAFB', glow: 'rgba(97,218,251,0.28)' },
  'python-backend': { Icon: Server, color: '#00f5a0', glow: 'rgba(0,245,160,0.24)' },
  'rest-apis': { Icon: Workflow, color: '#00d9f5', glow: 'rgba(0,217,245,0.24)' },
  crud: { Icon: Database, color: '#8b5cf6', glow: 'rgba(139,92,246,0.25)' },
  sql: { Icon: SiMysql, color: '#4479A1', glow: 'rgba(68,121,161,0.28)' },
  github: { Icon: SiGithub, color: '#ffffff', glow: 'rgba(255,255,255,0.2)' },
  vscode: { Icon: VscVscode, color: '#007ACC', glow: 'rgba(0,122,204,0.28)' },
  arduino: { Icon: SiArduino, color: '#00979D', glow: 'rgba(0,151,157,0.28)' },
  vercel: { Icon: SiVercel, color: '#ffffff', glow: 'rgba(255,255,255,0.2)' },
  render: { Icon: SiRender, color: '#46E3B7', glow: 'rgba(70,227,183,0.26)' },
  netlify: { Icon: SiNetlify, color: '#00C7B7', glow: 'rgba(0,199,183,0.26)' },
  debugging: { Icon: Bug, color: '#f97316', glow: 'rgba(249,115,22,0.24)' },
  testing: { Icon: CheckCircle2, color: '#00f5a0', glow: 'rgba(0,245,160,0.24)' },
  'problem-solving': { Icon: Lightbulb, color: '#eab308', glow: 'rgba(234,179,8,0.24)' },
};

export default function SkillsSection() {
  return (
    <section id="skills" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Skills & Tools"
          title="Technical Stack &"
          highlight="Developer Ecosystem"
          subtitle="Technologies, tools, and engineering practices I use to build responsive web applications and solve real-world problems."
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, catIdx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: catIdx * 0.06 }}
              className="glass-panel rounded-3xl p-6"
            >
              <div className="mb-4">
                <h3 className="font-display text-lg font-bold text-white">
                  {category.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {category.subtitle}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-1 xl:grid-cols-2">
                {category.items.map((skill) => {
                  const meta = ICON_MAP[skill.id] || {
                    Icon: Workflow,
                    color: '#00f5a0',
                    glow: 'rgba(0,245,160,0.2)',
                  };
                  const Icon = meta.Icon;

                  return (
                    <TiltCard key={skill.id} maxTilt={8}>
                      <div className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-midnight/75 p-3.5 transition-all duration-300 hover:border-emeraldNeon/40 hover:bg-midnight">
                        <div
                          style={{
                            boxShadow: `0 0 18px ${meta.glow}`,
                          }}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-obsidian/90 transition-transform duration-300 group-hover:scale-110"
                        >
                          <Icon
                            style={{ color: meta.color }}
                            className="h-5 w-5"
                            aria-hidden="true"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate font-display text-sm font-semibold text-white">
                            {skill.name}
                          </p>
                          <p className="truncate font-mono text-[11px] text-slate-400">
                            {skill.tag}
                          </p>
                        </div>
                      </div>
                    </TiltCard>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
