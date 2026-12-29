import React from 'react';
import HeroSection from '../components/sections/HeroSection';
import AboutSection from '../components/sections/AboutSection';
import ExpertiseSection from '../components/sections/ExpertiseSection';
import ProjectsSection from '../components/sections/ProjectsSection';
import ExperienceEducationSplit from '../components/sections/ExperienceEducationSplit';
import InterestsSection from '../components/sections/InterestsSection';
import ContactSection from '../components/sections/ContactSection';

const Home = () => {
  return (
    <main className="w-full overflow-x-hidden">
      <HeroSection />
      <AboutSection />
      <ExpertiseSection />
      <ProjectsSection />
      <ExperienceEducationSplit />
      <InterestsSection />
      <ContactSection />
    </main>
  );
};

export default Home;
