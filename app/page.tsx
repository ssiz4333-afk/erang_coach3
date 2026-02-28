import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { StatsSection } from "@/components/stats-section"
import { ExperienceSection } from "@/components/experience-section"
import { TechStackSection } from "@/components/tech-stack-section"
import { ProjectsSection } from "@/components/projects-section"
import { PhilosophySection } from "@/components/philosophy-section"
import { ContactSection, Footer } from "@/components/contact-footer"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <ExperienceSection />
        <ProjectsSection />
        <TechStackSection />
        <PhilosophySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
