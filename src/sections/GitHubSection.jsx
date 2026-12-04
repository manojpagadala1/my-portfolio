import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  Code2,
  ExternalLink,
  GitFork,
  Github,
  Settings,
  Star,
  Users,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';

const LEVEL_COLORS = [
  'bg-slate-900/90 border-white/5',
  'bg-emerald-950 border-emerald-800/40',
  'bg-emerald-700/70 border-emerald-500/40',
  'bg-emerald-500/85 border-emerald-400/50',
  'bg-emeraldNeon border-emeraldNeon/70 shadow-[0_0_8px_rgba(0,245,160,0.45)]',
];

export default function GitHubSection() {
  const { config, openSetupModal } = usePortfolioLinks();
  const configuredUsername = config.githubUsername?.trim() || '';
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [contributions, setContributions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!configuredUsername) return;
    let cancelled = false;

    async function fetchGitHubData() {
      setLoading(true);
      setError('');
      try {
        const [userRes, reposRes, contribRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(configuredUsername)}`),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(
              configuredUsername
            )}/repos?sort=updated&per_page=6`
          ),
          fetch(
            `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(
              configuredUsername
            )}?y=last`
          ),
        ]);

        if (!userRes.ok) {
          throw new Error(
            `Could not load GitHub user "${configuredUsername}" (HTTP ${userRes.status}).`
          );
        }

        const userData = await userRes.json();
        const reposData = reposRes.ok ? await reposRes.json() : [];
        const contribData = contribRes.ok ? await contribRes.json() : null;

        if (!cancelled) {
          setProfile(userData);
          setRepos(Array.isArray(reposData) ? reposData : []);
          setContributions(contribData);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Unable to load GitHub statistics right now.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchGitHubData();
    return () => {
      cancelled = true;
    };
  }, [configuredUsername]);

  const totalStars = useMemo(
    () => repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
    [repos]
  );

  const languageBreakdown = useMemo(() => {
    const counts = {};
    repos.forEach((repo) => {
      if (repo.language) {
        counts[repo.language] = (counts[repo.language] || 0) + 1;
      }
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0);
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([lang, count]) => ({
        lang,
        percent: total ? Math.round((count / total) * 100) : 0,
      }));
  }, [repos]);

  // Group last ~24 weeks of contribution days for responsive calendar display
  const calendarWeeks = useMemo(() => {
    const list = contributions?.contributions;
    if (!Array.isArray(list) || !list.length) return [];
    const recent = list.slice(-168); // 24 weeks * 7 days
    const weeks = [];
    for (let i = 0; i < recent.length; i += 7) {
      weeks.push(recent.slice(i, i + 7));
    }
    return weeks;
  }, [contributions]);

  const totalContributions = useMemo(() => {
    if (!contributions?.total) return null;
    const values = Object.values(contributions.total);
    return values.length ? values[0] : null;
  }, [contributions]);

  return (
    <section id="github" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Open Source & Activity"
          title="GitHub Stats &"
          highlight="Contribution Calendar"
          subtitle="Live repository metrics, programming language distribution, and contribution heatmap powered by the GitHub REST API."
        />

        {!configuredUsername ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-panel rounded-3xl border border-emeraldNeon/25 p-6 sm:p-8"
          >
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/10 px-3 py-1 font-mono text-xs text-amber-300">
                  <Settings className="h-3.5 w-3.5" />
                  Configuration Pending — No Fabricated Stats
                </div>
                <h3 className="mt-4 font-display text-2xl font-bold text-white">
                  Connect Your Live GitHub Profile
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300 sm:text-base">
                  To keep your portfolio 100% authentic, GitHub statistics, repositories, and the
                  contribution calendar are fetched live once your GitHub username is configured.
                </p>

                <div className="mt-5 rounded-2xl border border-white/10 bg-obsidian/80 p-4 font-mono text-xs text-slate-300">
                  <p className="text-slate-400">// Open src/config/portfolioConfig.js</p>
                  <p className="mt-1">
                    <span className="text-cyanNeon">githubUsername:</span>{' '}
                    <span className="text-emeraldNeon">&quot;your-github-username&quot;</span>,
                  </p>
                  <p>
                    <span className="text-cyanNeon">githubProfileUrl:</span>{' '}
                    <span className="text-emeraldNeon">
                      &quot;https://github.com/your-github-username&quot;
                    </span>
                    ,
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openSetupModal('github', 'GitHub Profile')}
                  className="btn-shimmer mt-5 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emeraldNeon to-cyanNeon px-5 py-2.5 text-sm font-bold text-obsidian shadow-[0_0_24px_rgba(0,245,160,0.25)] transition hover:scale-[1.02]"
                >
                  <Github className="h-4 w-4" />
                  Connect GitHub Profile Now
                </button>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-white/10 bg-midnight/70 p-5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="flex items-center gap-2 font-display text-sm font-semibold text-white">
                      <Github className="h-4 w-4 text-emeraldNeon" />
                      Contribution Calendar Preview
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">24-Week Grid</span>
                  </div>
                  <div className="grid grid-cols-12 gap-1.5 opacity-60">
                    {Array.from({ length: 48 }).map((_, i) => (
                      <div
                        key={i}
                        className="aspect-square rounded-[3px] border border-white/10 bg-slate-900"
                      />
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-slate-400">
                    Once <code className="text-emeraldNeon">githubUsername</code> is set, this
                    panel automatically renders your real GitHub stats, top repositories, and
                    contribution heatmap.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        ) : loading ? (
          <div className="glass-panel rounded-3xl p-8 text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-emeraldNeon/20 border-t-emeraldNeon" />
            <p className="mt-4 font-mono text-sm text-slate-300">
              Loading live GitHub data for @{configuredUsername}...
            </p>
          </div>
        ) : error ? (
          <div className="glass-panel rounded-3xl border border-rose-500/30 p-6 sm:p-8">
            <p className="font-display text-lg font-semibold text-rose-300">
              GitHub Data Unavailable
            </p>
            <p className="mt-1 text-sm text-slate-300">{error}</p>
            {config.githubProfileUrl && (
              <a
                href={config.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-xl border border-emeraldNeon/40 bg-emeraldNeon/10 px-4 py-2 text-sm font-semibold text-emeraldNeon"
              >
                <Github className="h-4 w-4" />
                Visit GitHub Profile
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {/* GitHub Stats Row */}
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-medium">Public Repositories</span>
                  <Code2 className="h-4 w-4 text-emeraldNeon" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold text-white">
                  {profile?.public_repos ?? 0}
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-medium">Followers</span>
                  <Users className="h-4 w-4 text-cyanNeon" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold text-white">
                  {profile?.followers ?? 0}
                </p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-medium">Recent Repo Stars</span>
                  <Star className="h-4 w-4 text-amber-400" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold text-white">{totalStars}</p>
              </div>
              <div className="glass-panel rounded-2xl p-5">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="text-xs font-medium">Last Year Contributions</span>
                  <Activity className="h-4 w-4 text-emeraldNeon" />
                </div>
                <p className="mt-2 font-display text-3xl font-bold text-white">
                  {totalContributions !== null ? totalContributions : 'Live'}
                </p>
              </div>
            </div>

            {/* Contribution Calendar + Language Breakdown */}
            <div className="grid gap-6 lg:grid-cols-12">
              <div className="glass-panel rounded-3xl p-6 lg:col-span-8">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <Github className="h-5 w-5 text-emeraldNeon" />
                    <h3 className="font-display text-lg font-bold text-white">
                      GitHub Contribution Calendar
                    </h3>
                  </div>
                  <a
                    href={`https://github.com/${configuredUsername}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs text-cyanNeon hover:underline"
                  >
                    @{configuredUsername}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {calendarWeeks.length > 0 ? (
                  <div className="overflow-x-auto pb-2">
                    <div className="inline-flex gap-1.5">
                      {calendarWeeks.map((week, wIdx) => (
                        <div key={wIdx} className="flex flex-col gap-1.5">
                          {week.map((day) => (
                            <div
                              key={day.date}
                              title={`${day.date}: ${day.count} contributions`}
                              className={`h-3.5 w-3.5 rounded-[3px] border ${
                                LEVEL_COLORS[day.level] || LEVEL_COLORS[0]
                              }`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-slate-400">
                    Contribution graph unavailable for this user right now.
                  </p>
                )}
              </div>

              {/* Language Stats */}
              <div className="glass-panel rounded-3xl p-6 lg:col-span-4">
                <h3 className="font-display text-lg font-bold text-white">
                  Top Languages
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  Based on recent public repositories
                </p>
                <div className="mt-5 space-y-3.5">
                  {languageBreakdown.length > 0 ? (
                    languageBreakdown.map((item) => (
                      <div key={item.lang}>
                        <div className="mb-1 flex justify-between text-xs">
                          <span className="font-medium text-slate-200">{item.lang}</span>
                          <span className="font-mono text-emeraldNeon">{item.percent}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-900">
                          <div
                            style={{ width: `${item.percent}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-emeraldNeon to-cyanNeon"
                          />
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-slate-400">No public language data found.</p>
                  )}
                </div>
              </div>
            </div>

            {/* Repository Cards */}
            {repos.length > 0 && (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {repos.slice(0, 6).map((repo) => (
                  <a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="truncate font-display text-base font-bold text-white">
                          {repo.name}
                        </h4>
                        <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      </div>
                      <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-slate-400">
                        {repo.description || 'Repository on GitHub'}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-xs text-slate-300">
                      <span className="font-mono text-cyanNeon">
                        {repo.language || 'Code'}
                      </span>
                      <div className="flex items-center gap-3 font-mono text-slate-400">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5 text-amber-400" />
                          {repo.stargazers_count}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5 text-emeraldNeon" />
                          {repo.forks_count}
                        </span>
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
