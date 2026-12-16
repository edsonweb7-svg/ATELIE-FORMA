import { useState } from 'react';
import { CatalogSection } from './components/CatalogSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { InvestorSection } from './components/InvestorSection';
import { ProcessSection } from './components/ProcessSection';
import { QuoteSimulator, type SimulatorPreset } from './components/QuoteSimulator';
import type { CatalogProject } from './data/projects';

export default function App() {
  const [simulatorPreset, setSimulatorPreset] = useState<SimulatorPreset | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectProjectForQuote = (project: CatalogProject) => {
    setSimulatorPreset({
      id: Date.now(),
      propertyType: project.recommendedPropertyType,
      rooms: project.recommendedRooms,
      referenceTitle: project.title,
      targetStep: 3,
    });
    scrollToSection('simulador');
  };

  const handleSelectStudioPackage = () => {
    setSimulatorPreset({
      id: Date.now(),
      propertyType: 'studio',
      rooms: ['dormitorio', 'cozinha', 'sala', 'banheiro'],
      referenceTitle: 'Pacote Completo (Dormitório + Cozinha + Sala + Banheiro)',
      targetStep: 3,
    });
    scrollToSection('simulador');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1C1C1C]">
      <Header />

      <main>
        <Hero
          onSimulateClick={() => scrollToSection('simulador')}
          onExploreProjectsClick={() => scrollToSection('ambientes')}
        />

        <CatalogSection onSelectProjectForQuote={handleSelectProjectForQuote} />

        <QuoteSimulator
          preset={simulatorPreset}
          onClearPreset={() => setSimulatorPreset(null)}
        />

        <ProcessSection />

        <InvestorSection onSelectStudioPackage={handleSelectStudioPackage} />

        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
