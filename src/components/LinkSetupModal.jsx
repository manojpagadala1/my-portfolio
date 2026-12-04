import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, Link2, Save, X } from 'lucide-react';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';
import { PROJECTS } from '../data/portfolioData';

export default function LinkSetupModal() {
  const { config, updateLinks, setupModal, closeSetupModal } = usePortfolioLinks();
  const [githubUsername, setGithubUsername] = useState('');
  const [githubProfileUrl, setGithubProfileUrl] = useState('');
  const [linkedinProfileUrl, setLinkedinProfileUrl] = useState('');
  const [googleDriveResumeUrl, setGoogleDriveResumeUrl] = useState('');
  const [projectLinks, setProjectLinks] = useState({});
  const [copiedConfig, setCopiedConfig] = useState(false);

  useEffect(() => {
    if (!setupModal.open) return;
    setGithubUsername(config.githubUsername || '');
    setGithubProfileUrl(config.githubProfileUrl || '');
    setLinkedinProfileUrl(config.linkedinProfileUrl || '');
    setGoogleDriveResumeUrl(config.googleDriveResumeUrl || '');
    setProjectLinks(config.projectLinks || {});
  }, [setupModal.open, config]);

  const handleSave = (e) => {
    e.preventDefault();
    const cleanedUsername = githubUsername.trim();
    const cleanedGithub =
      githubProfileUrl.trim() ||
      (cleanedUsername ? `https://github.com/${cleanedUsername}` : '');

    updateLinks({
      githubUsername: cleanedUsername,
      githubProfileUrl: cleanedGithub,
      linkedinProfileUrl: linkedinProfileUrl.trim(),
      googleDriveResumeUrl: googleDriveResumeUrl.trim(),
      projectLinks,
    });
    closeSetupModal();
  };

  const handleCopySnippet = async () => {
    const snippet = `// Paste into src/config/portfolioConfig.js
githubUsername: '${githubUsername.trim()}',
githubProfileUrl: '${githubProfileUrl.trim()}',
linkedinProfileUrl: '${linkedinProfileUrl.trim()}',
googleDriveResumeUrl: '${googleDriveResumeUrl.trim()}',
projectLinks: ${JSON.stringify(projectLinks, null, 2)},`;
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedConfig(true);
      setTimeout(() => setCopiedConfig(false), 2200);
    } catch {
      // Clipboard API fallback ignored
    }
  };

  return (
    <AnimatePresence>
      {setupModal.open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
          onClick={closeSetupModal}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-emeraldNeon/35 bg-obsidian/95 p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emeraldNeon">
                  <Link2 className="h-3.5 w-3.5" />
                  Connect Your Real Links
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {setupModal.label
                    ? `Configure ${setupModal.label}`
                    : 'Portfolio Links & Navigation Setup'}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Save your real URLs below to activate all GitHub, LinkedIn, Live Demo, and
                  Resume links immediately in your browser, or copy the config for{' '}
                  <code className="text-cyanNeon">src/config/portfolioConfig.js</code>.
                </p>
              </div>
              <button
                type="button"
                onClick={closeSetupModal}
                aria-label="Close modal"
                className="rounded-xl border border-white/15 bg-white/5 p-2 text-slate-300 hover:border-emeraldNeon/40 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-5 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-slate-300">
                    GitHub Username
                  </label>
                  <input
                    type="text"
                    value={githubUsername}
                    onChange={(e) => setGithubUsername(e.target.value)}
                    placeholder="e.g. pagadalamanoj"
                    autoFocus={setupModal.focusField === 'github'}
                    className="w-full rounded-xl border border-white/15 bg-midnight/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-emeraldNeon"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-slate-300">
                    GitHub Profile URL
                  </label>
                  <input
                    type="text"
                    inputMode="url"
                    value={githubProfileUrl}
                    onChange={(e) => setGithubProfileUrl(e.target.value)}
                    placeholder="https://github.com/username"
                    className="w-full rounded-xl border border-white/15 bg-midnight/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-emeraldNeon"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-slate-300">
                    LinkedIn Profile URL
                  </label>
                  <input
                    type="text"
                    inputMode="url"
                    value={linkedinProfileUrl}
                    onChange={(e) => setLinkedinProfileUrl(e.target.value)}
                    placeholder="https://linkedin.com/in/username"
                    autoFocus={setupModal.focusField === 'linkedin'}
                    className="w-full rounded-xl border border-white/15 bg-midnight/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-cyanNeon"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-mono text-[11px] uppercase text-slate-300">
                    Google Drive Resume URL
                  </label>
                  <input
                    type="text"
                    inputMode="url"
                    value={googleDriveResumeUrl}
                    onChange={(e) => setGoogleDriveResumeUrl(e.target.value)}
                    placeholder="https://drive.google.com/file/d/..."
                    autoFocus={setupModal.focusField === 'resume'}
                    className="w-full rounded-xl border border-white/15 bg-midnight/80 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 outline-none focus:border-emeraldNeon"
                  />
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="mb-3 font-mono text-xs uppercase tracking-wider text-cyanNeon">
                  Project GitHub &amp; Live Demo Links
                </p>
                <div className="space-y-3">
                  {PROJECTS.map((proj) => {
                    const entry = projectLinks[proj.id] || {};
                    return (
                      <div
                        key={proj.id}
                        className="rounded-2xl border border-white/10 bg-midnight/60 p-3"
                      >
                        <p className="mb-2 font-display text-xs font-semibold text-white">
                          {proj.title}
                        </p>
                        <div className="grid gap-2.5 sm:grid-cols-2">
                          <input
                            type="text"
                            inputMode="url"
                            value={entry.githubUrl || ''}
                            onChange={(e) =>
                              setProjectLinks((prev) => ({
                                ...prev,
                                [proj.id]: { ...prev[proj.id], githubUrl: e.target.value },
                              }))
                            }
                            placeholder="GitHub Repo URL"
                            className="w-full rounded-lg border border-white/15 bg-obsidian/80 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-emeraldNeon"
                          />
                          <input
                            type="text"
                            inputMode="url"
                            value={entry.liveUrl || ''}
                            onChange={(e) =>
                              setProjectLinks((prev) => ({
                                ...prev,
                                [proj.id]: { ...prev[proj.id], liveUrl: e.target.value },
                              }))
                            }
                            placeholder={`${entry.liveLabel || 'Live Demo'} URL`}
                            className="w-full rounded-lg border border-white/15 bg-obsidian/80 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-cyanNeon"
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={handleCopySnippet}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:border-cyanNeon/40 hover:text-cyanNeon"
                >
                  {copiedConfig ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emeraldNeon" />
                      Copied Config Snippet
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Config Snippet
                    </>
                  )}
                </button>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emeraldNeon to-cyanNeon px-5 py-2.5 text-sm font-bold text-obsidian shadow-[0_0_24px_rgba(0,245,160,0.3)] transition hover:scale-[1.02]"
                >
                  <Save className="h-4 w-4" />
                  Save &amp; Activate Links
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
