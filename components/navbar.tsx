"use client"

import { useOnboardingStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { motion } from "framer-motion"
import { ChevronLeft, Eye } from "lucide-react"
import FeedbackButton from "@/components/feedback-button"

interface NavbarProps {
  showBack?: boolean
  title?: string
  onBack?: () => void
}

export default function Navbar({ showBack = true, title = "Link Stack", onBack }: NavbarProps) {
  const { stage, setStage, resetOnboarding, username } = useOnboardingStore()

  const handleBack = () => {
    if (onBack) {
      onBack()
      return
    }

    switch (stage) {
      case "onboarding":
        setStage("landing")
        break
      case "loading":
        setStage("onboarding")
        break
      case "preview":
        setStage("onboarding")
        break
      case "dashboard":
        setStage("preview")
        break
      case "public-preview":
        setStage("dashboard")
        break
      case "landing":
        resetOnboarding()
        setStage("landing")
        break
      default:
        setStage("landing")
    }
  }

  const handleViewPublicPreview = () => {
    setStage("public-preview")
  }

  const handleGoHome = () => {
    resetOnboarding()
    setStage("landing")
  }

  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="border-b border-border/50 bg-background/95 backdrop-blur-sm sticky top-0 z-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between">
        {/* Left side */}
        <div className="flex items-center gap-2 sm:gap-3">
          {showBack && stage !== "landing" && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleBack}
              className="gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline text-sm">Back</span>
            </Button>
          )}

          <button
            onClick={handleGoHome}
            className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent hover:from-purple-700 hover:to-pink-700 transition-all"
          >
            {title}
          </button>
        </div>

        {/* Right side - context actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          {stage === "dashboard" && (
            <Button
              variant="outline"
              size="sm"
              className="gap-2 text-muted-foreground hover:text-foreground bg-transparent text-xs sm:text-sm"
              onClick={handleViewPublicPreview}
            >
              <Eye className="w-4 h-4" />
              <span className="hidden sm:inline">View Public</span>
              <span className="sm:hidden">View</span>
            </Button>
          )}
          <FeedbackButton />
        </div>
      </div>
    </motion.nav>
  )
}
