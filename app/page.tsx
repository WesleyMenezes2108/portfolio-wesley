import { HeroSection } from "@/components/sections/hero-section"
import { Navbar } from "@/components/sections/navbar"
import { AboutSection } from "@/components/sections/about-section"
import { CompanySection } from "@/components/sections/company-section"
import { ProjectsSection } from "@/components/sections/projects-section"
import { SkillsSection } from "@/components/sections/skills-section"
import { ProcessSection } from "@/components/sections/process-section"
import { DifferentiatorsSection } from "@/components/sections/differentiators-section"
import { CtaSection } from "@/components/sections/cta-section"
import { ContactForm } from "@/components/sections/contact-form"
import { Footer } from "@/components/sections/footer"
import { FloatingWhatsApp } from "@/components/ui/floating-whatsapp"
import { ErrorBoundary } from "@/components/ui/error-boundary"

export default function Home() {
  return (
    <>
      <Navbar />
      <FloatingWhatsApp />
      <main>
        <ErrorBoundary>
          <HeroSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <AboutSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <CompanySection />
        </ErrorBoundary>
        <ErrorBoundary>
          <ProjectsSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <SkillsSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <ProcessSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <DifferentiatorsSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <CtaSection />
        </ErrorBoundary>
        <ErrorBoundary>
          <ContactForm />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  )
}
