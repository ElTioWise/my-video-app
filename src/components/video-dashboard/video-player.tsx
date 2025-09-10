"use client"

import { ArrowLeft, Play, Heart, Share2, Download, MoreVertical, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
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

interface VideoPlayerProps {
  video: Video
  relatedVideos: Video[]
  onBackToDashboard: () => void
  onVideoSelect: (videoId: string) => void
}

export function VideoPlayer({ video, relatedVideos, onBackToDashboard, onVideoSelect }: VideoPlayerProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Video Player Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" onClick={onBackToDashboard} className="flex items-center gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Dashboard
            </Button>
            <div className="flex-1">
              <h1 className="text-xl font-semibold text-foreground truncate">{video.title}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                <Badge variant="secondary" className="text-xs">
                  {video.category}
                </Badge>
                <span className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  {formatDate(video.uploadDate)}
                </span>
                <span>{video.views.toLocaleString()} views</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Video Player */}
          <div className="lg:col-span-2">
            <div className="relative bg-black rounded-lg overflow-hidden mb-6">
              <div className="aspect-video relative">
                {/* Video Player Placeholder */}
                <div className="absolute inset-0 bg-gradient-to-br from-gray-900 to-black flex items-center justify-center">
                  <div className="text-center">
                    <Play className="h-16 w-16 text-white mb-4 mx-auto opacity-80" />
                    <p className="text-white text-lg font-medium mb-2">Video Player</p>
                    <p className="text-gray-300 text-sm">Duration: {video.duration}</p>
                  </div>
                </div>

                {/* Video Controls Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-4">
                      <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                        <Play className="h-4 w-4" />
                      </Button>
                      <span className="text-sm">0:00 / {video.duration}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                        <Download className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="text-white hover:bg-white/20">
                        <MoreVertical className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Video Actions */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Button variant={video.favorite ? "default" : "outline"} size="sm" className="flex items-center gap-2">
                  <Heart className={`h-4 w-4 ${video.favorite ? "fill-current" : ""}`} />
                  {video.favorite ? "Favorited" : "Add to Favorites"}
                </Button>
                <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                  <Share2 className="h-4 w-4" />
                  Share
                </Button>
              </div>
              <div className="text-sm text-muted-foreground">{video.views.toLocaleString()} views</div>
            </div>

            {/* Video Description */}
            <Card>
              <CardContent className="p-6">
                <h3 className="font-semibold text-foreground mb-3">Description</h3>
                <p className="text-muted-foreground leading-relaxed">{video.description}</p>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Category:</span>
                      <span className="ml-2 font-medium">{video.category}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Duration:</span>
                      <span className="ml-2 font-medium">{video.duration}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Upload Date:</span>
                      <span className="ml-2 font-medium">{formatDate(video.uploadDate)}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Views:</span>
                      <span className="ml-2 font-medium">{video.views.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar - Related Videos */}
          <div className="lg:col-span-1">
            <h3 className="font-semibold text-foreground mb-4">Related Videos</h3>
            <div className="space-y-4">
              {relatedVideos.map((relatedVideo) => (
                <Card
                  key={relatedVideo.id}
                  className="group cursor-pointer hover:shadow-md transition-all duration-200"
                  onClick={() => onVideoSelect(relatedVideo.id)}
                >
                  <CardContent className="p-3">
                    <div className="flex gap-3">
                      <div className="relative flex-shrink-0 overflow-hidden rounded">
                        <img
                          src={relatedVideo.thumbnail || "/placeholder.svg"}
                          alt={relatedVideo.title}
                          className="w-24 h-16 object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                          <Play className="h-4 w-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                        </div>
                        <div className="absolute bottom-1 right-1 bg-black/80 text-white px-1 py-0.5 rounded text-xs">
                          {relatedVideo.duration}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm text-foreground line-clamp-2 mb-1">{relatedVideo.title}</h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Badge variant="secondary" className="text-xs">
                            {relatedVideo.category}
                          </Badge>
                          <span>{relatedVideo.views.toLocaleString()} views</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
