import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { CepLookupSection } from "@/components/cep-lookup-section"
import { WhyChooseSection } from "@/components/why-choose-section"
import { AboutSection } from "@/components/about-section"
import { Footer } from "@/components/footer"

export default function Page() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <HowItWorksSection />
      <CepLookupSection />
      <WhyChooseSection />
      <AboutSection />
      <Footer />
    </main>
  )
}
