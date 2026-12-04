import React from 'react';
import { MotionConfig } from 'framer-motion';
import AnimatedBackground from './components/AnimatedBackground';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import LinkSetupModal from './components/LinkSetupModal';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import QuickNavDots from './components/QuickNavDots';
import ScrollProgress from './components/ScrollProgress';
import { PortfolioLinksProvider } from './context/PortfolioLinksContext';
import AboutSection from './sections/AboutSection';
import ContactSection from './sections/ContactSection';
import CredentialsSection from './sections/CredentialsSection';
import GitHubSection from './sections/GitHubSection';
import HeroSection from './sections/HeroSection';
import ProjectsSection from './sections/ProjectsSection';
import SkillsSection from './sections/SkillsSection';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <PortfolioLinksProvider>
        <div className="relative min-h-screen bg-obsidian text-slate-100">
          <LoadingScreen />
          <AnimatedBackground />
          <ScrollProgress />
          <CustomCursor />
          <Navbar />
          <QuickNavDots />
          <LinkSetupModal />
          <main className="relative z-10">
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <GitHubSection />
            <CredentialsSection />
            <ContactSection />
          </main>
          <div className="relative z-10">
            <Footer />
          </div>
        </div>
      </PortfolioLinksProvider>
    </MotionConfig>
  );
}
