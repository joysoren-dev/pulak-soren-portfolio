"use client";

import React, { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getCategoryBySlug } from "@/data/categories";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { WorkExplorer } from "@/components/WorkExplorer";
import { PrintCraftSpotlight } from "@/components/PrintCraftSpotlight";
import { AboutPoster } from "@/components/AboutPoster";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { FloatingHireBar } from "@/components/FloatingHireBar";

function CategoryQuerySync({
  onSync,
}: {
  onSync: (slug: string) => void;
}) {
  const searchParams = useSearchParams();

  useEffect(() => {
    const param = searchParams.get("category");
    if (param && getCategoryBySlug(param)) {
      onSync(param);
    }
  }, [searchParams, onSync]);

  return null;
}

export function PortfolioShell() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  return (
    <div className="min-h-screen flex flex-col">
      <Suspense fallback={null}>
        <CategoryQuerySync onSync={setActiveCategory} />
      </Suspense>

      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
      />

      <main className="flex-1">
        <HeroSection />
        <WorkExplorer
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <PrintCraftSpotlight />
        <AboutPoster />
        <ContactSection />
      </main>

      <Footer />
      <FloatingHireBar />
    </div>
  );
}

