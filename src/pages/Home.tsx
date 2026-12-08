import { usePageMeta } from '../hooks/usePageMeta';
import { pageMeta } from '../data/seo';
import Hero from '../components/sections/Hero';
import Stats from '../components/sections/Stats';
import SolutionsPreview from '../components/sections/SolutionsPreview';
import ServicesPreview from '../components/sections/ServicesPreview';
import IndustriesPreview from '../components/sections/IndustriesPreview';
import Technology from '../components/sections/Technology';
import Process from '../components/sections/Process';
import ProjectsPreview from '../components/sections/ProjectsPreview';
import AboutPreview from '../components/sections/AboutPreview';
import CeoMessage from '../components/sections/CeoMessage';
import Values from '../components/sections/Values';
import CtaBanner from '../components/sections/CtaBanner';
import ContactSection from '../components/sections/ContactSection';

export default function Home() {
  usePageMeta(pageMeta.home);
  return (
    <>
      <Hero />
      <Stats />
      <SolutionsPreview />
      <ServicesPreview />
      <IndustriesPreview />
      <Technology />
      <Process />
      <ProjectsPreview />
      <AboutPreview />
      <CeoMessage />
      <Values />
      <CtaBanner />
      <ContactSection />
    </>
  );
}
