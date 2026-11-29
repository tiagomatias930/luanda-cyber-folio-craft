import { useEffect, useState } from "react";
import { Lang } from "@/data/portfolio";
import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { StatsStrip } from "@/components/portfolio/StatsStrip";
import { AboutSection } from "@/components/portfolio/AboutSection";
import { SkillsSection } from "@/components/portfolio/SkillsSection";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { ExperienceSection } from "@/components/portfolio/ExperienceSection";
import { CtaFooter } from "@/components/portfolio/CtaFooter";

const LANG_STORAGE_KEY = "lang";

const Index = () => {
  const [lang, setLang] = useState<Lang>(() => {
    if (typeof window === "undefined") return "pt";
    const stored = localStorage.getItem(LANG_STORAGE_KEY);
    return stored === "en" || stored === "pt" ? stored : "pt";
  });

  useEffect(() => {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
    document.documentElement.lang = lang === "en" ? "en" : "pt";
  }, [lang]);

  return (
    <div className="min-h-screen bg-canvas-cream text-ink-charcoal font-sans">
      <Navbar lang={lang} onToggleLang={setLang} />
      <main>
        <HeroSection lang={lang} />
        <StatsStrip lang={lang} />
        <AboutSection lang={lang} />
        <SkillsSection lang={lang} />
        <ProjectsSection lang={lang} />
        <ExperienceSection lang={lang} />
      </main>
      <CtaFooter lang={lang} />
    </div>
  );
};

export default Index;
