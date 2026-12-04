import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, ExternalLink, Link2, Menu, X } from 'lucide-react';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'credentials', label: 'Credentials' },
  { id: 'contact', label: 'Contact' },
];

export function getResumeViewHref(config) {
  return config?.googleDriveResumeUrl?.trim()
    ? config.googleDriveResumeUrl.trim()
    : config?.localResumePdfPath || '/resume.pdf';
}

export function scrollToSection(id, updateHash = true) {
  const el = document.getElementById(id);
  if (!el) return;
  const headerOffset = 88;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - headerOffset);
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (updateHash && typeof window !== 'undefined') {
    const nextHash = `#${id}`;
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash);
    }
  }

  window.scrollTo({
    top,
    behavior: reducedMotion ? 'auto' : 'smooth',
  });
}

export default function Navbar() {
  const { config, openSetupModal } = usePortfolioLinks();
  const [activeId, setActiveId] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateActive = () => {
      setScrolled(window.scrollY > 24);
      const scrollMarker = window.scrollY + 180;
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const sectionTop = el.getBoundingClientRect().top + window.scrollY;
          if (sectionTop <= scrollMarker) {
            current = item.id;
          }
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = 'contact';
      }
      setActiveId(current);
    };

    const handleHashChange = () => {
      const targetId = window.location.hash.replace(/^#/, '');
      if (targetId && NAV_ITEMS.some((item) => item.id === targetId)) {
        setActiveId(targetId);
        scrollToSection(targetId, false);
      }
    };

    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('hashchange', handleHashChange);
    updateActive();
    if (window.location.hash) {
      setTimeout(handleHashChange, 120);
    }
    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setActiveId(id);
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    if (wasMobileOpen) {
      requestAnimationFrame(() => scrollToSection(id));
    } else {
      scrollToSection(id);
    }
  };

  const viewResumeHref = getResumeViewHref(config);

  return (
    <header className="fixed left-0 right-0 top-0 z-40 w-full px-3 pt-3 sm:px-6">
      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex max-w-7xl items-center justify-between rounded-2xl px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? 'glass-panel shadow-[0_14px_45px_rgba(0,0,0,0.65)]'
            : 'border border-white/10 bg-obsidian/70 backdrop-blur-xl'
        }`}
      >
        {/* Brand */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-emeraldNeon/45 bg-emeraldNeon/10 font-display text-sm font-bold text-emeraldNeon shadow-[0_0_16px_rgba(0,245,160,0.2)] transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105">
            PM
          </span>
          <div className="leading-tight">
            <span className="block font-display text-sm font-bold tracking-wide text-white sm:text-base">
              PAGADALA MANOJ
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-emeraldNeon/85 sm:block">
              Software Developer
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`relative inline-flex items-center rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-emeraldNeon' : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="pointer-events-none absolute inset-0 -z-10 rounded-xl border border-emeraldNeon/35 bg-emeraldNeon/10 shadow-[0_0_16px_rgba(0,245,160,0.16)]"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Resume & Quick Links Setup */}
        <div className="hidden items-center gap-2 lg:flex">
          <button
            type="button"
            onClick={() => openSetupModal('', 'All Portfolio Links')}
            title="Configure GitHub, LinkedIn, Project & Resume URLs"
            aria-label="Configure portfolio links"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-300 transition hover:border-cyanNeon/45 hover:text-cyanNeon"
          >
            <Link2 className="h-4 w-4" />
          </button>
          <a
            href={viewResumeHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shimmer inline-flex items-center gap-1.5 rounded-xl border border-emeraldNeon/45 bg-emeraldNeon/10 px-3.5 py-2 text-sm font-semibold text-emeraldNeon transition-all hover:bg-emeraldNeon hover:text-obsidian"
          >
            Resume
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile / Tablet Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-slate-200 transition hover:border-emeraldNeon/40 hover:text-emeraldNeon lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile / Tablet Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 max-w-7xl rounded-2xl border border-emeraldNeon/25 bg-obsidian/95 p-4 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <ul className="grid gap-1 sm:grid-cols-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => handleNavClick(e, item.id)}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'border border-emeraldNeon/35 bg-emeraldNeon/10 text-emeraldNeon'
                          : 'text-slate-300 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3">
              <a
                href={viewResumeHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-emeraldNeon/40 bg-emeraldNeon/10 px-3 py-2.5 text-sm font-semibold text-emeraldNeon"
              >
                View Resume
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a
                href={config.localResumePdfPath}
                download={config.resumeDownloadFilename}
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-emeraldNeon to-cyanNeon px-3 py-2.5 text-sm font-semibold text-obsidian"
              >
                Download
                <Download className="h-3.5 w-3.5" />
              </a>
            </div>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openSetupModal('', 'All Portfolio Links');
              }}
              className="mt-2 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-300 hover:border-cyanNeon/40 hover:text-cyanNeon"
            >
              <Link2 className="h-3.5 w-3.5" />
              Connect GitHub, LinkedIn &amp; Project URLs
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
