import CareerSection from "@/sections/CareerSection";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

import HeroSection from "@/sections/HeroSection";
import SkillsSection from "@/sections/SkillsSection";
import ProjectsSection from "@/sections/ProjectsSection";
import ContactSection from "@/sections/ContactSection";

import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Home() {
  useScrollReveal();

  return (
    <div className="min-h-screen bg-linear-to-b from-white via-slate-50 to-slate-100">
      <Header />
      <HeroSection />
      <SkillsSection />
      <ProjectsSection />
      <CareerSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
