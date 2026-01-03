import { Card } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

export function About() {
  const expertise = [
    "AutoCAD LISP & VBA Development",
    "CATIA V5/V6 Automation",
    "NX Open API Programming",
    "Excel-CAD Integration",
    "Custom Plugin Development",
    "Workflow Optimization",
  ]

  return (
    <section id="about" className="py-20 px-4 bg-card/50">
      <div className="container mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-foreground mb-6">About Me</h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                I am Manoj Kumar, a highly skilled and experienced CAD automation consultant based in Chandigarh, India.
                I specialize in developing custom solutions to automate repetitive tasks in AutoCAD, CATIA, and NX,
                helping engineering teams significantly reduce design time and improve accuracy.
              </p>
              <p>
                With a strong background in mechanical engineering and a passion for automation, I am dedicated to
                delivering innovative and cost-effective solutions tailored to your specific needs. I have a proven
                track record of successfully implementing automation projects for a diverse range of clients across
                various industries.
              </p>
              <p>
                My approach combines deep technical expertise with practical engineering knowledge to create solutions
                that not only work but integrate seamlessly into your existing workflows.
              </p>
            </div>

            <div className="mt-8">
              <h3 className="text-xl font-semibold text-foreground mb-4">Core Expertise</h3>
              <div className="grid sm:grid-cols-2 gap-3">
                {expertise.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                    <span className="text-sm text-foreground">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <Card className="bg-card border-border p-8">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-bold text-foreground mb-2">Why Choose Me?</h3>
                <p className="text-muted-foreground">Proven expertise in CAD automation</p>
              </div>

              <div className="space-y-4">
                <div className="border-l-2 border-accent pl-4">
                  <h4 className="font-semibold text-foreground mb-1">Industry Experience</h4>
                  <p className="text-sm text-muted-foreground">
                    Years of hands-on experience with AutoCAD, CATIA, and NX automation across manufacturing,
                    automotive, and aerospace sectors.
                  </p>
                </div>

                <div className="border-l-2 border-accent pl-4">
                  <h4 className="font-semibold text-foreground mb-1">Custom Solutions</h4>
                  <p className="text-sm text-muted-foreground">
                    Every project is unique. I develop tailored automation solutions that fit your specific workflow and
                    requirements.
                  </p>
                </div>

                <div className="border-l-2 border-accent pl-4">
                  <h4 className="font-semibold text-foreground mb-1">Measurable Results</h4>
                  <p className="text-sm text-muted-foreground">
                    My solutions deliver tangible benefits: reduced errors, faster turnaround times, and significant
                    cost savings.
                  </p>
                </div>

                <div className="border-l-2 border-accent pl-4">
                  <h4 className="font-semibold text-foreground mb-1">Ongoing Support</h4>
                  <p className="text-sm text-muted-foreground">
                    I provide comprehensive documentation and support to ensure smooth implementation and long-term
                    success.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
