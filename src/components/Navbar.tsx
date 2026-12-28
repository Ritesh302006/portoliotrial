import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CINEMA_EASE } from './MotionPrimitives';

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'open-source', label: 'Open Source' },
];

const MOBILE_LINKS = [
  { id: 'home', label: 'Home' },
  ...NAV_LINKS,
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: "Let's Connect" },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = [
      'home',
      'about',
      'skills',
      'projects',
      'experience',
      'achievements',
      'open-source',
      'contact',
    ];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: '-32% 0px -56% 0px' },
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.78, ease: CINEMA_EASE }}
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-[420ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled
          ? 'border-b border-[#34204B] bg-[#11071F]/90 shadow-[0_14px_38px_-16px_rgba(6,2,14,0.95)] backdrop-blur-md'
          : 'border-b border-transparent bg-gradient-to-b from-[#11071F]/80 via-[#11071F]/35 to-transparent backdrop-blur-[2px]'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-lg font-bold tracking-tight text-[#FFFFFF] transition-colors duration-300 hover:text-[#A855F7] whitespace-nowrap shrink-0"
        >
          Ritesh Kumar
        </a>

        {/* Zone 2: Clean single-line links with active purple hairline */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`relative py-1 text-sm font-medium transition-colors duration-300 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#FFFFFF]'
                    : 'nav-link-line text-[#D4CFD9] hover:text-[#FFFFFF]'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{ duration: 0.44, ease: CINEMA_EASE }}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#A855F7] shadow-[0_0_12px_rgba(168,85,247,0.7)]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Hamburger */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="btn-kinetic hidden rounded-lg bg-[#A855F7] px-4 py-2 text-xs font-semibold text-[#06020E] shadow-[0_8px_24px_-10px_rgba(168,85,247,0.65)] hover:bg-[#D4CFD9] whitespace-nowrap shrink-0 md:inline-flex"
          >
            Let&apos;s Connect
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#34204B] bg-[#190C2C] text-[#FFFFFF] transition-colors duration-300 hover:border-[#A855F7] hover:text-[#A855F7] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Cinematic Mobile Curtain Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={{ opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.36, ease: CINEMA_EASE }}
            aria-label="Mobile navigation"
            className="border-t border-[#34204B] bg-[#11071F]/96 px-4 py-4 shadow-[0_20px_40px_rgba(6,2,14,0.92)] backdrop-blur-md md:hidden"
          >
            <div className="grid grid-cols-2 gap-2">
              {MOBILE_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors duration-300 ${
                      isActive
                        ? 'border-[#A855F7]/60 bg-[#321350]/70 text-[#FFFFFF]'
                        : 'border-transparent text-[#D4CFD9] hover:border-[#34204B] hover:bg-[#190C2C] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
