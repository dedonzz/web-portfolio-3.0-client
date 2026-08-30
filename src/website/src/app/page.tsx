import { SiteNav } from "@/components/site-nav";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { MarqueeSection } from "@/components/sections/marquee-section";
import { AboutSection } from "@/components/sections/about-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { ProjectsSection } from "@/components/sections/projects-section";
import { EducationSection } from "@/components/sections/education-section";
import { ResumeContactSection } from "@/components/sections/resume-contact-section";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <MarqueeSection />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <ResumeContactSection />
      </main>
      <SiteFooter />
    </>
  );
}
