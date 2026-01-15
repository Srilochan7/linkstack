"use client"

import { useState } from "react"
import { useOnboardingStore } from "@/lib/store"
import PlatformsStep from "./steps/platforms-step"
import ThemeStep from "./steps/theme-step"
import LinksStep from "./steps/links-step"
import { motion, AnimatePresence } from "framer-motion"

type Step = "platforms" | "theme" | "links"

const STEPS: Step[] = ["platforms", "theme", "links"]

export default function OnboardingFlow() {
  const [currentStep, setCurrentStep] = useState<Step>("platforms")
  const { setStage } = useOnboardingStore()

  const stepIndex = STEPS.indexOf(currentStep)
  const progress = ((stepIndex + 1) / STEPS.length) * 100

  const handleNext = () => {
    const nextIndex = stepIndex + 1
    if (nextIndex < STEPS.length) {
      setCurrentStep(STEPS[nextIndex])
    } else {
      setStage("loading")
    }
  }

  const handleBack = () => {
    const prevIndex = stepIndex - 1
    if (prevIndex >= 0) {
      setCurrentStep(STEPS[prevIndex])
    } else {
      setStage("landing")
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-purple-50/10 flex flex-col">
      {/* Progress Bar */}
      <div className="px-4 sm:px-6 py-4 mt-4">
        <div className="max-w-2xl mx-auto">
          <div className="h-1 bg-muted rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-purple-600 to-pink-500"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 sm:px-6 py-8">
        <div className="max-w-2xl w-full">
          <AnimatePresence mode="wait">
            {currentStep === "platforms" && <PlatformsStep key="platforms" onNext={handleNext} />}
            {currentStep === "theme" && <ThemeStep key="theme" onNext={handleNext} />}
            {currentStep === "links" && <LinksStep key="links" onNext={handleNext} />}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
