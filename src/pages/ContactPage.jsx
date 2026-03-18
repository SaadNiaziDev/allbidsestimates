import PageShell from "../components/PageShell"
import ContactSection from "../components/landing/ContactSection"
import HeroFallback from "../components/landing/HeroFallback"

function ContactPage() {
  return (
    <PageShell>
      <HeroFallback
        eyebrow="Contact"
        title="Get In Touch With All Bids Estimates"
        description="Whether it is a small remodel or a large commercial build, we are ready with reliable construction cost estimation and takeoff services."
      />
      <ContactSection />
    </PageShell>
  )
}

export default ContactPage

