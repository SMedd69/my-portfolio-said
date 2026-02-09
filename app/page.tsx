"use client";

import Section from "@/components/Section";
import SectionHero from "./_components/Accueil/SectionHero";
import { useEffect } from "react";
import useSectionSnap from "@/hooks/useSectionSnap";
import SectionProjects from "./_components/Accueil/SectionProjects";
import SectionContact from "./_components/Accueil/SectionContact";
import SectionAboutMe from "./_components/Accueil/SectionAboutMe";

export default function Home() {
  useSectionSnap(["hero", "about-me", "projects", "contact"])
  useEffect(() => {
    if ("scrollRestoration" in history) {
      history.scrollRestoration = "manual";
    }

    const hash = window.location.hash.replace("#", "");
    if (hash) {
      const el = document.getElementById(hash);
      el?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    }
  }, []);

  return (
    <>
      <Section id="hero">
        <SectionHero />
      </Section>
      <Section id="about-me">
        <SectionAboutMe />
      </Section>
      <Section id="projects">
        <SectionProjects />
      </Section>
      <Section id="contact">
        <SectionContact />
      </Section>
    </>
  );
}
