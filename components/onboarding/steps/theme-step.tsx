"use client"

import { Button } from "@/components/ui/button"
import { useOnboardingStore } from "@/lib/store"
import { motion } from "framer-motion"
import { useState } from "react"

const THEMES = [
  {
    id: "minimal",
    name: "Minimal",
    description: "Clean and simple black",
    preview: "bg-black",
  },
  {
    id: "ocean",
    name: "Ocean",
    description: "Cool blue gradient",
    preview: "bg-gradient-to-b from-blue-300 to-blue-600",
  },
  {
    id: "sunset",
    name: "Sunset",
    description: "Warm sunset vibes",
    preview: "bg-gradient-to-b from-orange-400 to-red-600",
  },
  {
    id: "forest",
    name: "Forest",
    description: "Deep green tones",
    preview: "bg-gradient-to-b from-green-700 to-emerald-900",
  },
  {
    id: "lavender",
    name: "Lavender",
    description: "Soft purple dream",
    preview: "bg-gradient-to-b from-purple-300 to-purple-700",
  },
  {
    id: "cream",
    name: "Cream",
    description: "Warm and cozy",
    preview: "bg-gradient-to-b from-yellow-50 to-amber-100",
  },
]

interface ThemeStepProps {
  onNext: () => void
}

export default function ThemeStep({ onNext }: ThemeStepProps) {
  const { selectedTheme, setSelectedTheme } = useOnboardingStore()
  const [local, setLocal] = useState(selectedTheme)

  const handleContinue = () => {
    setSelectedTheme(local)
    onNext()
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-4xl font-bold text-foreground mb-4 text-balance">Select a theme</h2>
      <p className="text-lg text-muted-foreground mb-8">
        Pick the style that feels right — you can add your content later
      </p>

      {/* Theme Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
        {THEMES.map((theme) => (
          <motion.button
            key={theme.id}
            onClick={() => setLocal(theme.id)}
            className={`relative overflow-hidden rounded-lg border-2 transition-all h-40 ${
              local === theme.id ? "border-purple-600 ring-2 ring-purple-400" : "border-border hover:border-purple-300"
            }`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <div className={`absolute inset-0 ${theme.preview}`} />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/20">
              <div className="text-white font-semibold text-center">
                <div className="text-sm">{theme.name}</div>
                <div className="text-xs opacity-75">{theme.description}</div>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Continue Button */}
      <Button
        size="lg"
        className="w-full bg-purple-600 hover:bg-purple-700 text-white rounded-full py-3 text-lg"
        onClick={handleContinue}
      >
        Start with this template
      </Button>
    </motion.div>
  )
}
