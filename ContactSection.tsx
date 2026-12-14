import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard may be unavailable in restricted contexts; ignore gracefully
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError('Please complete your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    form.subject.trim() || `Portfolio Inquiry from ${form.name.trim()}`
  )}&body=${encodeURIComponent(
    `From: ${form.name.trim()} (${form.email.trim()})\n\n${form.message.trim()}`
  )}`;

  return (
    <section id="contact" className="border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[#00FF66]">
            Get in Touch
          </p>
          <h2
            className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Let&apos;s Connect &amp; Collaborate
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Open to software and CAD engineering collaborations, non-profit partnerships, and cross-cultural initiatives.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Fast Info Cards */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {/* Email Card */}
            <div className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-xl p-5">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-950/40 shadow-[0_0_20px_-6px_rgba(0,255,102,0.45)]">
                  <Mail className="h-5 w-5 text-[#00FF66]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-400">Email</p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block truncate text-sm font-semibold text-white hover:text-[#00FF66] transition-colors"
                  >
                    {PROFILE.email}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.email, 'email')}
                aria-label="Copy email address"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66] cursor-pointer"
              >
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 text-[#00FF66]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Phone Card */}
            <div className="glass-card glass-card-hover flex items-center justify-between gap-3 rounded-xl p-5">
              <div className="flex min-w-0 items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-950/40 shadow-[0_0_20px_-6px_rgba(0,255,102,0.45)]">
                  <Phone className="h-5 w-5 text-[#00FF66]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-medium text-zinc-400">Phone</p>
                  <a
                    href={`tel:${PROFILE.phone}`}
                    className="font-mono mt-0.5 block text-sm font-semibold text-white tabular-nums hover:text-[#00FF66] transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(PROFILE.phone, 'phone')}
                aria-label="Copy phone number"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66] cursor-pointer"
              >
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 text-[#00FF66]" />
                ) : (
                  <Copy className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Location Card */}
            <div className="glass-card glass-card-hover flex items-center gap-4 rounded-xl p-5">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-950/40 shadow-[0_0_20px_-6px_rgba(0,255,102,0.45)]">
                <MapPin className="h-5 w-5 text-[#00FF66]" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-400">Location</p>
                <p className="mt-0.5 text-sm font-semibold text-white">
                  {PROFILE.location}
                </p>
              </div>
            </div>

            {/* Facebook Card */}
            <a
              href={PROFILE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-hover flex items-center justify-between gap-4 rounded-xl p-5 group"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-950/40 shadow-[0_0_20px_-6px_rgba(0,255,102,0.45)]">
                  <ExternalLink className="h-5 w-5 text-[#00FF66]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-zinc-400">Social</p>
                  <p className="mt-0.5 text-sm font-semibold text-white group-hover:text-[#00FF66] transition-colors">
                    Facebook Profile
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-zinc-400 group-hover:text-[#00FF66] transition-colors">
                Open
              </span>
            </a>
          </motion.div>

          {/* Right Column: Glassmorphic Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="glass-card relative overflow-hidden rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            {/* Subtle neon-green glow behind form */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl"
              style={{
                background: 'radial-gradient(circle, rgba(0,255,102,0.12), transparent 70%)',
              }}
            />

            {submitted ? (
              <div className="relative flex min-h-[340px] flex-col items-start justify-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#00FF66]/40 bg-emerald-950/50">
                  <CheckCircle2 className="h-6 w-6 text-[#00FF66]" aria-hidden="true" />
                </div>
                <h3 className="font-display mt-5 text-2xl font-bold text-white">
                  Message Ready to Send
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-zinc-300">
                  Thank you, {form.name}. Your inquiry has been prepared for{' '}
                  <span className="font-medium text-[#00FF66]">{PROFILE.email}</span>. You can launch your email app directly or send another note.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={mailtoHref}
                    className="btn-neon inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Open Email App</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setForm({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="inline-flex min-h-[44px] items-center rounded-lg border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66] cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="relative space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="e.g. Ayesha Rahman"
                      className="mt-2 w-full rounded-lg border border-white/10 bg-[#050706]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#00FF66] focus:outline-none focus:ring-1 focus:ring-[#00FF66]/50"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-lg border border-white/10 bg-[#050706]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#00FF66] focus:outline-none focus:ring-1 focus:ring-[#00FF66]/50"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                    placeholder="Project collaboration, non-profit outreach, or inquiry"
                    className="mt-2 w-full rounded-lg border border-white/10 bg-[#050706]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#00FF66] focus:outline-none focus:ring-1 focus:ring-[#00FF66]/50"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-zinc-300"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Share a brief overview of your idea or how we can collaborate..."
                    className="mt-2 w-full resize-none rounded-lg border border-white/10 bg-[#050706]/80 px-4 py-3 text-sm text-white placeholder:text-zinc-500 transition-colors focus:border-[#00FF66] focus:outline-none focus:ring-1 focus:ring-[#00FF66]/50"
                  />
                </div>

                {error && (
                  <p role="alert" className="text-xs font-medium text-rose-400">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="btn-neon inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-lg px-6 py-3 text-sm font-semibold cursor-pointer sm:w-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
