import React, { Suspense, lazy, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  Download,
  ExternalLink,
  FolderGit2,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';
import { getResumeViewHref, scrollToSection } from '../components/Navbar';
import MagneticButton from '../components/MagneticButton';
import { WebGLErrorBoundary, isWebGLAvailable } from '../components/WebGLErrorBoundary';

const HeroScene3D = lazy(() => import('../components/HeroScene3D'));

function TypingRoleText({ roles }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = roles[roleIndex % roles.length];
    let timeout;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length + 1));
      }, 65);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => {
        setDisplayed(current.slice(0, displayed.length - 1));
      }, 36);
    } else {
      setDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, roleIndex, roles]);

  return (
    <span className="inline-flex items-center font-mono text-base font-medium text-cyanNeon sm:text-lg">
      <span>{displayed}</span>
      <span
        aria-hidden="true"
        className="ml-1 inline-block h-5 w-[2px] animate-pulse bg-emeraldNeon"
      />
    </span>
  );
}

const HEADLINE_SEGMENTS = [
  { text: 'Building ', highlight: false },
  { text: 'Digital Experiences', highlight: true },
  { text: ' with ', highlight: false },
  { text: 'Code', highlight: true },
  { text: ', ', highlight: false },
  { text: 'Creativity', highlight: true },
  { text: ' & ', highlight: false },
  { text: 'Technology.', highlight: true },
];

export default function HeroSection() {
  const { config, openSetupModal } = usePortfolioLinks();
  const [canRender3D, setCanRender3D] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobileQuery = window.matchMedia('(max-width: 767px)');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsMobile(mobileQuery.matches);
    setCanRender3D(!reducedMotion && isWebGLAvailable());

    const onResize = () => setIsMobile(mobileQuery.matches);
    mobileQuery.addEventListener('change', onResize);
    return () => mobileQuery.removeEventListener('change', onResize);
  }, []);

  const viewResumeHref = getResumeViewHref(config);
  const nameWords = PERSONAL_INFO.name.split(' ');

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-14 pt-24 sm:pb-20 sm:pt-28"
    >
      {/* Interactive 3D WebGL Canvas */}
      {canRender3D && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-35 md:opacity-95"
        >
          <WebGLErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <HeroScene3D isMobile={isMobile} />
            </Suspense>
          </WebGLErrorBoundary>
        </div>
      )}

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-10">
        {/* Left Column — Name, Role, Animated Main Words, CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-full border border-emeraldNeon/30 bg-emeraldNeon/10 px-4 py-1.5 text-xs font-medium text-emeraldNeon shadow-[0_0_24px_rgba(0,245,160,0.14)]"
          >
            <Sparkles className="h-3.5 w-3.5 animate-spin" style={{ animationDuration: '7s' }} />
            <span>Open to Entry-Level Software Developer Roles</span>
            <span className="hidden text-slate-400 sm:inline">•</span>
            <span className="inline-flex items-center gap-1 text-slate-200">
              <MapPin className="h-3 w-3 text-cyanNeon" />
              {PERSONAL_INFO.location}
            </span>
          </motion.div>

          <p className="font-mono text-xs uppercase tracking-[0.28em] text-slate-400 sm:text-sm">
            Hello, I&apos;m
          </p>

          {/* Animated Kinetic Gradient Name */}
          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
            {nameWords.map((word, idx) => (
              <motion.span
                key={word}
                initial={{ opacity: 0, y: 32, rotateX: -35 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.15 + idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{ scale: 1.04, y: -3 }}
                className="text-gradient-animated mr-4 inline-block cursor-default drop-shadow-[0_0_28px_rgba(0,245,160,0.28)]"
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <div className="mt-4 flex min-h-[28px] items-center gap-2">
            <span className="font-mono text-sm text-emeraldNeon">&gt;_</span>
            <TypingRoleText roles={PERSONAL_INFO.typingRoles} />
          </div>

          {/* Animated Main Words Headline */}
          <p className="mt-5 max-w-2xl font-display text-lg font-medium leading-snug text-slate-100 sm:text-2xl">
            {HEADLINE_SEGMENTS.map((seg, i) =>
              seg.highlight ? (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: 0.35 + i * 0.06 }}
                  whileHover={{ scale: 1.05 }}
                  className="text-gradient-animated inline-block font-bold underline decoration-emeraldNeon/35 decoration-2 underline-offset-4"
                >
                  {seg.text}
                </motion.span>
              ) : (
                <span key={i}>{seg.text}</span>
              )
            )}
          </p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base"
          >
            B.Tech graduate in Electrical &amp; Electronics Engineering (CGPA 7.86) undergoing
            full-stack training at NextWave Intensive — skilled in React.js, JavaScript, Python,
            HTML, CSS, and SQL, focused on building clean, practical digital experiences.
          </motion.p>

          {/* Magnetic CTA Buttons — View Resume & Download Resume on Home */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-8 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5"
          >
            <MagneticButton className="w-full sm:w-auto">
              <a
                href={viewResumeHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shimmer group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emeraldNeon to-cyanNeon px-4 py-3 text-xs font-bold text-obsidian shadow-[0_0_28px_rgba(0,245,160,0.34)] transition-all hover:scale-[1.03] hover:shadow-[0_0_38px_rgba(0,245,160,0.52)] sm:w-auto sm:px-5 sm:text-sm"
              >
                View Resume
                <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </MagneticButton>

            <MagneticButton className="w-full sm:w-auto">
              <a
                href={config.localResumePdfPath}
                download={config.resumeDownloadFilename}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emeraldNeon/50 bg-obsidian/80 px-4 py-3 text-xs font-semibold text-emeraldNeon backdrop-blur-md transition-all hover:bg-emeraldNeon/20 sm:w-auto sm:px-5 sm:text-sm"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </MagneticButton>

            <MagneticButton className="w-full sm:w-auto">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('projects');
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-obsidian/70 px-4 py-3 text-xs font-semibold text-white backdrop-blur-md transition-all hover:border-cyanNeon/45 hover:bg-cyanNeon/10 hover:text-cyanNeon sm:w-auto sm:px-5 sm:text-sm"
              >
                <FolderGit2 className="h-4 w-4" />
                View Projects
              </a>
            </MagneticButton>

            <MagneticButton className="w-full sm:w-auto">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('contact');
                }}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-obsidian/60 px-4 py-3 text-xs font-medium text-slate-200 backdrop-blur-md transition-colors hover:border-white/30 hover:text-white sm:w-auto sm:text-sm"
              >
                <Mail className="h-4 w-4 text-emeraldNeon" />
                Contact Me
              </a>
            </MagneticButton>
          </motion.div>

          {!config.googleDriveResumeUrl && (
            <p className="mt-3 font-mono text-[11px] text-slate-400">
              View Resume opens the bundled PDF in a new tab.{' '}
              <button
                type="button"
                onClick={() => openSetupModal('resume', 'Google Drive Resume Link')}
                className="text-emeraldNeon underline decoration-emeraldNeon/40 underline-offset-2 hover:text-cyanNeon"
              >
                Connect Google Drive Link
              </button>
            </p>
          )}
        </motion.div>

        {/* Right Column — Original Professional Photograph (Unmodified) with floating aura */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center lg:col-span-5 lg:justify-end"
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative w-full max-w-[330px] sm:max-w-[360px]"
          >
            {/* Outer pulsing neon glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-emeraldNeon/30 via-cyanNeon/25 to-violetNeon/30 opacity-80 blur-2xl"
            />

            {/* Glassmorphism portrait frame preserving original aspect & face untouched */}
            <div className="glass-panel relative overflow-hidden rounded-[1.75rem] border border-emeraldNeon/40 p-3 shadow-2xl">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-slate-950/80">
                <img
                  src={PERSONAL_INFO.photoPath}
                  alt="Pagadala Manoj — Software Developer"
                  className="h-full w-full object-contain object-center"
                />
              </div>

              <div className="mt-3 flex items-center justify-between rounded-xl border border-white/10 bg-obsidian/75 px-3.5 py-2.5">
                <div>
                  <p className="font-display text-sm font-semibold text-white">
                    {PERSONAL_INFO.shortName}
                  </p>
                  <p className="font-mono text-[11px] text-emeraldNeon">
                    B.Tech EEE • NextWave Intensive
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emeraldNeon/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emeraldNeon">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emeraldNeon" />
                  Available
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('about');
        }}
        aria-label="Scroll to About Me section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.85 }}
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-slate-400 transition-colors hover:text-emeraldNeon md:flex"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.28em]">Scroll</span>
        <motion.span
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-emeraldNeon" />
        </motion.span>
      </motion.a>
    </section>
  );
}
