import type { ViewMode } from '../data/portfolio';
import { HeroSection } from './sections/HeroSection';
import { AboutSection, SkillsSection } from './sections/AboutAndSkillsSection';
import { ExperienceSection } from './sections/ExperienceSection';
import {
  MilestonesAndEducationSection,
  ProjectsSection,
} from './sections/ProjectsAndMilestonesSection';
import { ContactSection } from './sections/ContactSection';

interface PortfolioViewProps {
  onNavigateView: (view: ViewMode, sectionId?: string) => void;
}

export function PortfolioView({ onNavigateView }: PortfolioViewProps) {
  return (
    <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
      <HeroSection onNavigateView={onNavigateView} />
      <ProjectsSection onNavigateView={onNavigateView} />
      <ExperienceSection />
      <AboutSection />
      <SkillsSection />
      <MilestonesAndEducationSection />
      <ContactSection />
    </main>
  );
}
