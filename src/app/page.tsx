"use client";
import { useState } from "react";
import type { Contract, Focus } from "@/data/portfolioData";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import SkillsMatrix from "@/components/SkillsMatrix";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ExperienceTimeline from "@/components/ExperienceTimeline";
import RecruiterAIAgent from "@/components/RecruiterAIAgent";
import ContactModal from "@/components/ContactModal";
import Footer from "@/components/Footer";

export default function Home() {
  const [focus, setFocus] = useState<Focus>("global");
  const [contract, setContract] = useState<Contract>("stage");
  const [contactOpen, setContactOpen] = useState(false);
  const openContact = () => setContactOpen(true);
  return (
    <>
      <Navbar onContact={openContact} />
      <main>
        <HeroSection focus={focus} setFocus={setFocus} contract={contract} setContract={setContract} onContact={openContact} />
        <SkillsMatrix focus={focus} />
        <ProjectsShowcase focus={focus} />
        <ExperienceTimeline />
        <RecruiterAIAgent />
      </main>
      <Footer contract={contract} onContact={openContact} />
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} contract={contract} />
    </>
  );
}
