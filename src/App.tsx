import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionConfig } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DisciplineMarquee from './components/DisciplineMarquee';
import AboutEducation from './components/AboutEducation';
import SkillsSection from './components/SkillsSection';
import ProjectsShowcase from './components/ProjectsShowcase';
import ExperienceTimeline from './components/ExperienceTimeline';
import AchievementsSection from './components/AchievementsSection';
import OpenSourceSection from './components/OpenSourceSection';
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
      <div className="min-h-screen bg-[#11071F] text-[#FFFFFF]">
        {/* Subtle purple scroll progress hairline */}
        <div
          ref={scrollBarRef}
          aria-hidden="true"
          style={{ transform: 'scaleX(0)' }}
          className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-[#321350] via-[#A855F7] to-[#D4CFD9]"
        />

        <Navbar />

        <main>
          <Hero />
          <DisciplineMarquee />
          <AboutEducation />
          <SkillsSection />
          <ProjectsShowcase />
          <ExperienceTimeline />
          <AchievementsSection />
          <OpenSourceSection />
          <ConnectAndContact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
