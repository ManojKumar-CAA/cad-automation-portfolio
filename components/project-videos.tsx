"use client"

import { YouTubeVideo } from "@/components/youtube-video"
import { Button } from "@/components/ui/button"
import { Youtube } from "lucide-react"

export function ProjectVideos() {
  const projectVideos = [
    {
      id: "demo1",
      videoId: "dQw4w9WgXcQ", // Replace with actual video IDs
      title: "Automated Drawing Generation Demo",
      description: "Watch how AutoLISP routines automatically generate technical drawings from Excel data, reducing drawing time by 80%."
    },
    {
      id: "demo2",
      videoId: "dQw4w9WgXcQ", // Replace with actual video IDs
      title: "CATIA Part Numbering System",
      description: "Automated part numbering and BOM generation system for CATIA V5, ensuring consistency across all designs."
    },
    {
      id: "demo3",
      videoId: "dQw4w9WgXcQ", // Replace with actual video IDs
      title: "NX Assembly Automation Walkthrough",
      description: "Custom NX Open tools for automated assembly creation and validation, streamlining the design review process."
    },
    {
      id: "demo4",
      videoId: "dQw4w9WgXcQ", // Replace with actual video IDs
      title: "Excel-to-AutoCAD Bridge in Action",
      description: "Bidirectional data exchange between Excel and AutoCAD for survey data processing and plot generation."
    },
    {
      id: "demo5",
      videoId: "dQw4w9WgXcQ", // Replace with actual video IDs
      title: "Custom CATIA Toolbar Overview",
      description: "Custom toolbar with frequently used automation commands, improving designer productivity by 40%."
    },
    {
      id: "demo6",
      videoId: "dQw4w9WgXcQ", // Replace with actual video IDs
      title: "Batch Processing Tool Demo",
      description: "Batch processing tool for AutoCAD handling hundreds of drawings simultaneously for format updates."
    },
  ]

  const handleChannelClick = () => {
    window.open('https://www.youtube.com/@ManojKumar-wr6rj', '_blank')
  }

  return (
    <section id="videos" className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Project Demo Videos</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-6 text-pretty">
            Watch live demonstrations of CAD automation solutions in action
          </p>
          <Button 
            onClick={handleChannelClick}
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground"
          >
            <Youtube className="w-5 h-5 mr-2" />
            Visit My YouTube Channel
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projectVideos.map((video) => (
            <YouTubeVideo
              key={video.id}
              videoId={video.videoId}
              title={video.title}
              description={video.description}
            />
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">
            Want to see more automation solutions?
          </p>
          <Button 
            onClick={handleChannelClick}
            variant="outline"
            size="lg"
          >
            <Youtube className="w-5 h-5 mr-2" />
            Subscribe for More Content
          </Button>
        </div>
      </div>
    </section>
  )
}
