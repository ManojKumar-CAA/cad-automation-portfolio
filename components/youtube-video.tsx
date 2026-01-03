"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Play } from "lucide-react"
import { useState } from "react"

interface YouTubeVideoProps {
  videoId: string
  title: string
  description?: string
  thumbnail?: string
  className?: string
}

export function YouTubeVideo({ 
  videoId, 
  title, 
  description,
  thumbnail,
  className = "" 
}: YouTubeVideoProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  
  const thumbnailUrl = thumbnail || `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
  const youtubeEmbedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
  const youtubeWatchUrl = `https://www.youtube.com/watch?v=${videoId}`

  return (
    <Card className={`overflow-hidden bg-card border-border hover:border-accent/50 transition-all group ${className}`}>
      <div className="relative aspect-video bg-muted">
        {!isPlaying ? (
          <>
            <img
              src={thumbnailUrl}
              alt={title}
              className="w-full h-full object-cover"
              onError={(e) => {
                // Fallback to default thumbnail if maxres doesn't exist
                const img = e.target as HTMLImageElement
                if (img.src.includes('maxresdefault')) {
                  img.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                }
              }}
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
              <button
                onClick={() => setIsPlaying(true)}
                className="w-20 h-20 flex items-center justify-center rounded-full bg-accent hover:bg-accent/90 transition-all transform hover:scale-110 shadow-xl"
                aria-label={`Play ${title}`}
              >
                <Play className="w-8 h-8 text-accent-foreground ml-1" fill="currentColor" />
              </button>
            </div>
          </>
        ) : (
          <iframe
            src={youtubeEmbedUrl}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="w-full h-full"
          />
        )}
      </div>
      
      {description && (
        <div className="p-4 space-y-3">
          <h3 className="font-semibold text-foreground leading-tight">{title}</h3>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
          <Button
            variant="outline"
            size="sm"
            className="w-full"
            onClick={() => window.open(youtubeWatchUrl, '_blank')}
          >
            <ExternalLink className="w-4 h-4 mr-2" />
            Watch on YouTube
          </Button>
        </div>
      )}
    </Card>
  )
}
