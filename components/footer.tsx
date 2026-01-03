import { Github, Linkedin, Mail } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-card/50">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <span className="text-accent-foreground font-bold text-lg font-mono">MK</span>
              </div>
              <div>
                <h3 className="font-bold text-foreground">Manoj Kumar</h3>
                <p className="text-xs text-muted-foreground">CAD Automation Consultant</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mb-4 max-w-md">
              Specializing in AutoCAD, CATIA, and NX automation solutions that transform engineering workflows and
              deliver measurable results.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="mailto:manojcaaengineer@gmail.com"
                className="text-muted-foreground hover:text-accent transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-accent transition-colors">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  AutoCAD Automation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  CATIA Automation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  NX Automation
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Excel to CAD
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Custom Tools
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#about" className="hover:text-accent transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-accent transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-accent transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-accent transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© {currentYear} Manoj Kumar. All rights reserved.</p>
            <p>CAD Automation Consultant • Chandigarh, India</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
