"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { TrendingUp } from "lucide-react"

export function CaseStudies() {
  const caseStudies = [
    {
      title: "Leading Plywood Manufacturer",
      subtitle: "TSPL Chandigarh - Door Fabrication Automation",
      tech: "AutoCAD VBA, Excel Integration, Custom Templates",
      description:
        "Automated door fabrication drawing generation from Excel specifications, reducing manual drafting time by 95% and eliminating errors in production drawings.",
      results: [
        { label: "Time Saved", value: "95%" },
        { label: "Hours/Week", value: "280+" },
        { label: "Accuracy", value: "99.8%" },
        { label: "Delivery", value: "Minutes" },
      ],
      roi: "ROI achieved within 2-4 weeks",
    },
    {
      title: "Steel Fabrication Company",
      subtitle: "Fabrication Batch Drawing Automation",
      tech: "Python, AutoCAD APIs, Database Integration",
      description:
        "Developed batch processing system for steel fabrication drawings, enabling simultaneous generation of multiple drawings with consistent standards and automatic BOM creation.",
      results: [
        { label: "Time Saved", value: "85%" },
        { label: "Hours/Week", value: "150+" },
        { label: "Accuracy", value: "99.5%" },
        { label: "Capacity", value: "50+ drawings" },
      ],
      roi: "ROI achieved within 2-4 weeks",
    },
    {
      title: "Telecom Infrastructure Contractor",
      subtitle: "Telecom Layout Auto-Generation",
      tech: "GIS APIs, AutoCAD Automation, Symbol Libraries",
      description:
        "Created automated system for telecom tower layout generation from GIS data, ensuring 100% compliance with regulatory standards while dramatically reducing design time.",
      results: [
        { label: "Time Saved", value: "90%" },
        { label: "Hours/Week", value: "200+" },
        { label: "Accuracy", value: "99.9%" },
        { label: "Compliance", value: "100%" },
      ],
      roi: "ROI achieved within 2-4 weeks",
    },
  ]

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">
            Success Stories - Real Projects, Measurable Results
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            See how custom CAD automation has transformed workflows for companies across India. Each project delivered
            significant time savings and ROI within weeks.
          </p>
        </div>

        <div className="space-y-8 mb-12">
          {caseStudies.map((study, index) => (
            <Card key={index} className="bg-card border-border overflow-hidden">
              <CardHeader className="bg-primary/5 border-b border-border">
                <CardTitle className="text-2xl text-foreground">{study.title}</CardTitle>
                <p className="text-sm text-primary font-medium">{study.subtitle}</p>
                <p className="text-xs text-muted-foreground font-mono mt-2">{study.tech}</p>
              </CardHeader>
              <CardContent className="pt-6">
                <p className="text-muted-foreground mb-6 leading-relaxed">{study.description}</p>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  {study.results.map((result, i) => (
                    <div key={i} className="text-center p-4 bg-secondary rounded-lg">
                      <div className="text-2xl font-bold text-primary mb-1">{result.value}</div>
                      <div className="text-xs text-muted-foreground">{result.label}</div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2 text-sm text-accent font-medium">
                  <TrendingUp className="w-4 h-4" />
                  <span>{study.roi}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl p-8 md:p-12 text-center border border-primary/20">
          <h3 className="text-3xl font-bold text-foreground mb-4">Ready to Transform Your CAD Workflow?</h3>
          <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
            Every project starts with understanding your specific requirements and current challenges. Let's discuss how
            automation can save your team hundreds of hours per week.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" onClick={scrollToContact}>
              Send Sample Data for Free Analysis
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              onClick={scrollToContact}
            >
              Discuss Your Project
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
