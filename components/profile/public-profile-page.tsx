"use client"

import { useOnboardingStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import PublicProfile from "./public-profile"
import { Copy, Share2, QrCode } from "lucide-react"
import { useState } from "react"
import { motion } from "framer-motion"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { QRCodeCanvas } from "qrcode.react"

export default function PublicProfilePage() {
  const { username, name, bio, links, selectedTheme, avatarUrl, trackLinkClick } = useOnboardingStore()
  const [copied, setCopied] = useState(false)
  const [showQR, setShowQR] = useState(false)

  const profileUrl = `${typeof window !== "undefined" ? window.location.origin : ""}/${username || "yourname"}`

  const handleCopy = () => {
    navigator.clipboard.writeText(profileUrl)
    setCopied(true)
    toast.success("Link copied to clipboard!")
    setTimeout(() => setCopied(false), 2000)
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${name}'s Links`,
          text: `Check out ${name}'s link page!`,
          url: profileUrl,
        })
      } catch (err) {
        handleCopy()
      }
    } else {
      handleCopy()
    }
  }

  const handleLinkClick = (linkId: string) => {
    trackLinkClick(linkId)
  }

  return (
    <div className="min-h-screen">
      {/* Floating Action Bar */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex gap-2 bg-background/95 backdrop-blur-md border border-border/50 rounded-full px-4 py-2.5 shadow-lg"
      >
        <Button size="sm" variant="ghost" className="gap-2 rounded-full h-9 px-3" onClick={handleCopy}>
          <Copy className="w-4 h-4" />
          <span className="hidden sm:inline">{copied ? "Copied!" : "Copy"}</span>
        </Button>
        <Button
          size="sm"
          variant="ghost"
          className="gap-2 rounded-full h-9 px-3"
          onClick={() => setShowQR(true)}
        >
          <QrCode className="w-4 h-4" />
          <span className="hidden sm:inline">QR Code</span>
        </Button>
        <Button
          size="sm"
          className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white gap-2 rounded-full h-9 px-4"
          onClick={handleShare}
        >
          <Share2 className="w-4 h-4" />
          <span className="hidden sm:inline">Share</span>
        </Button>
      </motion.div>

      {/* QR Code Dialog */}
      <Dialog open={showQR} onOpenChange={setShowQR}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Share QR Code</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col items-center gap-4 py-4">
            <div className="bg-white p-4 rounded-lg">
              <QRCodeCanvas value={profileUrl} size={200} level="H" />
            </div>
            <p className="text-sm text-muted-foreground text-center">
              Scan this QR code to visit the profile
            </p>
            <Button onClick={handleCopy} variant="outline" className="w-full">
              <Copy className="w-4 h-4 mr-2" />
              Copy Link
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Profile Display */}
      <PublicProfile
        username={username}
        name={name}
        bio={bio}
        links={links}
        theme={selectedTheme}
        avatarUrl={avatarUrl}
        onLinkClick={handleLinkClick}
      />
    </div>
  )
}
