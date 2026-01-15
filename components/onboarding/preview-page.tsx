"use client"

import { Button } from "@/components/ui/button"
import { useOnboardingStore } from "@/lib/store"
import { motion } from "framer-motion"
import PublicProfile from "@/components/profile/public-profile"
import { Copy, ExternalLink } from "lucide-react"
import { useState } from "react"

export default function PreviewPage() {
  const { setStage, username, name, bio, links, selectedTheme } = useOnboardingStore()
  const [copied, setCopied] = useState(false)

  const profileUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/${username || "yourname"}`

  const handleCopy = () => {
    navigator.clipboard.writeText(profileUrl)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-purple-50/10">
      {/* Preview Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Info Section */}
          <div className="flex flex-col justify-center space-y-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
              <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
                Your link page
                <span className="block text-transparent bg-gradient-to-r from-purple-600 to-purple-500 bg-clip-text">
                  is ready!
                </span>
              </h1>
              <p className="text-lg text-muted-foreground text-balance">
                Share your profile with the world. Every platform you added is linked and ready to go.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-2"
            >
              <label className="text-sm font-medium text-muted-foreground">Your profile URL</label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={profileUrl}
                  className="flex-1 px-4 py-3 rounded-lg border border-border/50 bg-card/50 text-foreground text-sm"
                />
                <Button variant="outline" size="sm" onClick={handleCopy} className="gap-2 bg-transparent">
                  <Copy className="w-4 h-4" />
                  {copied ? "Copied!" : "Copy"}
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex gap-4"
            >
              <Button
                size="lg"
                className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white rounded-lg py-6 text-base font-semibold gap-2"
                onClick={() => setStage("dashboard")}
              >
                Go to Dashboard
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="flex-1 rounded-lg py-6 text-base font-semibold gap-2 bg-transparent"
                onClick={() => setStage("public-preview")}
              >
                <ExternalLink className="w-4 h-4" />
                <span className="hidden sm:inline">View Full Page</span>
                <span className="sm:hidden">View</span>
              </Button>
            </motion.div>
          </div>

          {/* Phone Preview */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex items-center justify-center"
          >
            <div className="w-full max-w-sm">
              <div className="bg-black rounded-3xl p-2 shadow-2xl border-8 border-gray-900">
                <div className="bg-background rounded-2xl overflow-hidden aspect-video flex items-center justify-center">
                  <PublicProfile username={username} name={name} bio={bio} links={links} theme={selectedTheme} />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  )
}
