"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, FileCheck } from "lucide-react"
import { useEffect, useState } from "react"

export function Hero() {
  const phrases = ["Automating CAD.", "Saving Time.", "Scaling Business."]
  const [currentPhrase, setCurrentPhrase] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const typingSpeed = isDeleting ? 50 : 100
    const phrase = phrases[currentPhrase]

    if (!isDeleting && currentText === phrase) {
      setTimeout(() => setIsDeleting(true), 2000)
      return
    }

    if (isDeleting && currentText === "") {
      setIsDeleting(false)
      setCurrentPhrase((prev) => (prev + 1) % phrases.length)
      return
    }

    const timeout = setTimeout(() => {
      setCurrentText(phrase.substring(0, currentText.length + (isDeleting ? -1 : 1)))
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentPhrase, phrases])

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="pt-32 pb-20 px-4 bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-4 h-12 flex items-center justify-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary">
              {currentText}
              <span className="animate-pulse">|</span>
            </h2>
          </div>

          <h1 className="text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight text-balance">
            I build automation tools that save <span className="text-primary">250+ CAD engineer-hours per week</span>
          </h1>

          <p className="text-xl text-muted-foreground mb-8 leading-relaxed text-pretty max-w-3xl mx-auto">
            Turn Excel/GIS data into AutoCAD/CATIA/NX drawings in minutes. Fully customized to your company's standards
            - title blocks, layers, naming conventions, and BOM formats.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={scrollToContact}>
              Send Sample Data for Free Analysis
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              onClick={scrollToContact}
            >
              Book a Demo
            </Button>
          </div>

          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
            <FileCheck className="w-4 h-4 text-primary" />
            <span>Trusted by companies in Chennai, Bangalore, Hyderabad & more</span>
          </div>
        </div>
      </div>
    </section>
  )
}
