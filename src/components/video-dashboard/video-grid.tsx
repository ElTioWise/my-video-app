"use client"

import { Play, Clock, Calendar, Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface Video {
  id: string
  title: string
  duration: string
  thumbnail: string
  category: string
  uploadDate: string
  views: number
  favorite: boolean
  description: string
}

interface VideoGridProps {
  videos: Video[]
  viewMode: "grid" | "list"
  onVideoSelect: (videoId: string) => void
}

export function VideoGrid({ videos, viewMode, onVideoSelect }: VideoGridProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  if (viewMode === "grid") {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {videos.map((video) => (
          <Card
            key={video.id}
            className="group cursor-pointer hover:shadow-lg transition-all duration-200 hover:scale-[1.02]"
            onClick={() => onVideoSelect(video.id)}
          >
            <CardContent className="p-0">
              <div className="relative overflow-hidden rounded-t-lg">
                <img
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={video.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                  <Play className="h-12 w-12 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
                <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs flex items-center gap-1">
                  <Clock className="h-3 w-3" />
                  {video.duration}
                </div>
                {video.favorite && (
                  <div className="absolute top-2 right-2">
                    <Star className="h-4 w-4 text-accent fill-current" />
                  </div>
                )}
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-foreground mb-2 line-clamp-2 text-balance">{video.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{video.description}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="secondary" className="text-xs">
                    {video.category}
                  </Badge>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {formatDate(video.uploadDate)}
                  </div>
                </div>
                <div className="mt-2 text-xs text-muted-foreground">{video.views.toLocaleString()} views</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {videos.map((video) => (
        <Card
          key={video.id}
          className="group cursor-pointer hover:shadow-md transition-all duration-200"
          onClick={() => onVideoSelect(video.id)}
        >
          <CardContent className="p-4">
            <div className="flex gap-4">
              <div className="relative flex-shrink-0 overflow-hidden rounded-lg">
                <img
                  src={video.thumbnail || "/placeholder.svg"}
                  alt={video.title}
                  className="w-32 h-20 object-cover group-hover:scale-105 transition-transform duration-200"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                  <Play className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                </div>
                <div className="absolute bottom-1 right-1 bg-black/80 text-white px-1 py-0.5 rounded text-xs flex items-center gap-1">
                  <Clock className="h-2 w-2" />
                  {video.duration}
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <h3 className="font-semibold text-foreground mb-1 text-balance">{video.title}</h3>
                  {video.favorite && <Star className="h-4 w-4 text-accent fill-current flex-shrink-0 ml-2" />}
                </div>
                <p className="text-sm text-muted-foreground mb-2 line-clamp-2">{video.description}</p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground">
                  <Badge variant="secondary" className="text-xs">
                    {video.category}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {formatDate(video.uploadDate)}
                  </div>
                  <span>{video.views.toLocaleString()} views</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
