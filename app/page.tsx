import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ServicesMarquee } from "@/components/services-marquee"
import { TrustBadges } from "@/components/trust-badges"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { WhyUs } from "@/components/why-us"
import { Testimonials } from "@/components/testimonials"
import { CTABanner } from "@/components/cta-banner"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { WhatsAppButton } from "@/components/whatsapp-button"

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <ServicesMarquee />
      <TrustBadges />
      <About />
      <Services />
      <WhyUs />
      <Testimonials />
      <CTABanner />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  )
}
