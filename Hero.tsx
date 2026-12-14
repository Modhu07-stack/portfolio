import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Code2, Globe, Mail, User } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Hero() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-24"
    >
      {/* Ambient dark emerald radial lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[760px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 255, 102, 0.14) 0%, rgba(16, 185, 129, 0.05) 45%, transparent 72%)',
        }}
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Cinematic Typography */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="font-mono text-sm font-medium tracking-wider text-zinc-400">
              Hello, I&apos;m
            </p>

            <h1
              className="font-display mt-3 font-bold tracking-tight text-neon-glow"
              style={{
                fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)',
                lineHeight: 1.06,
                textWrap: 'balance',
              }}
            >
              {PROFILE.fullName}
            </h1>

            <p className="mt-5 font-display text-lg font-medium tracking-wide text-zinc-100 sm:text-xl">
              {PROFILE.role}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-[17px]">
              {PROFILE.heroSubtext}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="btn-neon inline-flex min-h-[44px] items-center gap-2.5 rounded-lg px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66]"
              >
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-emerald-500/40 bg-emerald-950/25 px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors duration-150 hover:border-[#00FF66] hover:bg-emerald-950/50 hover:text-[#00FF66] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66]"
              >
                <Mail className="h-4 w-4 text-[#00FF66]" aria-hidden="true" />
                <span>Get in Touch</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Prominent Portrait Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex items-center justify-center lg:col-span-5"
          >
            {/* Subtle neon green radial glow behind portrait */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 rounded-3xl blur-2xl"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(0, 255, 102, 0.24) 0%, rgba(16, 185, 129, 0.08) 55%, transparent 78%)',
              }}
            />

            <div className="glass-card relative w-full max-w-[420px] overflow-hidden rounded-2xl p-3 lg:h-full lg:max-w-none">
              <div className="relative h-[400px] w-full overflow-hidden rounded-xl bg-[#0B110E] sm:h-[460px] lg:h-full lg:min-h-[460px]">
                {!imgError ? (
                  <img
                    src={PROFILE.portraitPath}
                    alt="Portrait of Mohammad Mehedi Hasan Modhu"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B1611] to-[#050706] p-6 text-center">
                    <User className="h-14 w-14 text-[#00FF66]/70" aria-hidden="true" />
                    <p className="font-display text-lg font-semibold text-zinc-200">
                      {PROFILE.fullName}
                    </p>
                  </div>
                )}

                {/* Bottom contrast scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050706]/85 via-transparent to-[#050706]/20"
                />

                {/* Clean floating glassmorphic badge 1 */}
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.25 }}
                  className="glass-card absolute top-4 left-4 flex items-center gap-2.5 rounded-lg border-emerald-400/30 px-3.5 py-2 shadow-lg"
                >
                  <Code2 className="h-4 w-4 shrink-0 text-[#00FF66]" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-zinc-100 whitespace-nowrap">
                    C / C++ Engineering
                  </span>
                </motion.div>

                {/* Clean floating glassmorphic badge 2 */}
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.32 }}
                  className="glass-card absolute right-4 bottom-4 flex items-center gap-2.5 rounded-lg border-emerald-400/30 px-3.5 py-2 shadow-lg"
                >
                  <Globe className="h-4 w-4 shrink-0 text-[#00FF66]" aria-hidden="true" />
                  <span className="font-mono text-xs font-medium text-zinc-100 whitespace-nowrap">
                    English &amp; Chinese
                  </span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width Architectural Quick Stats Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="glass-card mt-12 grid grid-cols-1 divide-y divide-white/[0.08] rounded-xl md:grid-cols-3 md:divide-x md:divide-y-0"
        >
          {PROFILE.quickStats.map((stat) => (
            <div key={stat.label} className="px-6 py-4">
              <p className="text-xs font-medium text-zinc-400">{stat.label}</p>
              <p className="font-display mt-1 text-base font-semibold text-zinc-100">
                {stat.value}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
