"use client"

import type { Link } from "@/lib/store"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { motion } from "framer-motion"
import { getPlatformById } from "@/lib/platforms"
import { ExternalLink } from "lucide-react"

interface PublicProfileProps {
  username: string
  name: string
  bio: string
  links: Link[]
  theme: string
  avatarUrl?: string
  onLinkClick?: (linkId: string) => void
}

const themeStyles: Record<string, string> = {
  minimal: "bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white",
  ocean: "bg-gradient-to-br from-blue-400 via-blue-500 to-blue-700 text-white",
  sunset: "bg-gradient-to-br from-orange-400 via-pink-500 to-red-600 text-white",
  forest: "bg-gradient-to-br from-green-600 via-emerald-700 to-green-900 text-white",
  lavender: "bg-gradient-to-br from-purple-400 via-purple-500 to-purple-700 text-white",
  cream: "bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 text-gray-900",
}

export default function PublicProfile({
  username,
  name,
  bio,
  links,
  theme,
  avatarUrl,
  onLinkClick,
}: PublicProfileProps) {
  const themeClass = themeStyles[theme] || themeStyles.minimal
  const visibleLinks = links.filter((link) => link.visible).sort((a, b) => a.order - b.order)
  const isDarkTheme = theme !== "cream"

  const handleLinkClick = (link: Link) => {
    if (onLinkClick) {
      onLinkClick(link.id)
    }
  }

  return (
    <div className={`min-h-screen ${themeClass} flex flex-col items-center justify-center px-4 py-12`}>
      <div className="w-full max-w-2xl mx-auto">
        {/* Profile Section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <Avatar className="w-28 h-28 mx-auto mb-5 ring-4 ring-white/20 shadow-xl">
            <AvatarImage src={avatarUrl || "/profile-avatar.png"} alt={name} />
            <AvatarFallback className="text-2xl font-bold bg-white/10">
              {name?.charAt(0)?.toUpperCase() || "U"}
            </AvatarFallback>
          </Avatar>
          <h1 className="text-3xl font-bold mb-3 tracking-tight">{name || "Your Name"}</h1>
          {bio && <p className="text-base opacity-90 max-w-md mx-auto leading-relaxed">{bio}</p>}
        </motion.div>

        {/* Links Section */}
        <div className="w-full max-w-lg mx-auto space-y-4">
          {visibleLinks.map((link, index) => {
            const platform = getPlatformById(link.platform)
            const Icon = platform?.icon
            const displayText = link.title || link.username || "Link"

            return (
              <motion.a
                key={link.id}
                href={link.url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleLinkClick(link)}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                className={`group flex items-center gap-4 p-5 rounded-2xl backdrop-blur-md transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-[1.02] ${
                  isDarkTheme
                    ? "bg-white/10 hover:bg-white/20 border border-white/10"
                    : "bg-white/60 hover:bg-white/80 border border-gray-200"
                }`}
              >
                {/* Platform Icon */}
                {Icon && (
                  <div
                    className="flex items-center justify-center w-12 h-12 rounded-xl flex-shrink-0 transition-transform group-hover:scale-110"
                    style={{
                      backgroundColor: isDarkTheme ? `${platform?.color}20` : `${platform?.color}15`,
                    }}
                  >
                    <Icon className="w-6 h-6" style={{ color: platform?.color }} />
                  </div>
                )}

                {/* Link Text */}
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-lg truncate">{displayText}</p>
                  {link.url && (
                    <p
                      className={`text-sm truncate mt-0.5 ${
                        isDarkTheme ? "text-white/60" : "text-gray-600"
                      }`}
                    >
                      {link.url.replace(/^https?:\/\//, "").replace(/\/$/, "")}
                    </p>
                  )}
                </div>

                {/* External Link Icon */}
                <ExternalLink
                  className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:translate-x-1 ${
                    isDarkTheme ? "text-white/40" : "text-gray-400"
                  }`}
                />
              </motion.a>
            )
          })}
        </div>

        {visibleLinks.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className={`text-lg ${isDarkTheme ? "opacity-60" : "opacity-70"}`}>
              No links available yet
            </p>
          </motion.div>
        )}

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <p className={`text-sm ${isDarkTheme ? "opacity-50" : "opacity-60"}`}>
            @{username || "username"}
          </p>
        </motion.div>
      </div>
    </div>
  )
}
