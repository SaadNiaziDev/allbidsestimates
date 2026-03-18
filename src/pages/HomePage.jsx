import AboutSection from "../components/landing/AboutSection"
import ContactSection from "../components/landing/ContactSection"
import CTASection from "../components/landing/CTASection"
import HeroSection from "../components/landing/HeroSection"
import ProcessSection from "../components/landing/ProcessSection"
import TradesSection from "../components/landing/TradesSection"
import ServicesSection from "../components/landing/ServicesSection"
import PageShell from "../components/PageShell"

function HomePage() {
  return (
    <PageShell>
      <div className="min-h-screen">
        <HeroSection />
        <ServicesSection />
        <TradesSection />
        <ProcessSection />
        <AboutSection />
        <CTASection />
        <ContactSection />
      </div>
    </PageShell>
  )
}

export default HomePage
