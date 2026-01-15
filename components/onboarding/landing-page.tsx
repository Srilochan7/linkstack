"use client"

import { Button } from "@/components/ui/button"
import { useOnboardingStore } from "@/lib/store"
import { motion } from "framer-motion"

export default function LandingPage() {
  const { setStage } = useOnboardingStore()

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-purple-50/10 flex flex-col">
      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-16 sm:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl text-center w-full"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="inline-block mb-6"
          >
            <span className="text-5xl sm:text-6xl">🔗</span>
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
            One link too
            <span className="block text-transparent bg-gradient-to-r from-purple-600 via-purple-500 to-pink-500 bg-clip-text">
              rule them all
            </span>
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground mb-12 text-balance">
            Share all your important links in one beautiful place. Create your personalized link page in minutes.
          </p>

          {/* Feature Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-12 mt-12 sm:mt-16">
            {[
              { icon: "✨", title: "Beautiful Themes", desc: "Choose from stunning pre-made themes" },
              { icon: "⚡", title: "Instant Setup", desc: "Get started in less than 2 minutes" },
              { icon: "📊", title: "Real-time Preview", desc: "See changes instantly as you create" },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                className="p-4 sm:p-6 rounded-lg bg-card/50 border border-border/50 backdrop-blur-sm hover:border-purple-300/50 transition-colors"
              >
                <div className="text-3xl sm:text-4xl mb-3">{feature.icon}</div>
                <h3 className="font-semibold text-foreground mb-2 text-sm sm:text-base">{feature.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full sm:w-auto"
          >
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 sm:px-10 py-6 text-base sm:text-lg rounded-lg font-semibold shadow-lg"
              onClick={() => setStage("onboarding")}
            >
              Get Started Free
            </Button>
            <Button
              size="lg"
              className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white px-8 sm:px-10 py-6 text-base sm:text-lg rounded-lg font-semibold shadow-lg"
              onClick={() => setStage("onboarding")}
            >
              Get Started Free
            </Button>
          </motion.div>

          <p className="text-xs sm:text-sm text-muted-foreground mt-6">No credit card required. Free forever.</p>
        </motion.div>
      </main>
    </div>
  )
}
