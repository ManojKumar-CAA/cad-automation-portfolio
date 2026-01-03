"use client"

export function Process() {
  const steps = [
    {
      number: "01",
      title: "Analysis",
      description: "Review your current CAD workflows, standards, and pain points",
    },
    {
      number: "02",
      title: "Design",
      description: "Create custom automation solution matching your exact requirements",
    },
    {
      number: "03",
      title: "Development",
      description: "Build and test automation tools with your real data and templates",
    },
    {
      number: "04",
      title: "Deployment",
      description: "Install, train your team, and provide ongoing support",
    },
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
          <h2 className="text-4xl font-bold text-foreground mb-4">How Custom CAD Automation Works</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Every solution is tailored to your company's specific standards and requirements
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-6xl font-bold text-primary/10 mb-4">{step.number}</div>
              <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-primary/20"></div>
              )}
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={scrollToContact}
            className="inline-flex items-center justify-center px-8 py-3 text-base font-medium text-primary-foreground bg-primary rounded-lg hover:bg-primary/90 transition-colors"
          >
            Get Started with Custom Automation
          </button>
        </div>
      </div>
    </section>
  )
}
