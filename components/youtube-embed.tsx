"use client"

import { ExternalLink, Play } from "lucide-react"
import { useState } from "react"

interface YouTubeEmbedProps {
  videoId: string
  title: string
  className?: string
  autoplay?: boolean
}

export function YouTubeEmbed({ 
  videoId, 
  title,
  className = "",
  autoplay = false
}: YouTubeEmbedProps) {
  const [isPlaying, setIsPlaying] = useState(autoplay)
  
  const thumbnailUrl = `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
  const youtubeEmbedUrl = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`
  const channelUrl = "https://www.youtube.com/@ManojKumar-wr6rj"

  return (
    <div className={`relative group ${className}`}>
      <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
        {!isPlaying ? (
          <>
            <img
              src={thumbnailUrl}
              alt={title}
              className="w-full h-full object-cover"
              onError={(e) => {
                const img = e.target as HTMLImageElement
                if (img.src.includes('maxresdefault')) {
                  img.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                }
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex items-center justify-center">
              <button
                onClick={() => setIsPlaying(true)}
                className="w-16 h-16 flex items-center justify-center rounded-full bg-accent hover:bg-accent/90 transition-all transform hover:scale-110 shadow-xl"
                aria-label={`Play ${title}`}
              >
                <Play className="w-6 h-6 text-accent-foreground ml-1" fill="currentColor" />
              </button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h4 className="font-semibold text-sm mb-1 line-clamp-1">{title}</h4>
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
      
      <a
        href={channelUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-accent transition-colors mt-2"
      >
        <ExternalLink className="w-3 h-3" />
        Watch on YouTube
      </a>
    </div>
  )
}
