import React from 'react';
import { ArrowUp, Github, Linkedin, Mail, Phone } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';
import { NAV_ITEMS, scrollToSection } from './Navbar';

export default function Footer() {
  const { config, openSetupModal } = usePortfolioLinks();
  const year = new Date().getFullYear();
  const githubUrl = config.githubProfileUrl?.trim();
  const linkedinUrl = config.linkedinProfileUrl?.trim();

  return (
    <footer className="border-t border-white/10 bg-obsidian/90 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 lg:flex-row">
        <div className="text-center lg:text-left">
          <p className="font-display text-base font-bold text-white">
            {PERSONAL_INFO.name}
          </p>
          <p className="mt-1 font-mono text-xs text-slate-400">
            © {year} {PERSONAL_INFO.shortName} • Built with React, Three.js &amp; Tailwind CSS
          </p>
        </div>

        {/* Footer Section Quick Links */}
        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs text-slate-400">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className="transition-colors hover:text-emeraldNeon"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Contact & Social Icon Links */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            aria-label="Email Pagadala Manoj"
            title={PERSONAL_INFO.email}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-emeraldNeon/45 hover:text-emeraldNeon"
          >
            <Mail className="h-4 w-4" />
          </a>

          <a
            href={PERSONAL_INFO.phoneHref}
            aria-label="Call Pagadala Manoj"
            title={PERSONAL_INFO.phone}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyanNeon/45 hover:text-cyanNeon"
          >
            <Phone className="h-4 w-4" />
          </a>

          {linkedinUrl ? (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-cyanNeon/45 hover:text-cyanNeon"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => openSetupModal('linkedin', 'LinkedIn Profile')}
              aria-label="Connect LinkedIn Profile"
              title="Connect LinkedIn URL"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-cyanNeon/30 bg-cyanNeon/5 text-cyanNeon/80 transition hover:border-cyanNeon hover:text-cyanNeon"
            >
              <Linkedin className="h-4 w-4" />
            </button>
          )}

          {githubUrl ? (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              title="GitHub Profile"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-emeraldNeon/45 hover:text-emeraldNeon"
            >
              <Github className="h-4 w-4" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => openSetupModal('github', 'GitHub Profile')}
              aria-label="Connect GitHub Profile"
              title="Connect GitHub URL"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-dashed border-emeraldNeon/30 bg-emeraldNeon/5 text-emeraldNeon/80 transition hover:border-emeraldNeon hover:text-emeraldNeon"
            >
              <Github className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => scrollToSection('home')}
            aria-label="Back to top"
            title="Back to top"
            className="flex h-10 items-center gap-1 rounded-xl border border-emeraldNeon/35 bg-emeraldNeon/10 px-3 text-xs font-semibold text-emeraldNeon transition hover:bg-emeraldNeon hover:text-obsidian"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}
