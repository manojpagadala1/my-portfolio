import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import { PERSONAL_INFO } from '../data/portfolioData';
import { usePortfolioLinks } from '../context/PortfolioLinksContext';

export default function ContactSection() {
  const { config, openSetupModal } = usePortfolioLinks();
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [copiedField, setCopiedField] = useState('');

  const hasEmailJS = Boolean(
    config.emailjs?.serviceId?.trim() &&
      config.emailjs?.templateId?.trim() &&
      config.emailjs?.publicKey?.trim()
  );
  const hasFormspree = Boolean(config.formspreeEndpoint?.trim());

  const handleCopy = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(''), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    if (!hasEmailJS && !hasFormspree) {
      setStatus({
        type: 'unconfigured',
        message:
          'No EmailJS or Formspree backend is connected yet in src/config/portfolioConfig.js. Use the direct "Send via Email App" button below or email manojpagadala1@gmail.com directly.',
      });
      return;
    }

    setStatus({ type: 'loading', message: 'Sending your message...' });

    try {
      if (hasEmailJS) {
        await emailjs.send(
          config.emailjs.serviceId,
          config.emailjs.templateId,
          {
            from_name: form.name.trim(),
            from_email: form.email.trim(),
            subject: form.subject.trim() || 'Portfolio Contact Inquiry',
            message: form.message.trim(),
          },
          { publicKey: config.emailjs.publicKey }
        );
      } else if (hasFormspree) {
        const res = await fetch(config.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim() || 'Portfolio Contact Inquiry',
            message: form.message.trim(),
          }),
        });
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
      }

      setStatus({
        type: 'success',
        message: 'Thank you! Your message has been sent successfully.',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    } catch (err) {
      setStatus({
        type: 'error',
        message:
          err.message ||
          'Failed to send message right now. Please try emailing directly.',
      });
    }
  };

  const mailtoHref = `mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
    form.subject.trim() || `Portfolio Inquiry from ${form.name.trim() || 'Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
  )}`;

  const githubUrl = config.githubProfileUrl?.trim();
  const linkedinUrl = config.linkedinProfileUrl?.trim();

  return (
    <section id="contact" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Connect &"
          highlight="Build Together"
          subtitle="Open to entry-level Software Developer, React.js, and Python opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left Info & Socials */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="glass-panel rounded-3xl p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold text-white">
                Contact Details
              </h3>
              <p className="mt-2 text-sm text-slate-400">
                Reach out directly via phone, email, or connect on LinkedIn and GitHub.
              </p>

              <div className="mt-6 space-y-4">
                {/* Email row with direct mailto + 1-click copy */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-midnight/70 p-4 transition hover:border-emeraldNeon/40">
                  <a
                    href={`mailto:${PERSONAL_INFO.email}`}
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emeraldNeon/10 text-emeraldNeon">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase text-slate-400">Email</p>
                      <p className="truncate text-sm font-semibold text-white hover:text-emeraldNeon">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('email', PERSONAL_INFO.email)}
                    aria-label="Copy email address"
                    title="Copy email address"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-emeraldNeon/40 hover:text-emeraldNeon"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emeraldNeon" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                {/* Phone row with direct tel: + 1-click copy */}
                <div className="flex items-center justify-between gap-2 rounded-2xl border border-white/10 bg-midnight/70 p-4 transition hover:border-cyanNeon/40">
                  <a
                    href={PERSONAL_INFO.phoneHref}
                    className="flex min-w-0 flex-1 items-center gap-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-cyanNeon/10 text-cyanNeon">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[11px] uppercase text-slate-400">Phone</p>
                      <p className="truncate text-sm font-semibold text-white hover:text-cyanNeon">
                        {PERSONAL_INFO.phone}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy('phone', PERSONAL_INFO.phone)}
                    aria-label="Copy phone number"
                    title="Copy phone number"
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-[11px] text-slate-300 transition hover:border-cyanNeon/40 hover:text-cyanNeon"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emeraldNeon" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        Copy
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-midnight/70 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violetNeon/10 text-violetNeon">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-mono text-[11px] uppercase text-slate-400">Location</p>
                    <p className="text-sm font-semibold text-white">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Required LinkedIn & GitHub Social Links */}
              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-slate-400">
                  Social Profiles
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {linkedinUrl ? (
                    <a
                      href={linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-cyanNeon/40 bg-cyanNeon/10 px-4 py-3 text-sm font-semibold text-cyanNeon transition hover:bg-cyanNeon hover:text-obsidian"
                    >
                      <Linkedin className="h-4 w-4" />
                      LinkedIn
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openSetupModal('linkedin', 'LinkedIn Profile')}
                      className="flex flex-col items-center justify-center rounded-xl border border-dashed border-cyanNeon/35 bg-cyanNeon/5 px-3 py-2.5 text-center transition hover:border-cyanNeon/65 hover:bg-cyanNeon/15"
                    >
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyanNeon">
                        <Linkedin className="h-4 w-4" />
                        LinkedIn
                      </span>
                      <span className="mt-0.5 font-mono text-[10px] text-slate-400">
                        Click to connect URL
                      </span>
                    </button>
                  )}

                  {githubUrl ? (
                    <a
                      href={githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-emeraldNeon/40 bg-emeraldNeon/10 px-4 py-3 text-sm font-semibold text-emeraldNeon transition hover:bg-emeraldNeon hover:text-obsidian"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() => openSetupModal('github', 'GitHub Profile')}
                      className="flex flex-col items-center justify-center rounded-xl border border-dashed border-emeraldNeon/35 bg-emeraldNeon/5 px-3 py-2.5 text-center transition hover:border-emeraldNeon/65 hover:bg-emeraldNeon/15"
                    >
                      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emeraldNeon">
                        <Github className="h-4 w-4" />
                        GitHub
                      </span>
                      <span className="mt-0.5 font-mono text-[10px] text-slate-400">
                        Click to connect URL
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8"
            >
              <h3 className="font-display text-xl font-bold text-white">
                Send a Message
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Fill out the form below to start a conversation.
              </p>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-xs uppercase text-slate-300"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your full name"
                    className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emeraldNeon"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-xs uppercase text-slate-300"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emeraldNeon"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-xs uppercase text-slate-300"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder="Opportunity, collaboration, or question"
                  className="w-full rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emeraldNeon"
                />
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-1.5 block font-mono text-xs uppercase text-slate-300"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Write your message here..."
                  className="w-full resize-y rounded-xl border border-white/15 bg-obsidian/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition focus:border-emeraldNeon"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {/* Honest Status Feedback */}
              {status.type === 'success' && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-emeraldNeon/35 bg-emeraldNeon/10 p-3.5 text-sm text-emeraldNeon">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'error' && (
                <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-3.5 text-sm text-rose-300">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.type === 'unconfigured' && (
                <div className="mt-4 space-y-3 rounded-xl border border-amber-400/35 bg-amber-400/10 p-4 text-xs leading-relaxed text-amber-200 sm:text-sm">
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <span>{status.message}</span>
                  </div>
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-amber-300 px-3.5 py-2 text-xs font-bold text-obsidian transition hover:bg-amber-200"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Send via Email App Instead
                  </a>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="submit"
                  disabled={status.type === 'loading'}
                  className="btn-shimmer inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-emeraldNeon to-cyanNeon px-6 py-3 text-sm font-bold text-obsidian shadow-[0_0_24px_rgba(0,245,160,0.25)] transition hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {status.type === 'loading' ? 'Sending...' : 'Send Message'}
                </button>

                <span className="font-mono text-[11px] text-slate-400">
                  {hasEmailJS || hasFormspree
                    ? 'Email service connected'
                    : 'Direct mailto fallback ready'}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
