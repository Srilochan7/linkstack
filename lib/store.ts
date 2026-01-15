import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface Link {
  id: string
  platform: string
  username?: string
  url?: string
  title?: string
  visible: boolean
  order: number
  clicks?: number
}

export interface Analytics {
  totalClicks: number
  linkClicks: Record<string, number>
}

export interface OnboardingState {
  // Stages
  stage: "landing" | "onboarding" | "loading" | "preview" | "dashboard" | "public-preview"

  // Profile data
  username: string
  name: string
  bio: string
  avatarUrl: string

  // Onboarding data
  selectedPlatforms: string[]
  selectedTheme: string
  links: Link[]

  // Analytics
  analytics: Analytics

  // Actions
  setStage: (stage: OnboardingState["stage"]) => void
  setUsername: (username: string) => void
  setName: (name: string) => void
  setBio: (bio: string) => void
  setAvatarUrl: (url: string) => void
  setSelectedPlatforms: (platforms: string[]) => void
  setSelectedTheme: (theme: string) => void
  setLinks: (links: Link[]) => void
  addLink: (link: Link) => void
  updateLink: (id: string, link: Partial<Link>) => void
  deleteLink: (id: string) => void
  reorderLinks: (links: Link[]) => void
  trackLinkClick: (linkId: string) => void
  initializeStore: () => void
  resetOnboarding: () => void
}

export const useOnboardingStore = create<OnboardingState>()(
  persist(
    (set) => ({
      stage: "landing",
      username: "",
      name: "",
      bio: "",
      avatarUrl: "/profile-avatar.png",
      selectedPlatforms: [],
      selectedTheme: "minimal",
      links: [],
      analytics: {
        totalClicks: 0,
        linkClicks: {},
      },

      setStage: (stage) => set({ stage }),
      setUsername: (username) => set({ username }),
      setName: (name) => set({ name }),
      setBio: (bio) => set({ bio }),
      setAvatarUrl: (url) => set({ avatarUrl: url }),
      setSelectedPlatforms: (selectedPlatforms) => set({ selectedPlatforms }),
      setSelectedTheme: (selectedTheme) => set({ selectedTheme }),
      setLinks: (links) => set({ links }),

      addLink: (link) =>
        set((state) => ({
          links: [...state.links, { ...link, clicks: 0 }],
        })),

      updateLink: (id, updates) =>
        set((state) => ({
          links: state.links.map((link) => (link.id === id ? { ...link, ...updates } : link)),
        })),

      deleteLink: (id) =>
        set((state) => ({
          links: state.links.filter((link) => link.id !== id),
        })),

      reorderLinks: (links) => set({ links }),

      trackLinkClick: (linkId) =>
        set((state) => ({
          links: state.links.map((link) =>
            link.id === linkId ? { ...link, clicks: (link.clicks || 0) + 1 } : link
          ),
          analytics: {
            totalClicks: state.analytics.totalClicks + 1,
            linkClicks: {
              ...state.analytics.linkClicks,
              [linkId]: (state.analytics.linkClicks[linkId] || 0) + 1,
            },
          },
        })),

      initializeStore: () => {
        // Initialize from localStorage if available
        const stored = localStorage.getItem("onboarding-state")
        if (!stored) {
          set({ stage: "landing" })
        }
      },

      resetOnboarding: () =>
        set({
          stage: "landing",
          username: "",
          name: "",
          bio: "",
          avatarUrl: "/profile-avatar.png",
          selectedPlatforms: [],
          selectedTheme: "minimal",
          links: [],
          analytics: {
            totalClicks: 0,
            linkClicks: {},
          },
        }),
    }),
    {
      name: "onboarding-state",
    },
  ),
)
