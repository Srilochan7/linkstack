"use client"

import { useOnboardingStore } from "@/lib/store"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import PublicProfile from "@/components/profile/public-profile"
import { Smartphone } from "lucide-react"

export default function LivePreview() {
  const { username, name, bio, links, selectedTheme, avatarUrl } = useOnboardingStore()

  return (
    <Card className="overflow-hidden sticky top-6">
      <CardHeader className="border-b">
        <div className="flex items-center gap-2">
          <Smartphone className="w-5 h-5 text-muted-foreground" />
          <CardTitle className="text-lg">Live Preview</CardTitle>
        </div>
        <p className="text-xs text-muted-foreground mt-1">See how your profile looks</p>
      </CardHeader>
      <CardContent className="p-4">
        <div className="bg-black rounded-3xl overflow-hidden shadow-2xl border-8 border-gray-800">
          <div className="aspect-[9/16] max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-600 scrollbar-track-transparent">
            <PublicProfile
              username={username}
              name={name}
              bio={bio}
              links={links}
              theme={selectedTheme}
              avatarUrl={avatarUrl}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
