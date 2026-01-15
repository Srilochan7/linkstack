"use client"

import { useEffect } from "react"
import { useOnboardingStore } from "@/lib/store"
import { motion } from "framer-motion"

export default function LoadingState() {
  const { setStage } = useOnboardingStore()

  useEffect(() => {
    // Simulate processing time
    const timer = setTimeout(() => {
      setStage("preview")
    }, 3000)

    return () => clearTimeout(timer)
  }, [setStage])

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 to-purple-800 flex flex-col items-center justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        {/* Animated Circle */}
        <div className="relative w-24 h-24 mb-8 mx-auto">
          <motion.div
            className="absolute inset-0 rounded-full border-4 border-purple-300 border-t-white"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
          />
        </div>

        <h2 className="text-3xl font-bold text-white mb-4">Creating your page</h2>
        <p className="text-purple-100 text-lg">Hold tight while we set up your link page...</p>

        {/* Dots animation */}
        <div className="flex gap-1 justify-center mt-6">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-white"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  )
}
