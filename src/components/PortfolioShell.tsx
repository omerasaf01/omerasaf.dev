"use client";

import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { DynamicShaderSurface3D } from "@/components/three/ThreeCanvasWrappers";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { LatestArticlesSection } from "@/components/LatestArticlesSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { SkillsSection } from "@/components/SkillsSection";
import { EducationCertificatesSection } from "@/components/EducationCertificatesSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import type { GithubRepo } from "@/lib/github";
import type { Article } from "@/types/article";

interface PortfolioShellProps {
  repos: GithubRepo[];
  latestArticles: Article[];
}

export function PortfolioShell({ repos, latestArticles }: PortfolioShellProps) {
  return (
    <SmoothScrollProvider>
      <div className="relative flex min-h-screen flex-col">
        <DynamicShaderSurface3D />
        <Navbar />
        <main id="main-content" className="relative z-10 flex-1">
          <HeroSection />
          <ProjectsSection repos={repos} />
          <LatestArticlesSection articles={latestArticles} />
          <ExperienceSection />
          <SkillsSection />
          <EducationCertificatesSection />
          <ContactSection />
        </main>
        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
