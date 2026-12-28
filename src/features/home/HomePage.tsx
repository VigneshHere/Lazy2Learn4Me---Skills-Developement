import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { ClassSpotlightSection } from './ClassSpotlightSection';
import { HeroSection } from './HeroSection';
import { SkillsTeaserSection } from './SkillsTeaserSection';
import { WelcomeSection } from './WelcomeSection';

export function HomePage() {
  useDocumentTitle();

  return (
    <>
      <HeroSection />
      <WelcomeSection />
      <SkillsTeaserSection />
      <ClassSpotlightSection />
    </>
  );
}
