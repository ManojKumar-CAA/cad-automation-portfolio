"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { FileCode, Database, Cog, FileSpreadsheet, Sparkles, CheckCircle2 } from "lucide-react"

export function Services() {
  const services = [
    {
      icon: FileCode,
      title: "AutoCAD Automation",
      techStack: "VBA, AutoLISP, C#, Python",
      description: "Custom tools for drawing generation, block insertion, dimension automation, and batch processing",
      benefits: ["90% faster drawing creation", "Standardized outputs", "Error-free dimensions"],
    },
    {
      icon: Database,
      title: "CATIA Automation",
      techStack: "VBA, EKL, CAA",
      description: "Part modeling automation, assembly generation, and drawing creation from parametric data",
      benefits: ["Batch part creation", "Automated assemblies", "Consistent naming"],
    },
    {
      icon: Cog,
      title: "NX Automation",
      techStack: "NX Open, Python, C++",
      description: "Feature automation, model generation, and CAM programming assistance",
      benefits: ["Reduced modeling time", "Standardized features", "CAM optimization"],
    },
    {
      icon: FileSpreadsheet,
      title: "Excel→CAD Integration",
      techStack: "VBA, Python, APIs",
      description: "Direct data transfer from spreadsheets to CAD software with validation and formatting",
      benefits: ["Zero manual data entry", "Real-time updates", "Data validation"],
    },
    {
      icon: Sparkles,
      title: "AI+CAD Automation",
      techStack: "Python, Machine Learning, OCR",
      description: "Intelligent drawing analysis, automatic annotation, and smart template selection",
      benefits: ["Smart recognition", "Predictive modeling", "Adaptive automation"],
    },
  ]

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="services" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            CAD Automation Services - Custom Solutions for Every CAD Platform
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Specialized automation tools built for your specific CAD environment and company standards. From simple
            batch processing to AI-powered intelligent automation.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Card key={index} className="bg-card border-border hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <service.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription className="text-xs font-mono text-primary">{service.techStack}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{service.description}</p>

                <div className="space-y-2 mb-6">
                  {service.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-foreground">{benefit}</span>
                    </div>
                  ))}
                </div>

                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
                  onClick={scrollToContact}
                >
                  Get Custom Quote
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
