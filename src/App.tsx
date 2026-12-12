import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DisciplineMarquee from './components/DisciplineMarquee';
import AboutEducation from './components/AboutEducation';
import ExperienceTimeline from './components/ExperienceTimeline';
import ProjectsShowcase from './components/ProjectsShowcase';
import OpenSourceSection from './components/OpenSourceSection';
import SkillsSection from './components/SkillsSection';
import AchievementsSection from './components/AchievementsSection';
import ConnectAndContact from './components/ConnectAndContact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const scrollBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !scrollBarRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(scrollBarRef.current, {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#050811] text-slate-100">
        {/* Subtle scroll progress hairline */}
        <div
          ref={scrollBarRef}
          aria-hidden="true"
          style={{ transform: 'scaleX(0)' }}
          className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500"
        />

        <Navbar />

        <main>
          <Hero />
          <DisciplineMarquee />
          <AboutEducation />
          <ExperienceTimeline />
          <ProjectsShowcase />
          <OpenSourceSection />
          <SkillsSection />
          <AchievementsSection />
          <ConnectAndContact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
