"use client"

import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Link } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { GripVertical, Eye, EyeOff, Pencil, Trash2, ExternalLink } from "lucide-react"
import { getPlatformById } from "@/lib/platforms"
import { cn } from "@/lib/utils"

interface SortableLinkItemProps {
  link: Link
  onEdit: (link: Link) => void
  onDelete: (id: string) => void
  onToggleVisibility: (id: string, visible: boolean) => void
}

export default function SortableLinkItem({
  link,
  onEdit,
  onDelete,
  onToggleVisibility,
}: SortableLinkItemProps) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({
    id: link.id,
  })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  const platform = getPlatformById(link.platform)
  const Icon = platform?.icon
  const displayText = link.title || link.username || "Untitled Link"
  const displayUrl = link.url || ""

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "group relative flex items-center gap-3 p-4 rounded-lg border bg-card transition-all",
        isDragging ? "opacity-50 shadow-lg z-50" : "hover:shadow-md",
        !link.visible && "opacity-60"
      )}
    >
      {/* Drag Handle */}
      <button
        className="cursor-grab active:cursor-grabbing text-muted-foreground hover:text-foreground transition-colors touch-none"
        {...attributes}
        {...listeners}
      >
        <GripVertical className="w-5 h-5" />
      </button>

      {/* Platform Icon */}
      {Icon && (
        <div
          className="flex items-center justify-center w-10 h-10 rounded-lg"
          style={{ backgroundColor: `${platform?.color}15` }}
        >
          <Icon className="w-5 h-5" style={{ color: platform?.color }} />
        </div>
      )}

      {/* Link Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className="font-medium text-foreground truncate">{displayText}</p>
          {link.clicks !== undefined && link.clicks > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
              {link.clicks} {link.clicks === 1 ? "click" : "clicks"}
            </span>
          )}
        </div>
        {displayUrl && (
          <div className="flex items-center gap-1 mt-1">
            <ExternalLink className="w-3 h-3 text-muted-foreground" />
            <p className="text-xs text-muted-foreground truncate">{displayUrl}</p>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onToggleVisibility(link.id, !link.visible)}
          className="h-8 w-8 p-0"
          title={link.visible ? "Hide link" : "Show link"}
        >
          {link.visible ? (
            <Eye className="w-4 h-4 text-green-600" />
          ) : (
            <EyeOff className="w-4 h-4 text-muted-foreground" />
          )}
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => onEdit(link)}
          className="h-8 w-8 p-0"
          title="Edit link"
        >
          <Pencil className="w-4 h-4" />
        </Button>

        <Button
          variant="ghost"
          size="sm"
          onClick={() => onDelete(link.id)}
          className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
          title="Delete link"
        >
          <Trash2 className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
