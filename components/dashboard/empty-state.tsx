"use client"

import { Link as LinkIcon, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  onAddLink: () => void
}

export default function EmptyState({ onAddLink }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
      <div className="w-16 h-16 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center mb-4">
        <LinkIcon className="w-8 h-8 text-purple-600 dark:text-purple-400" />
      </div>
      <h3 className="text-lg font-semibold text-foreground mb-2">No links yet</h3>
      <p className="text-sm text-muted-foreground mb-6 max-w-sm">
        Start building your link page by adding your first link. Share your social media, portfolio, or any important
        links.
      </p>
      <Button onClick={onAddLink} className="bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 text-white gap-2">
        <Sparkles className="w-4 h-4" />
        Add Your First Link
      </Button>
    </div>
  )
}
