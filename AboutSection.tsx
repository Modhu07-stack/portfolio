import { motion } from 'motion/react';
import {
  Bike,
  Footprints,
  GraduationCap,
  Languages,
  MapPin,
  Users,
  Waves,
} from 'lucide-react';
import { EDUCATION, INTERESTS, PROFILE, type InterestItem } from '../data/portfolioData';

function InterestIcon({ iconName }: { iconName: InterestItem['iconName'] }) {
  const cls = 'h-4 w-4 text-[#00FF66] shrink-0';
  switch (iconName) {
    case 'running':
      return <Footprints className={cls} aria-hidden="true" />;
    case 'swimming':
      return <Waves className={cls} aria-hidden="true" />;
    case 'cycling':
      return <Bike className={cls} aria-hidden="true" />;
    case 'leadership':
      return <Users className={cls} aria-hidden="true" />;
    case 'multilingual':
      return <Languages className={cls} aria-hidden="true" />;
  }
}

export function AboutSection() {
  return (
    <section id="about" className="border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Bio & Active Pursuits */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-mono text-xs font-medium tracking-wider text-[#00FF66]">
              About &amp; Curriculum Vitae
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              The Person Behind the Code
            </h2>

            <p className="mt-6 text-base leading-relaxed text-zinc-300">
              {PROFILE.bio}
            </p>

            <div className="mt-10">
              <h3 className="font-display text-sm font-semibold tracking-wide text-zinc-200">
                Active Living &amp; Leadership Pursuits
              </h3>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {INTERESTS.map((item) => (
                  <div
                    key={item.id}
                    className="glass-card glass-card-hover flex items-center gap-3.5 rounded-xl px-4 py-3.5"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-950/35">
                      <InterestIcon iconName={item.iconName} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-zinc-100 truncate">
                        {item.label}
                      </p>
                      <p className="text-xs text-zinc-400 truncate">{item.caption}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column: Academic Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-2.5">
              <GraduationCap className="h-5 w-5 text-[#00FF66]" aria-hidden="true" />
              <h3 className="font-display text-xl font-semibold text-white">
                Academic Timeline
              </h3>
            </div>

            <div className="relative mt-8 space-y-6 pl-7 before:absolute before:top-2 before:bottom-2 before:left-[9px] before:w-px before:bg-gradient-to-b before:from-[#00FF66]/70 before:via-emerald-500/30 before:to-white/10">
              {EDUCATION.map((edu, index) => (
                <motion.article
                  key={edu.id}
                  initial={{ opacity: 0, x: 12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.38,
                    delay: index * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="glass-card glass-card-hover relative rounded-xl p-5 sm:p-6"
                >
                  {/* Luminous timeline node */}
                  <span
                    aria-hidden="true"
                    className={`absolute top-6 -left-[25px] h-3.5 w-3.5 rotate-45 border ${
                      edu.current
                        ? 'border-[#00FF66] bg-[#00FF66] shadow-[0_0_14px_rgba(0,255,102,0.85)]'
                        : 'border-emerald-400/70 bg-[#050706]'
                    }`}
                  />

                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs text-zinc-400">
                    <span className="font-mono font-medium text-[#00FF66] tabular-nums">
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                      {edu.location}
                    </span>
                  </div>

                  <h4 className="font-display mt-2 text-lg font-semibold text-white">
                    {edu.institution}
                  </h4>
                  <p className="mt-0.5 text-sm font-medium text-emerald-300/90">
                    {edu.degree}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                    {edu.focus}
                  </p>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
