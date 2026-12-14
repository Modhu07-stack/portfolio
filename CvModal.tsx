import { useEffect } from 'react';
import { Download, Printer, X } from 'lucide-react';
import {
  EDUCATION,
  INTERESTS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  generatePlainTextCv,
} from '../data/portfolioData';

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

export function CvModal({ open, onClose }: CvModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleDownloadTxt = () => {
    const content = generatePlainTextCv();
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Mohammad_Mehedi_Hasan_Modhu_CV.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="glass-card print-cv-sheet relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border-emerald-500/30"
      >
        {/* Modal Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#070B09] px-6 py-4">
          <div>
            <p className="font-mono text-xs text-[#00FF66]">Curriculum Vitae</p>
            <h2 id="cv-modal-title" className="font-display text-lg font-semibold text-white">
              {PROFILE.fullName}
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[38px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-100 transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / PDF</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTxt}
              className="btn-neon inline-flex min-h-[38px] items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download CV</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-zinc-300 transition-colors hover:border-[#00FF66]/50 hover:text-[#00FF66] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Formatted CV Document Body */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-7 text-sm leading-relaxed text-zinc-300">
          <div className="border-b border-white/10 pb-5">
            <h3 className="font-display text-2xl font-bold text-white print:text-black">
              {PROFILE.fullName}
            </h3>
            <p className="mt-1 font-medium text-[#00FF66] print:text-emerald-700">
              {PROFILE.role}
            </p>
            <p className="mt-2 font-mono text-xs text-zinc-400 print:text-zinc-700">
              {PROFILE.location} · {PROFILE.email} · {PROFILE.phone}
            </p>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Profile
            </h4>
            <p className="mt-2 text-zinc-300 print:text-zinc-800">{PROFILE.bio}</p>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Education
            </h4>
            <div className="mt-3 space-y-3">
              {EDUCATION.map((edu) => (
                <div
                  key={edu.id}
                  className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline"
                >
                  <div>
                    <p className="font-semibold text-white print:text-black">
                      {edu.institution}
                    </p>
                    <p className="text-xs text-zinc-400 print:text-zinc-700">
                      {edu.degree}
                    </p>
                  </div>
                  <p className="font-mono text-xs text-[#00FF66] print:text-emerald-700 shrink-0">
                    {edu.period}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Skills &amp; Languages
            </h4>
            <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id}>
                  <p className="text-xs font-semibold text-white print:text-black">
                    {group.title}
                  </p>
                  <ul className="mt-1.5 space-y-1 text-xs text-zinc-400 print:text-zinc-700">
                    {group.items.map((item) => (
                      <li key={item.name}>
                        {item.name} ({item.levelLabel})
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Selected Projects
            </h4>
            <div className="mt-3 space-y-3">
              {PROJECTS.map((proj) => (
                <div key={proj.id}>
                  <p className="font-semibold text-white print:text-black">
                    {proj.title}{' '}
                    <span className="font-mono text-xs font-normal text-zinc-400">
                      · {proj.category}
                    </span>
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400 print:text-zinc-700">
                    {proj.summary}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-4">
            <p className="text-xs text-zinc-400 print:text-zinc-700">
              <span className="font-semibold text-zinc-200 print:text-black">Interests:</span>{' '}
              {INTERESTS.map((i) => i.label).join(' · ')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
