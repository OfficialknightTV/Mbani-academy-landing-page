import React from 'react';
import { AmbientBackdrop } from './components/AmbientBackdrop';
import { BeforeAfterCompare } from './components/BeforeAfterCompare';
import { CloudSyncSettingsShowcase } from './components/CloudSyncSettingsShowcase';
import { EvolutionTimeline } from './components/EvolutionTimeline';
import { HeroSection } from './components/HeroSection';
import { InteractiveSandbox } from './components/InteractiveSandbox';
import { LiveGalleryAndCta } from './components/LiveGalleryAndCta';
import { Navbar } from './components/Navbar';
import { OverhaulBento } from './components/OverhaulBento';
import { StoryManifesto } from './components/StoryManifesto';
import { LearnerProvider } from './context/LearnerContext';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <LearnerProvider>
        <div className="relative min-h-screen overflow-x-clip text-zinc-100">
          <AmbientBackdrop />
          <div className="relative z-10">
            <Navbar />
            <main className="overflow-x-clip">
              <HeroSection />
              <StoryManifesto />
              <InteractiveSandbox />
              <BeforeAfterCompare />
              <OverhaulBento />
              <CloudSyncSettingsShowcase />
              <EvolutionTimeline />
              <LiveGalleryAndCta />
            </main>
          </div>
        </div>
      </LearnerProvider>
    </ThemeProvider>
  );
}
