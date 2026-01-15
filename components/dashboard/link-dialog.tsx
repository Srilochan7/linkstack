"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Link } from "@/lib/store"
import { PLATFORMS, detectPlatform, extractUsername } from "@/lib/platforms"
import { validateLinkTitle, validateLinkUrl, formatUrl } from "@/lib/validations"
import { v4 as uuid } from "uuid"

interface LinkDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onSave: (link: Link) => void
  editLink?: Link | null
  existingLinks: Link[]
}

export default function LinkDialog({ open, onOpenChange, onSave, editLink, existingLinks }: LinkDialogProps) {
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")
  const [platform, setPlatform] = useState("custom")
  const [errors, setErrors] = useState<{ title?: string; url?: string }>({})

  useEffect(() => {
    if (editLink) {
      setTitle(editLink.title || "")
      setUrl(editLink.url || "")
      setPlatform(editLink.platform || "custom")
    } else {
      setTitle("")
      setUrl("")
      setPlatform("custom")
    }
    setErrors({})
  }, [editLink, open])

  const handleUrlChange = (value: string) => {
    setUrl(value)
    setErrors((prev) => ({ ...prev, url: undefined }))

    // Auto-detect platform
    if (value) {
      const detected = detectPlatform(value)
      if (detected) {
        setPlatform(detected.id)
        const username = extractUsername(value, detected)
        if (username && !title) {
          setTitle(username)
        }
      }
    }
  }

  const handleSave = () => {
    const titleValidation = validateLinkTitle(title)
    const urlValidation = validateLinkUrl(url)

    if (!titleValidation.valid || !urlValidation.valid) {
      setErrors({
        title: titleValidation.error,
        url: urlValidation.error,
      })
      return
    }

    const formattedUrl = formatUrl(url)
    const newLink: Link = {
      id: editLink?.id || uuid(),
      platform,
      title,
      url: formattedUrl,
      visible: editLink?.visible ?? true,
      order: editLink?.order ?? existingLinks.length,
      clicks: editLink?.clicks ?? 0,
    }

    onSave(newLink)
    onOpenChange(false)
  }

  const selectedPlatform = PLATFORMS.find((p) => p.id === platform)

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{editLink ? "Edit Link" : "Add New Link"}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Platform Selector */}
          <div className="space-y-2">
            <Label>Platform</Label>
            <div className="grid grid-cols-4 gap-2">
              {PLATFORMS.slice(0, 12).map((p) => {
                const Icon = p.icon
                return (
                  <button
                    key={p.id}
                    onClick={() => setPlatform(p.id)}
                    className={`flex flex-col items-center gap-1 p-3 rounded-lg border transition-all ${
                      platform === p.id
                        ? "border-purple-500 bg-purple-50 dark:bg-purple-950/30"
                        : "border-border hover:border-purple-300"
                    }`}
                  >
                    <Icon className="w-5 h-5" style={{ color: p.color }} />
                    <span className="text-xs truncate w-full text-center">{p.name}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Title Input */}
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              placeholder={selectedPlatform?.placeholder || "My Link"}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                setErrors((prev) => ({ ...prev, title: undefined }))
              }}
              className={errors.title ? "border-red-500" : ""}
            />
            {errors.title && <p className="text-xs text-red-500">{errors.title}</p>}
          </div>

          {/* URL Input */}
          <div className="space-y-2">
            <Label htmlFor="url">URL *</Label>
            <Input
              id="url"
              placeholder="https://example.com"
              value={url}
              onChange={(e) => handleUrlChange(e.target.value)}
              className={errors.url ? "border-red-500" : ""}
            />
            {errors.url && <p className="text-xs text-red-500">{errors.url}</p>}
            {selectedPlatform?.baseUrl && (
              <p className="text-xs text-muted-foreground">
                Tip: You can enter just your username for {selectedPlatform.name}
              </p>
            )}
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={handleSave} className="bg-purple-600 hover:bg-purple-700">
            {editLink ? "Save Changes" : "Add Link"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
