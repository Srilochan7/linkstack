"use client"

import { useState } from "react"
import { useOnboardingStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import ProfileSettings from "./profile-settings"
import LinksManager from "./links-manager"
import LivePreview from "./live-preview"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Share2, Eye, Palette, BarChart3 } from "lucide-react"
import { motion } from "framer-motion"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function Dashboard() {
  const { username, name, setStage, analytics, links } = useOnboardingStore()
  const [activeTab, setActiveTab] = useState("links")

  const handleShare = () => {
    const profileUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/${username || "yourname"}`
    navigator.clipboard.writeText(profileUrl)
    toast.success("Profile link copied to clipboard!")
  }

  const totalLinks = links.length
  const visibleLinks = links.filter((l) => l.visible).length

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-purple-50/10 dark:to-purple-950/10">
      {/* Header */}
      <div className="border-b border-border/50 bg-card/30 backdrop-blur-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
              <h1 className="text-2xl sm:text-3xl font-bold text-foreground">Dashboard</h1>
              <p className="text-sm text-muted-foreground mt-1">
                <span className="text-purple-600 dark:text-purple-400 font-semibold">
                  /{username || "yourname"}
                </span>
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-2"
            >
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => setStage("public-preview")}
              >
                <Eye className="w-4 h-4" />
                <span className="hidden sm:inline">Preview</span>
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={handleShare}
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Share</span>
              </Button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="border-b border-border/50 bg-card/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-center sm:text-left"
            >
              <p className="text-2xl font-bold text-foreground">{totalLinks}</p>
              <p className="text-xs text-muted-foreground">Total Links</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-center sm:text-left"
            >
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">{visibleLinks}</p>
              <p className="text-xs text-muted-foreground">Visible</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-center sm:text-left"
            >
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {analytics.totalClicks}
              </p>
              <p className="text-xs text-muted-foreground">Total Clicks</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-center sm:text-left"
            >
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {links.length > 0 ? Math.round(analytics.totalClicks / links.length) : 0}
              </p>
              <p className="text-xs text-muted-foreground">Avg per Link</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Panel - Content Management */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="w-full rounded-none border-b border-border/50 bg-transparent justify-start">
                  <TabsTrigger value="links" className="gap-2">
                    <BarChart3 className="w-4 h-4" />
                    Links
                  </TabsTrigger>
                  <TabsTrigger value="profile" className="gap-2">
                    <Palette className="w-4 h-4" />
                    Appearance
                  </TabsTrigger>
                </TabsList>

                <CardContent className="p-4 sm:p-6">
                  <TabsContent value="links" className="mt-0">
                    <LinksManager />
                  </TabsContent>

                  <TabsContent value="profile" className="mt-0">
                    <ProfileSettings />
                  </TabsContent>
                </CardContent>
              </Tabs>
            </Card>
          </div>

          {/* Right Panel - Live Preview */}
          <div className="hidden lg:block">
            <LivePreview />
          </div>
        </div>
      </div>
    </div>
  )
}
