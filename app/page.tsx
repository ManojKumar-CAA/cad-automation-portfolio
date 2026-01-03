import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Stats } from "@/components/stats"
import { ROICalculator } from "@/components/roi-calculator"
import { About } from "@/components/about"
import { Services } from "@/components/services"
import { Process } from "@/components/process"
import { PortfolioSlider } from "@/components/portfolio-slider"
import { Testimonials } from "@/components/testimonials"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Stats />
        <ROICalculator />
        <About />
        <Services />
        <Process />
        <PortfolioSlider />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
