"use client"

import { useEffect } from "react"
import { useOnboardingStore } from "@/lib/store"
import LandingPage from "@/components/onboarding/landing-page"
import OnboardingFlow from "@/components/onboarding/onboarding-flow"
import LoadingState from "@/components/onboarding/loading-state"
import PreviewPage from "@/components/onboarding/preview-page"
import Dashboard from "@/components/dashboard/dashboard"
import Navbar from "@/components/navbar"
import PublicProfilePage from "@/components/profile/public-profile-page"

export default function Home() {
  const { stage, initializeStore } = useOnboardingStore()

  useEffect(() => {
    initializeStore()
  }, [initializeStore])

  const isPublicPreview = stage === "public-preview"

  switch (stage) {
    case "landing":
      return (
        <>
          <Navbar showBack={false} />
          <LandingPage />
        </>
      )
    case "onboarding":
      return (
        <>
          <Navbar />
          <OnboardingFlow />
        </>
      )
    case "loading":
      return <LoadingState />
    case "preview":
      return (
        <>
          <Navbar />
          <PreviewPage />
        </>
      )
    case "dashboard":
      return (
        <>
          <Navbar />
          <Dashboard />
        </>
      )
    case "public-preview":
      return (
        <>
          <Navbar title="View Profile" showBack={true} />
          <PublicProfilePage />
        </>
      )
    default:
      return (
        <>
          <Navbar showBack={false} />
          <LandingPage />
        </>
      )
  }
}
