import {
  Header,
  Footer,
  HeroSection,
  AboutSection,
  SkillsSection,
  PortfolioSection,
  ExperienceSection,
  ActivitySection,
  TestimonialsSection,
  Contact
} from '@/components';
import { BackgroundEffects } from '@/components/ui/BackgroundEffects';

export default function Home() {
  return (
    <div className="min-h-screen relative">
      {/* Global Background Effects */}
      <div className="fixed inset-0 z-0">
        <BackgroundEffects variant="particles" intensity="medium" />
      </div>
      
      <div className="relative z-10">
        <Header />
        
        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <PortfolioSection />
          <ExperienceSection />
          <ActivitySection />
          <TestimonialsSection />
          <Contact />
        </main>
        
        <Footer />
      </div>
    </div>
  );
}
