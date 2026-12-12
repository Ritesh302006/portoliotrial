import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-white/10 bg-[#04060e] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-lg font-semibold text-white">
              Designed &amp; Built by Ritesh Kumar
            </p>
            <p className="mt-1 text-sm text-slate-300">
              Turning Ideas Into Intelligent Solutions.
            </p>
            <p className="mt-1 font-mono text-xs text-cyan-300">
              Building. Learning. Contributing. Growing.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={SOCIAL_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ritesh Kumar GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#090f20] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ritesh Kumar LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#090f20] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              aria-label="Contact Ritesh Kumar"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#090f20] text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-[#090f20] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400">
          <p>© {year} Ritesh Kumar. All rights reserved.</p>
          <p>JMIT, Radaur · Haryana, India</p>
        </div>
      </div>
    </footer>
  );
}
