"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Edit, Save, X, Eye, EyeOff, ChevronUp, ChevronDown } from "lucide-react"
import { toast } from "react-toastify"

interface NavigationItem {
  id: string
  name: string
  originalName: string
  isEnabled: boolean
  order: number
}

export const NavigationSection = () => {
  const [navigationItems, setNavigationItems] = useState<NavigationItem[]>([
    {
      id: "1",
      name: "Kitchens",
      originalName: "Kitchens",
      isEnabled: true,
      order: 1,
    },
    {
      id: "2",
      name: "Dressing Rooms",
      originalName: "Dressing rooms",
      isEnabled: true,
      order: 2,
    },
    {
      id: "3",
      name: "Entertainment Lounges",
      originalName: "Entertainment lounges",
      isEnabled: true,
      order: 3,
    },
    {
      id: "4",
      name: "Zenith Home",
      originalName: "Zenith home",
      isEnabled: true,
      order: 4,
    },
    {
      id: "5",
      name: "Outdoor Collection",
      originalName: "Outdoor collection",
      isEnabled: true,
      order: 5,
    },
  ])

  const [editingId, setEditingId] = useState<string | null>(null)
  const [editName, setEditName] = useState("")

  const handleEdit = (item: NavigationItem) => {
    setEditingId(item.id)
    setEditName(item.name)
  }

  const handleSave = (id: string) => {
    setNavigationItems((items) => items.map((item) => (item.id === id ? { ...item, name: editName } : item)))
    setEditingId(null)
    setEditName("")
    toast.success("Navegación actualizada correctamente", {
      autoClose: 2000,
    })
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditName("")
  }

  const handleToggleEnabled = (id: string) => {
    setNavigationItems((items) =>
      items.map((item) => (item.id === id ? { ...item, isEnabled: !item.isEnabled } : item)),
    )
    toast.success("Visibilidad actualizada correctamente", {
      autoClose: 2000,
    })
  }

  const handleResetToOriginal = (id: string) => {
    setNavigationItems((items) => items.map((item) => (item.id === id ? { ...item, name: item.originalName } : item)))
    toast.success("Nombre restaurado correctamente", {
      autoClose: 2000,
    })
  }

  const moveItem = (id: string, direction: "up" | "down") => {
    const sortedItems = [...navigationItems].sort((a, b) => a.order - b.order)
    const currentIndex = sortedItems.findIndex((item) => item.id === id)

    if ((direction === "up" && currentIndex > 0) || (direction === "down" && currentIndex < sortedItems.length - 1)) {
      const newIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1
      const updatedItems = [...sortedItems]

      const temp = updatedItems[currentIndex].order
      updatedItems[currentIndex].order = updatedItems[newIndex].order
      updatedItems[newIndex].order = temp

      setNavigationItems(updatedItems)
      toast.success("Orden actualizado correctamente", {
        autoClose: 2000,
      })
    }
  }

  const enabledCount = navigationItems.filter((item) => item.isEnabled).length
  const sortedItems = [...navigationItems].sort((a, b) => a.order - b.order)

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-white">Header Navigation</h2>
          <p className="text-white/60 text-sm mt-1">
            Manage your website's main navigation menu ({enabledCount} of {navigationItems.length} items enabled)
          </p>
        </div>
        <div className="text-right">
          <p className="text-white/40 text-xs">Tap arrows to reorder</p>
        </div>
      </div>

      <div className="space-y-3">
        {sortedItems.map((item, index) => (
          <Card key={item.id} className="bg-black/20 border-white/10 p-3 sm:p-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center space-x-3 sm:space-x-4 flex-1 min-w-0">
                <div className="flex flex-col space-y-1 flex-shrink-0">
                  <Button
                    size="sm"
                    onClick={() => moveItem(item.id, "up")}
                    disabled={index === 0}
                    className="h-6 w-6 p-0 bg-white/10 hover:bg-white/20 text-white/60 border border-white/10 rounded disabled:opacity-30"
                  >
                    <ChevronUp className="w-3 h-3" />
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => moveItem(item.id, "down")}
                    disabled={index === sortedItems.length - 1}
                    className="h-6 w-6 p-0 bg-white/10 hover:bg-white/20 text-white/60 border border-white/10 rounded disabled:opacity-30"
                  >
                    <ChevronDown className="w-3 h-3" />
                  </Button>
                </div>

                <div className="w-6 h-6 sm:w-8 sm:h-8 bg-white/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white/80 text-xs sm:text-sm font-medium">{item.order}</span>
                </div>

                <div className="flex-1 min-w-0">
                  {editingId === item.id ? (
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                      <Input
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="bg-black/20 border-white/10 text-white placeholder:text-white/40 rounded-lg h-8 text-sm"
                        placeholder="Navigation item name"
                        autoFocus
                      />
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          onClick={() => handleSave(item.id)}
                          className="bg-green-500/20 hover:bg-green-500/30 text-green-200 border border-green-500/30 rounded-lg h-8 flex-1 sm:flex-none"
                        >
                          <Save className="w-3 h-3" />
                        </Button>
                        <Button
                          size="sm"
                          onClick={handleCancel}
                          className="bg-gray-500/20 hover:bg-gray-500/30 text-gray-200 border border-gray-500/30 rounded-lg h-8 flex-1 sm:flex-none"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-3">
                      <span className="text-white font-medium text-sm sm:text-base truncate">{item.name}</span>
                      {item.name !== item.originalName && (
                        <span className="text-white/40 text-xs">(was: {item.originalName})</span>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                <div className="flex items-center justify-between sm:justify-start space-x-2 px-2 sm:px-0">
                  <span className="text-white/60 text-xs sm:hidden">Visible:</span>
                  <div className="flex items-center space-x-2">
                    <Switch checked={item.isEnabled} onCheckedChange={() => handleToggleEnabled(item.id)} />
                    {item.isEnabled ? (
                      <Eye className="w-4 h-4 text-green-400" />
                    ) : (
                      <EyeOff className="w-4 h-4 text-red-400" />
                    )}
                  </div>
                </div>

                <div className="flex space-x-2">
                  {item.name !== item.originalName && (
                    <Button
                      size="sm"
                      onClick={() => handleResetToOriginal(item.id)}
                      className="bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-200 border border-yellow-500/30 rounded-lg h-8 text-xs flex-1 sm:flex-none"
                    >
                      Reset
                    </Button>
                  )}

                  {editingId !== item.id && (
                    <Button
                      size="sm"
                      onClick={() => handleEdit(item)}
                      className="bg-white/20 hover:bg-white/30 text-white border border-white/20 rounded-lg h-8 flex-1 sm:flex-none"
                    >
                      <Edit className="w-3 h-3 mr-1" />
                      <span className="hidden sm:inline">Edit</span>
                    </Button>
                  )}
                </div>
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-white/10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs space-y-1 sm:space-y-0">
                <span className="text-white/40">
                  Status: {item.isEnabled ? "Visible in navigation" : "Hidden from navigation"}
                </span>
                <span className="text-white/40">
                  Position: {item.order} of {navigationItems.length}
                </span>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="bg-black/20 border-white/10 p-4 sm:p-6">
        <h3 className="text-lg font-medium text-white mb-4">Navigation Preview</h3>
        <div className="bg-black/30 rounded-xl p-4 border border-white/10">
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-2 sm:space-y-0 sm:space-x-6 lg:space-x-8">
            {sortedItems
              .filter((item) => item.isEnabled)
              .map((item) => (
                <span
                  key={item.id}
                  className="text-white/80 hover:text-white transition-colors cursor-pointer text-sm sm:text-base"
                >
                  {item.name}
                </span>
              ))}
          </div>
          {enabledCount === 0 && (
            <p className="text-center text-white/40 italic text-sm">No navigation items enabled</p>
          )}
        </div>
      </Card>
    </div>
  )
}
