"use client"

import { useState, useMemo, useEffect, memo } from "react"
import Image from "next/image"
import { Search, X, ChevronRight, Check, Grid3x3, Eye } from "lucide-react"

type MaterialOption = {
  id: string
  name: string
  thumbnail: string
  preview?: string
  layer: string
  meta?: Record<string, string | number | boolean>
}

export type Category = {
  id: string
  label: string
  zIndex: number
  defaultOptionId?: string
  options: MaterialOption[]
}

export type View = {
  id: string
  label: string
  base: string
}

type ConfirmedSelection = {
  activeView: { id: string; label: string }
  items: Array<{
    categoryId: string
    categoryLabel: string
    optionId: string
    optionName: string
  }>
  createdAt: string
}

type KitchenConfiguratorProps = {
  categories: Category[]
  views: View[]
  initialViewId?: string
  onChange?(state: { selected: Record<string, string>; activeViewId: string }): void
  onConfirm?(selection: ConfirmedSelection): void
  i18n?: {
    clear?: string
    confirmSelection?: string
    changeView?: string
    categories?: string
    searchPlaceholder?: string
    savedToast?: string
    close?: string
  }
}

const LayerImage = memo(({ src, alt, zIndex }: { src: string; alt: string; zIndex: number }) => {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <div
      className="absolute inset-0 transition-opacity duration-300"
      style={{ zIndex, opacity: loaded && !error ? 1 : 0 }}
    >
      {error ? (
        <div className="w-full h-full bg-neutral-100 flex items-center justify-center text-neutral-400 text-sm">
          Texture missing
        </div>
      ) : (
        <Image
          src={src || "/placeholder.svg"}
          alt={alt}
          fill
          className="object-contain"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          priority
        />
      )}
    </div>
  )
})

LayerImage.displayName = "LayerImage"

export function KitchenConfigurator({
  categories,
  views,
  initialViewId,
  onChange,
  onConfirm,
  i18n = {},
}: KitchenConfiguratorProps) {
  const [activeViewId, setActiveViewId] = useState(initialViewId || views[0]?.id || "")
  const [selected, setSelected] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {}
    categories.forEach((cat) => {
      if (cat.defaultOptionId) {
        initial[cat.id] = cat.defaultOptionId
      }
    })
    return initial
  })
  const [hoveredOption, setHoveredOption] = useState<{ categoryId: string; optionId: string } | null>(null)
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null)
  const [showCategoriesSheet, setShowCategoriesSheet] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const [showToast, setShowToast] = useState(false)

  const activeView = views.find((v) => v.id === activeViewId) || views[0]

  useEffect(() => {
    onChange?.({ selected, activeViewId })
  }, [selected, activeViewId, onChange])

  const handleSelectOption = (categoryId: string, optionId: string) => {
    setSelected((prev) => ({ ...prev, [categoryId]: optionId }))
    setSearchQuery("")
    // Cerrar el panel después de seleccionar
    setTimeout(() => {
      setActiveCategoryId(null)
    }, 150)
  }

  const handleClear = () => {
    const initial: Record<string, string> = {}
    categories.forEach((cat) => {
      if (cat.defaultOptionId) {
        initial[cat.id] = cat.defaultOptionId
      }
    })
    setSelected(initial)
    setActiveCategoryId(null)
  }

  const handleConfirm = () => {
    const confirmedSelection: ConfirmedSelection = {
      activeView: {
        id: activeView.id,
        label: activeView.label,
      },
      items: categories
        .filter((cat) => selected[cat.id])
        .map((cat) => {
          const option = cat.options.find((opt) => opt.id === selected[cat.id])
          return {
            categoryId: cat.id,
            categoryLabel: cat.label,
            optionId: selected[cat.id],
            optionName: option?.name || "",
          }
        }),
      createdAt: new Date().toISOString(),
    }

    onConfirm?.(confirmedSelection)
    setShowToast(true)
    setTimeout(() => setShowToast(false), 3000)
  }

  const sortedCategories = useMemo(() => {
    return [...categories].sort((a, b) => b.zIndex - a.zIndex)
  }, [categories])

  const layersToRender = useMemo(() => {
    return sortedCategories
      .map((cat) => {
        const optionId = hoveredOption?.categoryId === cat.id ? hoveredOption.optionId : selected[cat.id]
        const option = cat.options.find((opt) => opt.id === optionId)
        return option ? { ...option, categoryId: cat.id, zIndex: cat.zIndex } : null
      })
      .filter(Boolean)
  }, [sortedCategories, selected, hoveredOption])

  const filteredOptions = useMemo(() => {
    if (!activeCategoryId) return []
    const category = categories.find((c) => c.id === activeCategoryId)
    if (!category) return []
    if (!searchQuery.trim()) return category.options
    return category.options.filter((opt) => opt.name.toLowerCase().includes(searchQuery.toLowerCase()))
  }, [activeCategoryId, searchQuery, categories])

  return (
    <div className="flex flex-col lg:flex-row h-full bg-neutral-900 relative">
      {/* Categories Sidebar - Desktop */}
      <aside className="hidden lg:flex lg:flex-col w-64 xl:w-80 bg-neutral-800 border-r border-neutral-700 overflow-hidden flex-shrink-0">
        <div className="p-4 xl:p-5 border-b border-neutral-700">
          <div className="flex items-center gap-2">
            <Grid3x3 className="w-5 h-5 text-neutral-400" />
            <h3 className="font-semibold text-white uppercase text-sm tracking-wide">
              {i18n.categories || "Categorías"}
            </h3>
          </div>
        </div>
        <nav className="flex-1 overflow-y-auto p-3 space-y-2">
          {categories.map((cat) => {
            const selectedOption = cat.options.find((opt) => opt.id === selected[cat.id])
            const isActive = activeCategoryId === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategoryId(isActive ? null : cat.id)}
                className={`w-full flex items-center gap-3 p-3 xl:p-4 rounded-xl transition-all text-left focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-neutral-800 ${
                  isActive 
                    ? "bg-white text-neutral-900 shadow-lg" 
                    : "bg-neutral-700/50 text-white hover:bg-neutral-700"
                }`}
              >
                {selectedOption?.thumbnail && (
                  <div className={`w-12 h-12 xl:w-14 xl:h-14 rounded-lg overflow-hidden flex-shrink-0 border-2 ${
                    isActive ? "border-neutral-900" : "border-neutral-600"
                  }`}>
                    <Image
                      src={selectedOption.thumbnail || "/placeholder.svg"}
                      alt={selectedOption.name}
                      width={56}
                      height={56}
                      className="object-cover w-full h-full"
                    />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className={`font-semibold text-sm xl:text-base ${isActive ? "text-neutral-900" : "text-white"}`}>
                    {cat.label}
                  </div>
                  {selectedOption && (
                    <div className={`text-xs xl:text-sm truncate mt-1 ${
                      isActive ? "text-neutral-600" : "text-neutral-400"
                    }`}>
                      {selectedOption.name}
                    </div>
                  )}
                </div>
                <ChevronRight className={`w-5 h-5 transition-transform ${isActive ? "rotate-90" : ""}`} />
              </button>
            )
          })}
        </nav>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Categories Button - Mobile */}
        <button
          onClick={() => setShowCategoriesSheet(true)}
          className="lg:hidden sticky top-0 z-10 w-full bg-neutral-800 border-b border-neutral-700 p-3 sm:p-4 flex items-center justify-between text-left focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
        >
          <div className="flex items-center gap-2">
            <Grid3x3 className="w-5 h-5 text-neutral-400" />
            <span className="font-semibold text-white text-sm sm:text-base">
              {i18n.categories || "Categorías"}
            </span>
          </div>
          <ChevronRight className="w-5 h-5 text-neutral-400" />
        </button>

        {/* Canvas Area */}
        <div className="flex-1 relative bg-neutral-900 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center p-2 sm:p-4 md:p-6">
            <div className="relative w-full h-full max-w-7xl">
              {/* Base Image */}
              <div className="absolute inset-0" style={{ zIndex: 0 }}>
                <Image
                  src={activeView.base || "/placeholder.svg"}
                  alt={activeView.label}
                  fill
                  className="object-contain"
                  priority
                />
              </div>

              {/* Layers */}
              {layersToRender.map((layer: any) => (
                <LayerImage
                  key={`${layer.categoryId}-${layer.id}`}
                  src={layer.layer}
                  alt={layer.name}
                  zIndex={layer.zIndex}
                />
              ))}
            </div>
          </div>

          {/* View Indicator - Floating */}
          {views.length > 1 && (
            <div className="absolute top-2 sm:top-4 left-2 sm:left-4 bg-neutral-800/90 backdrop-blur-sm text-white px-3 py-1.5 sm:px-4 sm:py-2 rounded-lg text-xs sm:text-sm font-medium flex items-center gap-2">
              <Eye className="w-3 h-3 sm:w-4 sm:h-4" />
              {activeView.label}
            </div>
          )}
        </div>

        {/* Controls - Bottom Bar */}
        <div className="bg-neutral-800 border-t border-neutral-700 p-2 sm:p-3 md:p-4 flex flex-wrap gap-2 sm:gap-3 items-center justify-between">
          <div className="flex flex-wrap gap-2 sm:gap-3 flex-1">
            {views.length > 1 && (
              <button
                onClick={() => {
                  const currentIndex = views.findIndex((v) => v.id === activeViewId)
                  const nextIndex = (currentIndex + 1) % views.length
                  setActiveViewId(views[nextIndex].id)
                }}
                className="hidden px-3 py-2 sm:px-4 sm:py-2.5 border border-neutral-600 bg-neutral-700 text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-neutral-600 transition-colors focus:outline-none focus:ring-2 focus:ring-white flex items-center gap-2 whitespace-nowrap"
              >
                <Eye className="w-4 h-4" />
                <span className="hidden sm:inline">{i18n.changeView || "Cambiar Vista"}</span>
                <span className="sm:hidden">Vista</span>
              </button>
            )}
            <button
              onClick={handleClear}
              className="px-3 py-2 sm:px-4 sm:py-2.5 border border-neutral-600 bg-neutral-700 text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-neutral-600 transition-colors focus:outline-none focus:ring-2 focus:ring-white whitespace-nowrap"
            >
              {i18n.clear || "Limpiar"}
            </button>
          </div>
          <button
            onClick={handleConfirm}
            className="px-4 py-2 sm:px-6 sm:py-2.5 bg-white text-neutral-900 rounded-lg text-xs sm:text-sm font-bold hover:bg-neutral-100 transition-colors focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-neutral-800 whitespace-nowrap shadow-lg"
          >
            {i18n.confirmSelection || "Confirmar Selección"}
          </button>
        </div>
      </div>

      {/* Options Panel - Overlay sobre el contenido */}
      {activeCategoryId && (
        <div className="fixed inset-0 lg:inset-auto lg:top-0 lg:bottom-0 lg:right-0 lg:w-80 xl:w-96 bg-white z-40 flex flex-col lg:border-l border-neutral-200 lg:shadow-2xl">
          <div className="sticky top-0 bg-neutral-900 lg:bg-white border-b border-neutral-700 lg:border-neutral-200 p-3 sm:p-4 flex items-center justify-between z-10">
            <h3 className="font-bold text-base sm:text-lg text-white lg:text-neutral-900">
              {categories.find((c) => c.id === activeCategoryId)?.label}
            </h3>
            <button
              onClick={() => {
                setActiveCategoryId(null)
                setSearchQuery("")
              }}
              className="p-2 rounded-lg bg-neutral-800 lg:bg-neutral-100 hover:bg-neutral-700 lg:hover:bg-neutral-200 transition-colors focus:outline-none focus:ring-2 focus:ring-white lg:focus:ring-neutral-900"
              aria-label="Close options"
            >
              <X className="w-5 h-5 text-white lg:text-neutral-900" />
            </button>
          </div>

          <div className="p-3 sm:p-4 border-b border-neutral-200 bg-white">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder={i18n.searchPlaceholder || "Buscar materiales..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 border border-neutral-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-3 sm:p-4 bg-white">
            {filteredOptions.length === 0 ? (
              <div className="text-center py-12 text-neutral-500">
                <Search className="w-12 h-12 mx-auto mb-3 text-neutral-300" />
                <p className="text-sm">No se encontraron materiales</p>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {filteredOptions.map((option) => {
                  const isSelected = selected[activeCategoryId] === option.id
                  return (
                    <button
                      key={option.id}
                      onClick={() => handleSelectOption(activeCategoryId, option.id)}
                      onMouseEnter={() => setHoveredOption({ categoryId: activeCategoryId, optionId: option.id })}
                      onMouseLeave={() => setHoveredOption(null)}
                      className={`relative aspect-square rounded-xl overflow-hidden border-2 transition-all focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2 group ${
                        isSelected 
                          ? "border-neutral-900 shadow-xl scale-[0.98]" 
                          : "border-neutral-200 hover:border-neutral-400 hover:shadow-lg"
                      }`}
                    >
                      <Image
                        src={option.thumbnail || "/placeholder.svg"}
                        alt={option.name}
                        fill
                        className={`object-cover transition-transform ${isSelected ? "" : "group-hover:scale-110"}`}
                      />
                      {isSelected && (
                        <div className="absolute top-2 right-2 w-7 h-7 bg-neutral-900 rounded-full flex items-center justify-center shadow-lg">
                          <Check className="w-4 h-4 text-white" />
                        </div>
                      )}
                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent p-2.5">
                        <p className="text-white text-xs sm:text-sm font-semibold leading-tight line-clamp-2">
                          {option.name}
                        </p>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Categories Bottom Sheet - Mobile */}
      {showCategoriesSheet && (
        <div 
          className="lg:hidden fixed inset-0 z-50 bg-black/70 backdrop-blur-sm" 
          onClick={() => setShowCategoriesSheet(false)}
        >
          <div
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl max-h-[85vh] flex flex-col shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-center py-3">
              <div className="w-12 h-1.5 bg-neutral-300 rounded-full" />
            </div>
            <div className="px-4 py-3 border-b border-neutral-200">
              <h3 className="font-bold text-lg text-neutral-900">
                {i18n.categories || "Categorías"}
              </h3>
            </div>
            <div className="overflow-y-auto flex-1 p-2">
              {categories.map((cat) => {
                const selectedOption = cat.options.find((opt) => opt.id === selected[cat.id])
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategoryId(cat.id)
                      setShowCategoriesSheet(false)
                    }}
                    className="w-full flex items-center gap-3 p-4 rounded-xl hover:bg-neutral-50 active:bg-neutral-100 transition-colors text-left"
                  >
                    {selectedOption?.thumbnail && (
                      <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0 border-2 border-neutral-200">
                        <Image
                          src={selectedOption.thumbnail || "/placeholder.svg"}
                          alt={selectedOption.name}
                          width={56}
                          height={56}
                          className="object-cover w-full h-full"
                        />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-neutral-900">{cat.label}</div>
                      {selectedOption && (
                        <div className="text-sm text-neutral-500 truncate mt-1">{selectedOption.name}</div>
                      )}
                    </div>
                    <ChevronRight className="w-5 h-5 text-neutral-400 flex-shrink-0" />
                  </button>
                )
              })}
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {showToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-neutral-900 text-white px-6 py-3 rounded-xl shadow-2xl animate-in fade-in slide-in-from-bottom-4 duration-300 flex items-center gap-2">
          <Check className="w-5 h-5" />
          <span className="font-medium">{i18n.savedToast || "Configuración guardada"}</span>
        </div>
      )}
    </div>
  )
}