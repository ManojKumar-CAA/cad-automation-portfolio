"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star, Quote } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      rating: 4.8,
      text: "At first I thought automation would be too complex for our design workflow. But after seeing how quickly we could generate accurate drawings, I was honestly surprised. Earlier, a single drawing used to take us 40 minutes. Now it's ready in less than 5 minutes.",
      author: "Rakesh M.",
      role: "Design Engineer, Bangalore",
      service: "AutoCAD Automation",
      initials: "RM",
    },
    {
      rating: 5.0,
      text: "I'm not very technical, but the tool was so simple to use. We just input the sizes, and everything else was automated. The best part is, the standards and title blocks came out perfectly, just like our company needs.",
      author: "Priya S.",
      role: "CAD Manager, Chennai",
      service: "CATIA Automation",
      initials: "PS",
    },
    {
      rating: 4.9,
      text: "For us, the biggest issue was human error in BOM. After automation, that problem is gone. Even our production team is happy because they now get error-free drawings directly linked with cutting layouts.",
      author: "Arvind K.",
      role: "Production Manager, Hyderabad",
      service: "Excel to CAD Integration",
      initials: "AK",
    },
  ]

  const trustMetrics = [
    { value: "98%", label: "Client Satisfaction" },
    { value: "4.9/5", label: "Average Rating" },
    { value: "250+", label: "Hours Saved Weekly" },
    { value: "100%", label: "Project Success Rate" },
  ]

  const scrollToContact = () => {
    const element = document.getElementById("contact")
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section className="py-20 px-4 bg-secondary/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">What Our Clients Say</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Authentic feedback from engineering teams who've transformed their CAD workflows with custom automation
            solutions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="bg-card border-border relative">
              <CardContent className="pt-6">
                <Quote className="w-8 h-8 text-primary/20 mb-4" />

                <div className="flex gap-1 mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(testimonial.rating)
                          ? "fill-accent text-accent"
                          : i < testimonial.rating
                            ? "fill-accent/50 text-accent"
                            : "fill-muted text-muted"
                      }`}
                    />
                  ))}
                  <span className="text-sm font-semibold text-foreground ml-2">{testimonial.rating}/5</span>
                </div>

                <p className="text-sm text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.text}"</p>

                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-sm font-bold text-primary">{testimonial.initials}</span>
                  </div>
                  <div>
                    <div className="font-semibold text-foreground text-sm">{testimonial.author}</div>
                    <div className="text-xs text-muted-foreground">{testimonial.role}</div>
                    <div className="text-xs text-primary font-medium mt-1">{testimonial.service}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {trustMetrics.map((metric, index) => (
            <div key={index} className="text-center p-6 bg-card rounded-lg border border-border">
              <div className="text-3xl font-bold text-primary mb-2">{metric.value}</div>
              <div className="text-sm text-muted-foreground">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold text-foreground mb-4">Ready to Join These Success Stories?</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let's discuss how custom automation can transform your CAD workflow and deliver similar results for your
            engineering team.
          </p>
          <button
            onClick={scrollToContact}
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-colors"
          >
            Start Your Success Story Today
          </button>
        </div>
      </div>
    </section>
  )
}
