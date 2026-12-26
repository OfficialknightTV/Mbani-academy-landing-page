import React from 'react';
import { BeforeAfterCompare } from './components/BeforeAfterCompare';
import { CloudSyncSettingsShowcase } from './components/CloudSyncSettingsShowcase';
import { EvolutionTimeline } from './components/EvolutionTimeline';
import { HeroSection } from './components/HeroSection';
import { InteractiveSandbox } from './components/InteractiveSandbox';
import { LiveGalleryAndCta } from './components/LiveGalleryAndCta';
import { Navbar } from './components/Navbar';
import { OverhaulBento } from './components/OverhaulBento';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen overflow-x-clip bg-black text-zinc-100">
        <Navbar />
        <main className="overflow-x-clip">
          <HeroSection />
          <InteractiveSandbox />
          <BeforeAfterCompare />
          <OverhaulBento />
          <CloudSyncSettingsShowcase />
          <EvolutionTimeline />
          <LiveGalleryAndCta />
        </main>
      </div>
    </ThemeProvider>
  );
}
