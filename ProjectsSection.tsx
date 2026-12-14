import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolioData';

type ProjectFilter = 'all' | 'web' | 'engineering' | 'leadership';

const PROJECT_FILTERS: { id: ProjectFilter; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web App' },
  { id: 'engineering', label: 'Engineering / CAD' },
  { id: 'leadership', label: 'Leadership' },
];

function ProjectSchematic({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'web') {
    return (
      <svg
        viewBox="0 0 360 150"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <rect x="24" y="18" width="312" height="114" rx="10" stroke="#10B981" strokeOpacity="0.35" strokeWidth="1.2" fill="#070D0A" />
        <line x1="24" y1="42" x2="336" y2="42" stroke="#10B981" strokeOpacity="0.22" />
        <circle cx="42" cy="30" r="3" fill="#00FF66" fillOpacity="0.8" />
        <circle cx="54" cy="30" r="3" fill="#10B981" fillOpacity="0.4" />
        <circle cx="66" cy="30" r="3" fill="#10B981" fillOpacity="0.25" />
        <rect x="42" y="56" width="142" height="12" rx="3" fill="#00FF66" fillOpacity="0.22" />
        <rect x="42" y="76" width="118" height="7" rx="2" fill="#E4E4E7" fillOpacity="0.18" />
        <rect x="42" y="89" width="132" height="7" rx="2" fill="#E4E4E7" fillOpacity="0.12" />
        <rect x="42" y="106" width="76" height="14" rx="4" fill="#00FF66" fillOpacity="0.75" />
        <rect x="206" y="56" width="112" height="64" rx="6" stroke="#00FF66" strokeOpacity="0.35" fill="#0B1611" />
        <path d="M222 102 L245 80 L264 94 L298 68" stroke="#00FF66" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="298" cy="68" r="3.5" fill="#00FF66" />
      </svg>
    );
  }

  if (type === 'cad') {
    return (
      <svg
        viewBox="0 0 360 150"
        className="h-full w-full"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <pattern id="cad-grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" stroke="#10B981" strokeOpacity="0.12" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect x="24" y="18" width="312" height="114" rx="10" fill="url(#cad-grid)" stroke="#10B981" strokeOpacity="0.35" strokeWidth="1.2" />
        <rect x="132" y="46" width="96" height="58" rx="6" stroke="#00FF66" strokeOpacity="0.7" strokeWidth="1.5" fill="#07120C" />
        <rect x="150" y="60" width="60" height="30" rx="3" stroke="#10B981" strokeOpacity="0.45" strokeDasharray="3 3" />
        <path d="M68 58 H132 M68 75 H132 M68 92 H132" stroke="#00FF66" strokeOpacity="0.65" strokeWidth="1.4" />
        <path d="M228 58 H292 M228 75 H292 M228 92 H292" stroke="#00FF66" strokeOpacity="0.65" strokeWidth="1.4" />
        <circle cx="68" cy="58" r="3.5" fill="#00FF66" />
        <circle cx="68" cy="75" r="3.5" fill="#10B981" />
        <circle cx="68" cy="92" r="3.5" fill="#00FF66" />
        <circle cx="292" cy="58" r="3.5" fill="#00FF66" />
        <circle cx="292" cy="75" r="3.5" fill="#10B981" />
        <circle cx="292" cy="92" r="3.5" fill="#00FF66" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 150"
      className="h-full w-full"
      fill="none"
      aria-hidden="true"
    >
      <rect x="24" y="18" width="312" height="114" rx="10" stroke="#10B981" strokeOpacity="0.35" strokeWidth="1.2" fill="#070D0A" />
      <line x1="180" y1="54" x2="105" y2="96" stroke="#10B981" strokeOpacity="0.55" strokeWidth="1.5" />
      <line x1="180" y1="54" x2="255" y2="96" stroke="#10B981" strokeOpacity="0.55" strokeWidth="1.5" />
      <line x1="105" y1="96" x2="255" y2="96" stroke="#00FF66" strokeOpacity="0.35" strokeDasharray="4 4" strokeWidth="1.2" />
      <circle cx="180" cy="54" r="14" fill="#0B1811" stroke="#00FF66" strokeWidth="1.8" />
      <circle cx="180" cy="54" r="5" fill="#00FF66" />
      <circle cx="105" cy="96" r="11" fill="#0B1811" stroke="#10B981" strokeWidth="1.5" />
      <circle cx="105" cy="96" r="4" fill="#10B981" />
      <circle cx="255" cy="96" r="11" fill="#0B1811" stroke="#10B981" strokeWidth="1.5" />
      <circle cx="255" cy="96" r="4" fill="#10B981" />
    </svg>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<ProjectFilter>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const visibleProjects =
    filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterKey === filter);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="projects" className="border-t border-white/[0.06] py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-[#00FF66]">
              Selected Work
            </p>
            <h2
              className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Projects Showcase
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/[0.08] bg-[#0B110E] p-1"
          >
            {PROJECT_FILTERS.map((tab) => {
              const isActive = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setFilter(tab.id)}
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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.42,
                delay: index * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="glass-card glass-card-hover group flex flex-col overflow-hidden rounded-2xl"
            >
              {/* Custom SVG Technical Preview */}
              <div className="h-44 w-full border-b border-white/[0.06] bg-[#060A08] p-2">
                <ProjectSchematic type={project.visualType} />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-400">
                  <span className="font-mono font-medium text-[#00FF66]">
                    {project.category}
                  </span>
                  <span className="font-mono tabular-nums text-zinc-500">
                    {project.year}
                  </span>
                </div>

                <h3 className="font-display mt-2.5 text-xl font-semibold leading-snug text-white group-hover:text-[#00FF66] transition-colors duration-150">
                  {project.title}
                </h3>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-300">
                  {project.summary}
                </p>

                {/* Unboxed clean typographic tech stack */}
                <p className="mt-5 border-t border-white/[0.06] pt-4 font-mono text-xs leading-relaxed text-zinc-400">
                  {project.techStack.join(' · ')}
                </p>

                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="mt-5 inline-flex min-h-[40px] w-full items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-zinc-100 transition-colors duration-150 hover:border-[#00FF66]/60 hover:bg-emerald-950/40 hover:text-[#00FF66] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00FF66]"
                >
                  <span>View Project Details</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-emerald-500/30 p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-medium text-[#00FF66]">
                  {selectedProject.category} · {selectedProject.year}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display mt-1.5 text-2xl font-bold text-white"
                >
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 h-44 w-full overflow-hidden rounded-xl border border-white/[0.08] bg-[#060A08] p-2">
              <ProjectSchematic type={selectedProject.visualType} />
            </div>

            <div className="mt-6 space-y-5 text-sm leading-relaxed text-zinc-300">
              <div>
                <h4 className="font-display text-sm font-semibold text-white">
                  Challenge
                </h4>
                <p className="mt-1.5 text-zinc-400">{selectedProject.challenge}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-white">
                  Approach &amp; Implementation
                </h4>
                <p className="mt-1.5 text-zinc-400">{selectedProject.solution}</p>
              </div>

              <div>
                <h4 className="font-display text-sm font-semibold text-white">
                  Key Outcomes
                </h4>
                <ul className="mt-2 space-y-2">
                  {selectedProject.outcomes.map((outcome) => (
                    <li key={outcome} className="flex items-start gap-2.5 text-zinc-300">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#00FF66]"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-white/[0.08] pt-4">
                <p className="text-xs font-medium text-zinc-400">
                  Stack &amp; Focus Areas
                </p>
                <p className="mt-1.5 font-mono text-xs text-[#00FF66]">
                  {selectedProject.techStack.join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
