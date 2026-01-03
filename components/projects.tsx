import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "Automated Drawing Generation",
      client: "Manufacturing Company",
      description:
        "Developed AutoLISP routines to automatically generate technical drawings from Excel data, reducing drawing time by 80%.",
      technologies: ["AutoLISP", "VBA", "Excel"],
      impact: "200+ hours saved monthly",
    },
    {
      title: "CATIA Part Numbering System",
      client: "Automotive Supplier",
      description:
        "Created automated part numbering and BOM generation system for CATIA V5, ensuring consistency across all designs.",
      technologies: ["CATIA VBA", "CATScript"],
      impact: "90% reduction in errors",
    },
    {
      title: "NX Assembly Automation",
      client: "Aerospace Engineering Firm",
      description:
        "Built custom NX Open tools for automated assembly creation and validation, streamlining the design review process.",
      technologies: ["NX Open", "C#", ".NET"],
      impact: "150+ hours saved weekly",
    },
    {
      title: "Excel-to-AutoCAD Bridge",
      client: "Civil Engineering Consultancy",
      description:
        "Implemented bidirectional data exchange between Excel and AutoCAD for survey data processing and plot generation.",
      technologies: ["AutoLISP", "VBA", "COM"],
      impact: "95% faster data entry",
    },
    {
      title: "Custom CATIA Toolbar",
      client: "Product Design Studio",
      description:
        "Developed a custom toolbar with frequently used automation commands, improving designer productivity.",
      technologies: ["CATIA VBA", "CAA"],
      impact: "40% productivity increase",
    },
    {
      title: "Batch Processing Tool",
      client: "Engineering Services Provider",
      description:
        "Created a batch processing tool for AutoCAD to handle hundreds of drawings simultaneously for format updates.",
      technologies: ["AutoLISP", "ScriptPro"],
      impact: "500+ drawings processed daily",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Real-world automation solutions delivering measurable results
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card key={index} className="bg-card border-border hover:border-accent/50 transition-all group">
              <CardHeader>
                <div className="flex items-start justify-between mb-2">
                  <CardTitle className="text-lg leading-tight">{project.title}</CardTitle>
                  <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-accent transition-colors" />
                </div>
                <CardDescription className="text-xs text-accent">{project.client}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="text-xs px-2 py-1 rounded-md bg-secondary text-secondary-foreground">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-4 border-t border-border">
                  <div className="text-xs font-semibold text-accent">{project.impact}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
