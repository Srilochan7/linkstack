"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useOnboardingStore } from "@/lib/store"
import { motion } from "framer-motion"
import { useState } from "react"
import { v4 as uuid } from "uuid"

interface LinksStepProps {
  onNext: () => void
}

export default function LinksStep({ onNext }: LinksStepProps) {
  const { selectedPlatforms, setLinks } = useOnboardingStore()
  const [linkInputs, setLinkInputs] = useState<Record<string, string>>({})

  const platformNames: Record<string, string> = {
    instagram: "Instagram",
    whatsapp: "WhatsApp",
    tiktok: "TikTok",
    youtube: "YouTube",
    website: "Personal Website",
    spotify: "Spotify",
    threads: "Threads",
    facebook: "Facebook",
    x: "X",
  }

  const handleInputChange = (platform: string, value: string) => {
    setLinkInputs((prev) => ({
      ...prev,
      [platform]: value,
    }))
  }

  const handleContinue = () => {
    const newLinks = selectedPlatforms
      .map((platform, index) => ({
        id: uuid(),
        platform,
        username: linkInputs[platform] || "",
        title: platformNames[platform],
        visible: true,
        order: index,
      }))
      .filter((link) => link.username)

    setLinks(newLinks)
    onNext()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Add your links</h2>
      <p className="text-lg text-muted-foreground mb-8">
        Complete the fields below to add your content to your new Link Stack.
      </p>

      {/* Your selections */}
      <div className="space-y-6 mb-8">
        {selectedPlatforms.map((platform) => (
          <motion.div
            key={platform}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-4"
          >
            <div className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center flex-shrink-0">
              <span className="text-xl">
                {platform === "instagram" && "📷"}
                {platform === "whatsapp" && "💬"}
                {platform === "tiktok" && "🎵"}
                {platform === "youtube" && "▶️"}
                {platform === "website" && "🌐"}
                {platform === "spotify" && "🎵"}
                {platform === "threads" && "@"}
                {platform === "facebook" && "f"}
                {platform === "x" && "𝕏"}
              </span>
            </div>
            <div className="flex-1">
              <label className="text-sm font-medium text-muted-foreground block mb-2">{platformNames[platform]}</label>
              <Input
                placeholder={platform === "website" ? "https://example.com" : "Username"}
                value={linkInputs[platform] || ""}
                onChange={(e) => handleInputChange(platform, e.target.value)}
                className="w-full"
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Continue Button */}
      <Button
        size="lg"
        className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-full py-3 text-lg"
        onClick={handleContinue}
      >
        Continue
      </Button>
    </motion.div>
  )
}
