"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  PROJECT_CATEGORIES,
  type PortfolioProjectDTO,
  type ProfileDTO,
  type ProjectCategory,
} from "@/types/portfolio";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WorkExplorer } from "@/components/WorkExplorer";
import { CraftAndPrintSection } from "@/components/CraftAndPrintSection";
import { ServicesSection } from "@/components/ServicesSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { WhatsAppFloatingButton } from "@/components/WhatsAppFloatingButton";

function CategoryQuerySync({
  onSync,
}: {
  onSync: (cat: "All" | ProjectCategory) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const param = searchParams.get("category");
    if (param && (PROJECT_CATEGORIES as string[]).includes(param)) {
      onSync(param as ProjectCategory);
    }
  }, [searchParams, onSync]);

  return null;
}

interface PortfolioShellProps {
  profile: ProfileDTO;
  projects: PortfolioProjectDTO[];
}

export function PortfolioShell({ profile, projects }: PortfolioShellProps) {
  const [activeCategory, setActiveCategory] = useState<
    "All" | ProjectCategory
  >("All");
  const normalizedProjects = projects.map((project) => ({
    ...project,
    videoUrl: project.videoUrl?.trim() || project.mockupVideoUrl?.trim() || "",
  }));

  return (
    <div className="min-h-screen flex flex-col bg-[var(--studio-bg)]">
      <Suspense fallback={null}>
        <CategoryQuerySync onSync={setActiveCategory} />
      </Suspense>

      <Navbar
        cvUrl={profile.cvUrl}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <main className="flex-1">
        <HeroSection profile={profile} projects={normalizedProjects} />
        <WorkExplorer
          projects={normalizedProjects}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <CraftAndPrintSection />
        <ServicesSection services={profile.services} />
        <AboutSection profile={profile} />
        <ContactSection profile={profile} />
      </main>

      <Footer profile={profile} />
      <WhatsAppFloatingButton
        whatsapp={profile.whatsapp}
        designerName={profile.name}
      />
    </div>
  );
}
