"use client"

import { useOnboardingStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useState } from "react"
import { toast } from "sonner"
import { Check } from "lucide-react"

const THEMES = [
  { id: "minimal", name: "Minimal", gradient: "from-gray-900 via-gray-800 to-black" },
  { id: "ocean", name: "Ocean", gradient: "from-blue-400 via-blue-500 to-blue-700" },
  { id: "sunset", name: "Sunset", gradient: "from-orange-400 via-pink-500 to-red-600" },
  { id: "forest", name: "Forest", gradient: "from-green-600 via-emerald-700 to-green-900" },
  { id: "lavender", name: "Lavender", gradient: "from-purple-400 via-purple-500 to-purple-700" },
  { id: "cream", name: "Cream", gradient: "from-amber-50 via-orange-50 to-yellow-100" },
]

export default function ProfileSettings() {
  const { username, name, bio, selectedTheme, setName, setBio, setSelectedTheme } = useOnboardingStore()
  const [nameInput, setNameInput] = useState(name)
  const [bioInput, setBioInput] = useState(bio)

  const handleSave = () => {
    setName(nameInput)
    setBio(bioInput)
    toast.success("Profile updated successfully!")
  }

  const handleThemeChange = (themeId: string) => {
    setSelectedTheme(themeId)
    toast.success(`Theme changed to ${THEMES.find((t) => t.id === themeId)?.name}`)
  }

  return (
    <div className="space-y-8">
      {/* Profile Information */}
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-4">Profile Information</h3>
        </div>

        <div className="space-y-2">
          <Label htmlFor="username">Username</Label>
          <Input id="username" value={username} disabled className="bg-muted" />
          <p className="text-xs text-muted-foreground">
            Your unique profile URL: <span className="font-mono text-purple-600 dark:text-purple-400">/{username || "yourname"}</span>
          </p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="name">Display Name</Label>
          <Input
            id="name"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Your name"
            maxLength={50}
          />
          <p className="text-xs text-muted-foreground">{nameInput.length}/50 characters</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="bio">Bio</Label>
          <Textarea
            id="bio"
            value={bioInput}
            onChange={(e) => setBioInput(e.target.value)}
            placeholder="Tell visitors about yourself..."
            className="resize-none"
            rows={4}
            maxLength={160}
          />
          <p className="text-xs text-muted-foreground">{bioInput.length}/160 characters</p>
        </div>

        <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white" onClick={handleSave}>
          Save Changes
        </Button>
      </div>

      {/* Theme Selector */}
      <div className="space-y-4 pt-6 border-t">
        <div>
          <h3 className="text-lg font-semibold text-foreground mb-2">Theme</h3>
          <p className="text-sm text-muted-foreground">Choose a theme for your profile page</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              onClick={() => handleThemeChange(theme.id)}
              className={`relative group rounded-xl overflow-hidden transition-all ${
                selectedTheme === theme.id
                  ? "ring-2 ring-purple-500 ring-offset-2 ring-offset-background"
                  : "hover:ring-2 hover:ring-gray-300 dark:hover:ring-gray-600"
              }`}
            >
              <div className={`aspect-video bg-gradient-to-br ${theme.gradient} flex items-center justify-center`}>
                {selectedTheme === theme.id && (
                  <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center">
                      <Check className="w-5 h-5 text-purple-600" />
                    </div>
                  </div>
                )}
              </div>
              <div className="p-2 bg-card border-t">
                <p className="text-sm font-medium text-center">{theme.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
