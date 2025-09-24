import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { SupportSection } from "@/components/support-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { EducationalSection } from "@/components/educational-section"
import { Footer } from "@/components/footer"
import { FloatingHelpButton } from "@/components/floating-help-button"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <SupportSection />
        <TestimonialsSection />
        <EducationalSection />
      </main>
      <Footer />
      <FloatingHelpButton />
    </div>
  )
}
