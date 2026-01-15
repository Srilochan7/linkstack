"use client"

import { Button } from "@/components/ui/button"
import { useOnboardingStore } from "@/lib/store"
import { motion } from "framer-motion"
import { useState } from "react"

const PLATFORMS = [
  { id: "instagram", name: "Instagram", icon: "📷" },
  { id: "whatsapp", name: "WhatsApp", icon: "💬" },
  { id: "tiktok", name: "TikTok", icon: "🎵" },
  { id: "youtube", name: "YouTube", icon: "▶️" },
  { id: "website", name: "Personal Website", icon: "🌐" },
  { id: "spotify", name: "Spotify", icon: "🎵" },
  { id: "threads", name: "Threads", icon: "@" },
  { id: "facebook", name: "Facebook", icon: "f" },
  { id: "x", name: "X", icon: "𝕏" },
]

interface PlatformsStepProps {
  onNext: () => void
}

export default function PlatformsStep({ onNext }: PlatformsStepProps) {
  const { selectedPlatforms, setSelectedPlatforms } = useOnboardingStore()
  const [local, setLocal] = useState(selectedPlatforms)

  const togglePlatform = (platformId: string) => {
    setLocal((prev) => {
      if (prev.includes(platformId)) {
        return prev.filter((id) => id !== platformId)
      } else if (prev.length < 5) {
        return [...prev, platformId]
      }
      return prev
    })
  }

  const handleContinue = () => {
    setSelectedPlatforms(local)
    onNext()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Which platforms are you on?</h2>
      <p className="text-lg text-muted-foreground mb-8">Pick up to five to get started. You can update at any time.</p>

      {/* Platforms Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-8">
        {PLATFORMS.map((platform) => (
          <motion.button
            key={platform.id}
            onClick={() => togglePlatform(platform.id)}
            className={`p-4 rounded-lg border-2 transition-all ${
              local.includes(platform.id)
                ? "border-purple-600 bg-purple-50 dark:bg-purple-950"
                : "border-border bg-card hover:border-purple-300"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className="text-3xl mb-2">{platform.icon}</div>
            <div className="text-sm font-medium text-foreground">{platform.name}</div>
          </motion.button>
        ))}
      </div>

      {/* Continue Button */}
      <Button
        size="lg"
        className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-full py-3 text-lg"
        onClick={handleContinue}
        disabled={local.length === 0}
      >
        Continue
      </Button>
    </motion.div>
  )
}
