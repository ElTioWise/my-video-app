"use client"

import { useState, useMemo } from "react"
import { Grid3X3, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { VideoGrid } from "@/components/video-dashboard/video-grid"
import { SearchFilters } from "@/components/video-dashboard/search-filters"
import { VideoPlayer } from "@/components/video-dashboard/video-player"
import { EmptyState } from "@/components/video-dashboard/empty-state"

const mockVideos = [
  {
    id: "1",
    title: "Introduction to React Hooks",
    duration: "15:30",
    thumbnail: "/placeholder.svg?height=200&width=300",
    category: "Tutorial",
    uploadDate: "2024-01-15",
    views: 1250,
    favorite: true,
    description: "Learn the basics of React Hooks in this comprehensive tutorial",
  },
  {
    id: "2",
    title: "Advanced TypeScript Patterns",
    duration: "28:45",
    thumbnail: "/placeholder.svg?height=200&width=300",
    category: "Advanced",
    uploadDate: "2024-01-10",
    views: 890,
    favorite: false,
    description: "Deep dive into advanced TypeScript patterns and best practices",
  },
  {
    id: "3",
    title: "Building Serverless Applications",
    duration: "42:15",
    thumbnail: "/placeholder.svg?height=200&width=300",
    category: "Architecture",
    uploadDate: "2024-01-08",
    views: 2100,
    favorite: true,
    description: "Complete guide to building scalable serverless applications",
  },
  {
    id: "4",
    title: "Database Design Fundamentals",
    duration: "35:20",
    thumbnail: "/placeholder.svg?height=200&width=300",
    category: "Database",
    uploadDate: "2024-01-05",
    views: 1680,
    favorite: false,
    description: "Essential principles of database design and normalization",
  },
  {
    id: "5",
    title: "API Security Best Practices",
    duration: "22:10",
    thumbnail: "/placeholder.svg?height=200&width=300",
    category: "Security",
    uploadDate: "2024-01-03",
    views: 945,
    favorite: true,
    description: "Comprehensive guide to securing your APIs and endpoints",
  },
  {
    id: "6",
    title: "Modern CSS Grid Layouts",
    duration: "18:55",
    thumbnail: "/placeholder.svg?height=200&width=300",
    category: "Frontend",
    uploadDate: "2024-01-01",
    views: 1320,
    favorite: false,
    description: "Master CSS Grid for creating responsive and flexible layouts",
  },
]

const categories = ["All", "Tutorial", "Advanced", "Architecture", "Database", "Security", "Frontend"]
const sortOptions = [
  { value: "newest", label: "Newest First" },
  { value: "oldest", label: "Oldest First" },
  { value: "views", label: "Most Viewed" },
  { value: "duration", label: "Duration" },
]

export default function VideoDashboard() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [sortBy, setSortBy] = useState("newest")
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null)

  const filteredAndSortedVideos = useMemo(() => {
    const filtered = mockVideos.filter((video) => {
      const matchesSearch =
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.description.toLowerCase().includes(searchQuery.toLowerCase())
      const matchesCategory = selectedCategory === "All" || video.category === selectedCategory
      const matchesFavorites = !showFavoritesOnly || video.favorite

      return matchesSearch && matchesCategory && matchesFavorites
    })

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "newest":
          return new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
        case "oldest":
          return new Date(a.uploadDate).getTime() - new Date(b.uploadDate).getTime()
        case "views":
          return b.views - a.views
        case "duration":
          const aDuration = Number.parseInt(a.duration.split(":")[0]) * 60 + Number.parseInt(a.duration.split(":")[1])
          const bDuration = Number.parseInt(b.duration.split(":")[0]) * 60 + Number.parseInt(b.duration.split(":")[1])
          return bDuration - aDuration
        default:
          return 0
      }
    })

    return filtered
  }, [searchQuery, selectedCategory, sortBy, showFavoritesOnly])

  const currentVideo = selectedVideo ? mockVideos.find((video) => video.id === selectedVideo) : null
  const relatedVideos = currentVideo ? mockVideos.filter((video) => video.id !== currentVideo.id).slice(0, 5) : []

  const handleBackToDashboard = () => {
    setSelectedVideo(null)
  }

  const handleClearFilters = () => {
    setSearchQuery("")
    setSelectedCategory("All")
    setShowFavoritesOnly(false)
  }

  if (currentVideo) {
    return (
      <VideoPlayer
        video={currentVideo}
        relatedVideos={relatedVideos}
        onBackToDashboard={handleBackToDashboard}
        onVideoSelect={setSelectedVideo}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-foreground">Video Dashboard</h1>
            <div className="flex items-center gap-2">
              <Button
                variant={viewMode === "grid" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("grid")}
              >
                <Grid3X3 className="h-4 w-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "outline"}
                size="sm"
                onClick={() => setViewMode("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-6">
        {/* Search and Filters */}
        <SearchFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          sortBy={sortBy}
          onSortChange={setSortBy}
          showFavoritesOnly={showFavoritesOnly}
          onFavoritesToggle={() => setShowFavoritesOnly(!showFavoritesOnly)}
          categories={categories}
          sortOptions={sortOptions}
        />

        {/* Results Count */}
        <div className="mb-4">
          <p className="text-sm text-muted-foreground">
            Showing {filteredAndSortedVideos.length} of {mockVideos.length} videos
          </p>
        </div>

        {/* Video Grid/List or Empty State */}
        {filteredAndSortedVideos.length === 0 ? (
          <EmptyState onClearFilters={handleClearFilters} />
        ) : (
          <VideoGrid videos={filteredAndSortedVideos} viewMode={viewMode} onVideoSelect={setSelectedVideo} />
        )}
      </div>
    </div>
  )
}
