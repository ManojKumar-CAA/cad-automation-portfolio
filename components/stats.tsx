import { Clock, DollarSign, Target, Zap, Calendar, Award, Briefcase, Users, Code } from "lucide-react"

export function Stats() {
  const topStats = [
    {
      icon: Clock,
      value: "250+",
      label: "Hours Saved/Week",
      description: "Average per client",
    },
    {
      icon: DollarSign,
      value: "₹15L+",
      label: "Monthly Savings",
      description: "Client cost reduction",
    },
    {
      icon: Target,
      value: "99.8%",
      label: "Accuracy Rate",
      description: "Error-free automation",
    },
    {
      icon: Zap,
      value: "10-20x",
      label: "Faster Delivery",
      description: "Compared to manual",
    },
    {
      icon: Calendar,
      value: "2-4 weeks",
      label: "Payback Period",
      description: "ROI timeline",
    },
  ]

  const bottomStats = [
    {
      icon: Award,
      value: "5+",
      label: "Years Experience",
      description: "CAD automation expert",
    },
    {
      icon: Briefcase,
      value: "50+",
      label: "Projects Completed",
      description: "Successful deliveries",
    },
    {
      icon: Users,
      value: "15+",
      label: "Companies Served",
      description: "Across India",
    },
    {
      icon: Code,
      value: "10,000+",
      label: "Hours Automated",
      description: "Total time saved",
    },
    {
      icon: Target,
      value: "100%",
      label: "Success Rate",
      description: "Project completion",
    },
  ]

  return (
    <section className="py-16 px-4 bg-secondary/50">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-6">
          {topStats.map((stat, index) => (
            <div key={index} className="text-center p-4 bg-card rounded-lg border border-border">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 mb-3">
                <stat.icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm font-semibold text-foreground mb-1">{stat.label}</div>
              <div className="text-xs text-muted-foreground">{stat.description}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {bottomStats.map((stat, index) => (
            <div key={index} className="text-center p-4 bg-card rounded-lg border border-border">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10 mb-3">
                <stat.icon className="w-5 h-5 text-accent" />
              </div>
              <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
              <div className="text-sm font-semibold text-foreground mb-1">{stat.label}</div>
              <div className="text-xs text-muted-foreground">{stat.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
