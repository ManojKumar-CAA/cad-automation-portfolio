"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Calculator, TrendingUp, DollarSign, Clock } from "lucide-react"

export function ROICalculator() {
  const [hoursSaved, setHoursSaved] = useState(40)
  const [numDrawings, setNumDrawings] = useState(100)

  // Calculations
  const hourlyRate = 500 // Average engineer hourly rate in INR
  const weeklySavings = hoursSaved * hourlyRate
  const monthlySavings = weeklySavings * 4
  const annualSavings = monthlySavings * 12
  const drawingTimeSaved = (hoursSaved / numDrawings) * 60 // minutes per drawing

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-accent/5 to-background">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">Calculate Your ROI</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            See how much time and money you could save with CAD automation
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Input Section */}
          <Card className="bg-card border-border">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                Your Current Workflow
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="hours">Hours Saved Per Week</Label>
                <Input
                  id="hours"
                  type="number"
                  value={hoursSaved}
                  onChange={(e) => setHoursSaved(Number(e.target.value))}
                  min="1"
                  max="500"
                  className="text-lg"
                />
                <p className="text-xs text-muted-foreground">Typical range: 40-250 hours/week depending on team size</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="drawings">Number of Drawings Per Week</Label>
                <Input
                  id="drawings"
                  type="number"
                  value={numDrawings}
                  onChange={(e) => setNumDrawings(Number(e.target.value))}
                  min="1"
                  max="1000"
                  className="text-lg"
                />
                <p className="text-xs text-muted-foreground">Average production volume</p>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  <strong>Calculation basis:</strong> ₹500/hour average engineer cost (salary + overhead)
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Results Section */}
          <div className="space-y-4">
            <Card className="bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 mb-2">
                  <DollarSign className="w-6 h-6 text-accent mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Annual Cost Savings</p>
                    <p className="text-4xl font-bold text-foreground">₹{annualSavings.toLocaleString("en-IN")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 mb-2">
                  <TrendingUp className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Monthly Savings</p>
                    <p className="text-3xl font-bold text-foreground">₹{monthlySavings.toLocaleString("en-IN")}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-card border-border">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3 mb-2">
                  <Clock className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Time Saved Per Drawing</p>
                    <p className="text-3xl font-bold text-foreground">{drawingTimeSaved.toFixed(1)} minutes</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-accent/10 border border-accent/20 rounded-lg p-6">
              <p className="text-sm font-semibold text-accent mb-2">Typical ROI Timeline</p>
              <p className="text-2xl font-bold text-foreground mb-2">2-4 weeks</p>
              <p className="text-sm text-muted-foreground">
                Most automation projects pay for themselves within the first month through time savings alone
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
