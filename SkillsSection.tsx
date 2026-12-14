import { useState } from 'react';
import { motion } from 'motion/react';
import { Code2, Compass, Globe2 } from 'lucide-react';
import { SKILL_GROUPS, type SkillCategory } from '../data/portfolioData';

type FilterOption = 'all' | SkillCategory;

const FILTER_TABS: { id: FilterOption; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'core', label: 'Languages & Core' },
  { id: 'spoken', label: 'Spoken Languages' },
  { id: 'leadership', label: 'Leadership & Soft Skills' },
];

function CategoryIcon({ category }: { category: SkillCategory }) {
  const cls = 'h-4 w-4 text-[#00FF66]';
  switch (category) {
    case 'core':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'spoken':
      return <Globe2 className={cls} aria-hidden="true" />;
    case 'leadership':
      return <Compass className={cls} aria-hidden="true" />;
  }
}

export function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === activeFilter);

  return (
    <section id="skills" className="border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[#00FF66]">
              Capabilities &amp; Fluency
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Skills &amp; Languages
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter skills by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0B110E] p-1"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66] ${
                    isActive
                      ? 'bg-[#00FF66] text-[#041008] font-semibold shadow-[0_0_18px_-4px_rgba(0,255,102,0.55)]'
                      : 'text-zinc-400 hover:bg-white/[0.04] hover:text-zinc-100'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          className={`mt-10 grid grid-cols-1 gap-6 ${
            visibleGroups.length === 1
              ? 'lg:grid-cols-1 max-w-3xl'
              : 'lg:grid-cols-3'
          }`}
        >
          {visibleGroups.map((group, groupIndex) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: groupIndex * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-card glass-card-hover flex flex-col rounded-2xl p-6"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-950/40">
                  <CategoryIcon category={group.id} />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {group.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5 border-t border-white/[0.06] pt-5">
                {group.items.map((skill, idx) => (
                  <div key={skill.name}>
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-semibold text-zinc-100">
                        {skill.name}
                      </span>
                      <span className="font-mono text-xs text-[#00FF66] tabular-nums whitespace-nowrap shrink-0">
                        {skill.levelLabel} · {skill.percent}%
                      </span>
                    </div>

                    {/* Compositor-only progress bar */}
                    <div
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]"
                    >
                      <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: skill.percent / 100 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: 0.55,
                          delay: 0.1 + idx * 0.06,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                        className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#10B981] to-[#00FF66] shadow-[0_0_12px_rgba(0,255,102,0.5)]"
                      />
                    </div>

                    <p className="mt-2 text-xs leading-relaxed text-zinc-400">
                      {skill.detail}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
