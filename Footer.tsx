import { ExternalLink, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export function Footer() {
  return (
    <footer className="no-print border-t border-white/[0.08] bg-[#040605] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            {PROFILE.brandMark}
          </p>
          <p className="mt-1 text-xs text-zinc-400">
            Copyright &copy; 2026 {PROFILE.fullName}. Built with dark neon aesthetics.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-400">
          <a href="#home" className="hover:text-[#00FF66] transition-colors">
            Home
          </a>
          <a href="#projects" className="hover:text-[#00FF66] transition-colors">
            Projects
          </a>
          <a href="#about" className="hover:text-[#00FF66] transition-colors">
            About
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[#00FF66] transition-colors"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Email</span>
          </a>
          <a
            href={PROFILE.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#00FF66] transition-colors"
          >
            <span>Facebook</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
