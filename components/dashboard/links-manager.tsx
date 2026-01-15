"use client"

import { useState } from "react"
import { useOnboardingStore, Link } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors, DragEndEvent } from "@dnd-kit/core"
import { arrayMove, SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable"
import SortableLinkItem from "./sortable-link-item"
import LinkDialog from "./link-dialog"
import EmptyState from "./empty-state"
import { toast } from "sonner"

export default function LinksManager() {
  const { links, addLink, updateLink, deleteLink, reorderLinks } = useOnboardingStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingLink, setEditingLink] = useState<Link | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  )

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = links.findIndex((link) => link.id === active.id)
      const newIndex = links.findIndex((link) => link.id === over.id)

      const reorderedLinks = arrayMove(links, oldIndex, newIndex).map((link, index) => ({
        ...link,
        order: index,
      }))

      reorderLinks(reorderedLinks)
      toast.success("Links reordered")
    }
  }

  const handleSaveLink = (link: Link) => {
    if (editingLink) {
      updateLink(link.id, link)
      toast.success("Link updated successfully")
    } else {
      addLink(link)
      toast.success("Link added successfully")
    }
    setEditingLink(null)
  }

  const handleEditLink = (link: Link) => {
    setEditingLink(link)
    setDialogOpen(true)
  }

  const handleDeleteLink = (id: string) => {
    deleteLink(id)
    toast.success("Link deleted")
  }

  const handleToggleVisibility = (id: string, visible: boolean) => {
    updateLink(id, { visible })
    toast.success(visible ? "Link is now visible" : "Link is now hidden")
  }

  const handleAddNew = () => {
    setEditingLink(null)
    setDialogOpen(true)
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-foreground">Your Links</h2>
          <p className="text-sm text-muted-foreground">Drag to reorder, click to edit</p>
        </div>
        <Button onClick={handleAddNew} className="bg-purple-600 hover:bg-purple-700 text-white gap-2">
          <Plus className="w-4 h-4" />
          Add Link
        </Button>
      </div>

      {/* Links List */}
      {links.length === 0 ? (
        <EmptyState onAddLink={handleAddNew} />
      ) : (
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={links.map((link) => link.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-3">
              {links
                .sort((a, b) => a.order - b.order)
                .map((link) => (
                  <SortableLinkItem
                    key={link.id}
                    link={link}
                    onEdit={handleEditLink}
                    onDelete={handleDeleteLink}
                    onToggleVisibility={handleToggleVisibility}
                  />
                ))}
            </div>
          </SortableContext>
        </DndContext>
      )}

      {/* Link Dialog */}
      <LinkDialog
        open={dialogOpen}
        onOpenChange={(open) => {
          setDialogOpen(open)
          if (!open) setEditingLink(null)
        }}
        onSave={handleSaveLink}
        editLink={editingLink}
        existingLinks={links}
      />
    </div>
  )
}
