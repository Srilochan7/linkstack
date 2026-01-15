import {
  FaGithub,
  FaTwitter,
  FaLinkedin,
  FaInstagram,
  FaYoutube,
  FaFacebook,
  FaTiktok,
  FaTwitch,
  FaSpotify,
  FaDiscord,
  FaTelegram,
  FaWhatsapp,
  FaMedium,
  FaDribbble,
  FaBehance,
  FaProductHunt,
  FaReddit,
  FaPinterest,
  FaSnapchat,
  FaLink,
} from "react-icons/fa"
import { SiSubstack, SiPatreon, SiKofi } from "react-icons/si"
import { IconType } from "react-icons"

export interface Platform {
  id: string
  name: string
  icon: IconType
  color: string
  baseUrl?: string
  placeholder?: string
  urlPattern?: RegExp
}

export const PLATFORMS: Platform[] = [
  {
    id: "github",
    name: "GitHub",
    icon: FaGithub,
    color: "#333",
    baseUrl: "https://github.com/",
    placeholder: "username",
    urlPattern: /github\.com\/([a-zA-Z0-9-]+)/,
  },
  {
    id: "twitter",
    name: "Twitter/X",
    icon: FaTwitter,
    color: "#1DA1F2",
    baseUrl: "https://twitter.com/",
    placeholder: "username",
    urlPattern: /twitter\.com\/([a-zA-Z0-9_]+)|x\.com\/([a-zA-Z0-9_]+)/,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    icon: FaLinkedin,
    color: "#0077B5",
    baseUrl: "https://linkedin.com/in/",
    placeholder: "username",
    urlPattern: /linkedin\.com\/in\/([a-zA-Z0-9-]+)/,
  },
  {
    id: "instagram",
    name: "Instagram",
    icon: FaInstagram,
    color: "#E4405F",
    baseUrl: "https://instagram.com/",
    placeholder: "username",
    urlPattern: /instagram\.com\/([a-zA-Z0-9_.]+)/,
  },
  {
    id: "youtube",
    name: "YouTube",
    icon: FaYoutube,
    color: "#FF0000",
    baseUrl: "https://youtube.com/@",
    placeholder: "channel",
    urlPattern: /youtube\.com\/@?([a-zA-Z0-9_-]+)|youtu\.be\/([a-zA-Z0-9_-]+)/,
  },
  {
    id: "facebook",
    name: "Facebook",
    icon: FaFacebook,
    color: "#1877F2",
    baseUrl: "https://facebook.com/",
    placeholder: "username",
    urlPattern: /facebook\.com\/([a-zA-Z0-9.]+)/,
  },
  {
    id: "tiktok",
    name: "TikTok",
    icon: FaTiktok,
    color: "#000000",
    baseUrl: "https://tiktok.com/@",
    placeholder: "username",
    urlPattern: /tiktok\.com\/@([a-zA-Z0-9_.]+)/,
  },
  {
    id: "twitch",
    name: "Twitch",
    icon: FaTwitch,
    color: "#9146FF",
    baseUrl: "https://twitch.tv/",
    placeholder: "username",
    urlPattern: /twitch\.tv\/([a-zA-Z0-9_]+)/,
  },
  {
    id: "spotify",
    name: "Spotify",
    icon: FaSpotify,
    color: "#1DB954",
    baseUrl: "https://open.spotify.com/user/",
    placeholder: "user ID",
    urlPattern: /spotify\.com\/(user|artist)\/([a-zA-Z0-9]+)/,
  },
  {
    id: "discord",
    name: "Discord",
    icon: FaDiscord,
    color: "#5865F2",
    placeholder: "Invite link",
  },
  {
    id: "telegram",
    name: "Telegram",
    icon: FaTelegram,
    color: "#0088cc",
    baseUrl: "https://t.me/",
    placeholder: "username",
    urlPattern: /t\.me\/([a-zA-Z0-9_]+)/,
  },
  {
    id: "whatsapp",
    name: "WhatsApp",
    icon: FaWhatsapp,
    color: "#25D366",
    placeholder: "Phone number",
  },
  {
    id: "medium",
    name: "Medium",
    icon: FaMedium,
    color: "#000000",
    baseUrl: "https://medium.com/@",
    placeholder: "username",
    urlPattern: /medium\.com\/@([a-zA-Z0-9_-]+)/,
  },
  {
    id: "substack",
    name: "Substack",
    icon: SiSubstack,
    color: "#FF6719",
    placeholder: "Newsletter URL",
    urlPattern: /([a-zA-Z0-9-]+)\.substack\.com/,
  },
  {
    id: "patreon",
    name: "Patreon",
    icon: SiPatreon,
    color: "#FF424D",
    baseUrl: "https://patreon.com/",
    placeholder: "username",
    urlPattern: /patreon\.com\/([a-zA-Z0-9_]+)/,
  },
  {
    id: "kofi",
    name: "Ko-fi",
    icon: SiKofi,
    color: "#FF5E5B",
    baseUrl: "https://ko-fi.com/",
    placeholder: "username",
    urlPattern: /ko-fi\.com\/([a-zA-Z0-9_]+)/,
  },
  {
    id: "dribbble",
    name: "Dribbble",
    icon: FaDribbble,
    color: "#EA4C89",
    baseUrl: "https://dribbble.com/",
    placeholder: "username",
    urlPattern: /dribbble\.com\/([a-zA-Z0-9_-]+)/,
  },
  {
    id: "behance",
    name: "Behance",
    icon: FaBehance,
    color: "#1769FF",
    baseUrl: "https://behance.net/",
    placeholder: "username",
    urlPattern: /behance\.net\/([a-zA-Z0-9_-]+)/,
  },
  {
    id: "producthunt",
    name: "Product Hunt",
    icon: FaProductHunt,
    color: "#DA552F",
    baseUrl: "https://producthunt.com/@",
    placeholder: "username",
    urlPattern: /producthunt\.com\/@([a-zA-Z0-9_-]+)/,
  },
  {
    id: "reddit",
    name: "Reddit",
    icon: FaReddit,
    color: "#FF4500",
    baseUrl: "https://reddit.com/u/",
    placeholder: "username",
    urlPattern: /reddit\.com\/u\/([a-zA-Z0-9_-]+)/,
  },
  {
    id: "pinterest",
    name: "Pinterest",
    icon: FaPinterest,
    color: "#E60023",
    baseUrl: "https://pinterest.com/",
    placeholder: "username",
    urlPattern: /pinterest\.com\/([a-zA-Z0-9_-]+)/,
  },
  {
    id: "snapchat",
    name: "Snapchat",
    icon: FaSnapchat,
    color: "#FFFC00",
    baseUrl: "https://snapchat.com/add/",
    placeholder: "username",
    urlPattern: /snapchat\.com\/add\/([a-zA-Z0-9._-]+)/,
  },
  {
    id: "custom",
    name: "Custom Link",
    icon: FaLink,
    color: "#6366f1",
    placeholder: "https://example.com",
  },
]

export function detectPlatform(url: string): Platform | null {
  for (const platform of PLATFORMS) {
    if (platform.urlPattern && platform.urlPattern.test(url)) {
      return platform
    }
  }
  return null
}

export function getPlatformById(id: string): Platform | undefined {
  return PLATFORMS.find((p) => p.id === id)
}

export function extractUsername(url: string, platform: Platform): string | null {
  if (!platform.urlPattern) return null
  const match = url.match(platform.urlPattern)
  return match ? match[1] || match[2] : null
}
