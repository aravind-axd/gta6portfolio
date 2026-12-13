import { useState } from 'react';
import { EditionsSection } from './components/EditionsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { LeonidaMapSection } from './components/LeonidaMapSection';
import { Navbar } from './components/Navbar';
import { ProtagonistsSection } from './components/ProtagonistsSection';
import { ReserveModal } from './components/ReserveModal';
import { ShowcaseSection } from './components/ShowcaseSection';
import { EDITIONS, type EditionTier } from './data/gtaData';
import './App.css';

export function App() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [selectedEdition, setSelectedEdition] = useState<EditionTier | null>(null);

  const openReserve = (edition?: EditionTier) => {
    setSelectedEdition(edition ?? EDITIONS[1]);
    setReserveOpen(true);
  };

  return (
    <div className="app-shell">
      <Navbar onOpenReserve={() => openReserve()} />

      <main>
        <HeroSection onOpenReserve={() => openReserve()} />
        <ProtagonistsSection />
        <LeonidaMapSection />
        <ShowcaseSection />
        <GallerySection />
        <EditionsSection onSelectEdition={(tier) => openReserve(tier)} />
      </main>

      <Footer />

      {reserveOpen && (
        <ReserveModal
          edition={selectedEdition}
          onClose={() => setReserveOpen(false)}
        />
      )}
    </div>
  );
}

export default App;
