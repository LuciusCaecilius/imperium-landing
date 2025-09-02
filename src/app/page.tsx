
import * as React from 'react';
import { AboutSection } from '@/components/sections/about';
import { ArchitectureSection } from '@/components/sections/architecture';
import { CtaSection } from '@/components/sections/cta';
import { FeaturesSection } from '@/components/sections/features';
import { FlowSection } from '@/components/sections/flow';
import { HeroSection } from '@/components/sections/hero';
import { HomeLayout } from '@/components/layout/home-layout';

export default function Home() {
  return (
    <HomeLayout>
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <FlowSection />
      <ArchitectureSection />
      <CtaSection />
    </HomeLayout>
  );
}
