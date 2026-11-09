import React, { useState } from 'react';
import CharacterCanvas from './components/CharacterCanvas';
import Navbar from './components/Navbar';
import HeroContent from './components/HeroContent';
import CustomCursor from './components/CustomCursor';
import InfoModal from './components/InfoModal';

export default function App() {
  const [activeModal, setActiveModal] = useState(null);
  const [isCursorHovered, setIsCursorHovered] = useState(false);

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-[#F00A05] select-none">
      {/* Custom Magnetic Cursor */}
      <CustomCursor isHovered={isCursorHovered} />

      {/* Zero-Ghosting 60 FPS Canvas with Character Tracking & Center Eye Contact */}
      <CharacterCanvas />

      {/* Floating Frosted-Glass Navigation Pill Centered at Top */}
      <Navbar
        onOpenSection={(section) => setActiveModal(section)}
        onHoverChange={setIsCursorHovered}
      />

      {/* Hero Typography & CTA Buttons (Bottom-Left) */}
      <HeroContent
        onResumeClick={() => setActiveModal('resume')}
        onContactClick={() => setActiveModal('contact')}
        onHoverChange={setIsCursorHovered}
      />

      {/* Interactive Detail Modal for Work, About, Contact & Resume */}
      <InfoModal
        activeSection={activeModal}
        onClose={() => setActiveModal(null)}
        onHoverChange={setIsCursorHovered}
      />
    </main>
  );
}
