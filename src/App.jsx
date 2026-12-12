import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import AnimatedBackground from './components/AnimatedBackground';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import ProblemSection from './components/ProblemSection';
import SolutionSection from './components/SolutionSection';
import FeaturesSection from './components/FeaturesSection';
import ComparisonSection from './components/ComparisonSection';
import PipelineSection from './components/PipelineSection';
import WhySection from './components/WhySection';
import TechnologiesSection from './components/TechnologiesSection';
import DemoSection from './components/DemoSection';
import TeamSection from './components/TeamSection';
import FutureScopeSection from './components/FutureScopeSection';
import DownloadSection from './components/DownloadSection';
import AchievementSection from './components/AchievementSection';
import Footer from './components/Footer';
import DownloadModal from './components/DownloadModal';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const lenisRef = useRef(null);
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: 0 });
      }
    };
    document.addEventListener('click', handleAnchorClick);

    const handleOpenModal = () => setShowDownloadModal(true);
    window.addEventListener('openDownloadModal', handleOpenModal);

    return () => {
      window.removeEventListener('openDownloadModal', handleOpenModal);
      document.removeEventListener('click', handleAnchorClick);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (showDownloadModal) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [showDownloadModal]);

  return (
    <div className="relative min-h-screen bg-[#0F172A] overflow-x-hidden">
      <AnimatedBackground />
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <ComparisonSection />
        <PipelineSection />
        <WhySection />
        <TechnologiesSection />
        <DemoSection />
        <TeamSection />
        <FutureScopeSection />
        <DownloadSection />
        <AchievementSection />
      </main>
      <Footer />
      <DownloadModal
        isOpen={showDownloadModal}
        onClose={() => setShowDownloadModal(false)}
      />
    </div>
  );
}
