"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Upload, Plus, Trash2, Eye, Search, X } from "lucide-react"
import type { DotProduct, ColorVariant, ProductImage } from "@/types/catalog"

type DotProductManagerProps = {
  dotId: string
  dotName?: string
  initialData?: DotProduct
  onSave?: (product: DotProduct) => void
}

const mockProducts: DotProduct[] = [
  {
    dotId: "mock-1",
    productName: "Modern Cabinet",
    carouselCount: 3,
    colorVariants: [
      { id: "c1", name: "White Oak", colorImage: "/white-oak-wood-texture.jpg" },
      { id: "c2", name: "Dark Walnut", colorImage: "/dark-walnut-wood-texture.jpg" },
    ],
    images: [
      { id: "img-1-1", carouselPosition: 1, colorVariantId: "c1", imageUrl: "/modern-white-oak-cabinet-front-view.jpg" },
      { id: "img-1-2", carouselPosition: 2, colorVariantId: "c1", imageUrl: "/modern-white-oak-cabinet-side-view.jpg" },
      { id: "img-1-3", carouselPosition: 3, colorVariantId: "c1", imageUrl: "/modern-white-oak-cabinet-interior-view.jpg" },
      { id: "img-1-4", carouselPosition: 1, colorVariantId: "c2", imageUrl: "/modern-dark-walnut-cabinet-front-view.jpg" },
      { id: "img-1-5", carouselPosition: 2, colorVariantId: "c2", imageUrl: "/modern-dark-walnut-cabinet-side-view.jpg" },
      { id: "img-1-6", carouselPosition: 3, colorVariantId: "c2", imageUrl: "/modern-dark-walnut-cabinet-interior-view.jpg" },
    ],
  },
  {
    dotId: "mock-2",
    productName: "Kitchen Island",
    carouselCount: 2,
    colorVariants: [
      { id: "c1", name: "Marble White", colorImage: "/white-marble-texture.png" },
      { id: "c2", name: "Granite Black", colorImage: "/black-granite-texture.png" },
      { id: "c3", name: "Quartz Grey", colorImage: "/grey-quartz-texture.jpg" },
    ],
    images: [
      { id: "img-2-1", carouselPosition: 1, colorVariantId: "c1", imageUrl: "/kitchen-island-white-marble-countertop-front.jpg" },
      { id: "img-2-2", carouselPosition: 2, colorVariantId: "c1", imageUrl: "/kitchen-island-white-marble-countertop-angle.jpg" },
      { id: "img-2-3", carouselPosition: 1, colorVariantId: "c2", imageUrl: "/kitchen-island-black-granite-countertop-front.jpg" },
      { id: "img-2-4", carouselPosition: 2, colorVariantId: "c2", imageUrl: "/kitchen-island-black-granite-countertop-angle.jpg" },
      { id: "img-2-5", carouselPosition: 1, colorVariantId: "c3", imageUrl: "/kitchen-island-grey-quartz-countertop-front.jpg" },
      { id: "img-2-6", carouselPosition: 2, colorVariantId: "c3", imageUrl: "/kitchen-island-grey-quartz-countertop-angle.jpg" },
    ],
  },
  {
    dotId: "mock-3",
    productName: "Bar Stool Set",
    carouselCount: 2,
    colorVariants: [
      { id: "c1", name: "Chrome", colorImage: "/chrome-metal-finish.jpg" },
      { id: "c2", name: "Brass", colorImage: "/placeholder.svg?height=50&width=50" },
    ],
    images: [
      { id: "img-3-1", carouselPosition: 1, colorVariantId: "c1", imageUrl: "/placeholder.svg?height=400&width=400" },
      { id: "img-3-2", carouselPosition: 2, colorVariantId: "c1", imageUrl: "/placeholder.svg?height=400&width=400" },
      { id: "img-3-3", carouselPosition: 1, colorVariantId: "c2", imageUrl: "/placeholder.svg?height=400&width=400" },
      { id: "img-3-4", carouselPosition: 2, colorVariantId: "c2", imageUrl: "/placeholder.svg?height=400&width=400" },
    ],
  },
  {
    dotId: "mock-4",
    productName: "Pendant Light",
    carouselCount: 3,
    colorVariants: [
      { id: "c1", name: "Matte Black", colorImage: "/placeholder.svg?height=50&width=50" },
      { id: "c2", name: "Brushed Gold", colorImage: "/placeholder.svg?height=50&width=50" },
    ],
    images: [
      { id: "img-4-1", carouselPosition: 1, colorVariantId: "c1", imageUrl: "/placeholder.svg?height=400&width=400" },
      { id: "img-4-2", carouselPosition: 2, colorVariantId: "c1", imageUrl: "/placeholder.svg?height=400&width=400" },
      { id: "img-4-3", carouselPosition: 3, colorVariantId: "c1", imageUrl: "/placeholder.svg?height=400&width=400" },
      { id: "img-4-4", carouselPosition: 1, colorVariantId: "c2", imageUrl: "/placeholder.svg?height=400&width=400" },
      { id: "img-4-5", carouselPosition: 2, colorVariantId: "c2", imageUrl: "/placeholder.svg?height=400&width=400" },
      { id: "img-4-6", carouselPosition: 3, colorVariantId: "c2", imageUrl: "/placeholder.svg?height=400&width=400" },
    ],
  },
  {
    dotId: "mock-5",
    productName: "Countertop Material",
    carouselCount: 2,
    colorVariants: [
      { id: "c1", name: "Quartz White", colorImage: "/placeholder.svg?height=50&width=50" },
      { id: "c2", name: "Quartz Grey", colorImage: "/placeholder.svg?height=50&width=50" },
    ],
    images: [
      { id: "img-5-1", carouselPosition: 1, colorVariantId: "c1", imageUrl: "/placeholder.svg?height=400&width=400" },
      { id: "img-5-2", carouselPosition: 2, colorVariantId: "c1", imageUrl: "/placeholder.svg?height=400&width=400" },
      { id: "img-5-3", carouselPosition: 1, colorVariantId: "c2", imageUrl: "/placeholder.svg?height=400&width=400" },
      { id: "img-5-4", carouselPosition: 2, colorVariantId: "c2", imageUrl: "/placeholder.svg?height=400&width=400" },
    ],
  },
]

export function DotProductManager({ dotId, dotName, initialData, onSave }: DotProductManagerProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [searchResults, setSearchResults] = useState<DotProduct[]>([])
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [isEditingExisting, setIsEditingExisting] = useState(false)

  const [productName, setProductName] = useState(initialData?.productName || "")
  const [carouselCount, setCarouselCount] = useState(initialData?.carouselCount || 2)
  const [colorVariants, setColorVariants] = useState<ColorVariant[]>(initialData?.colorVariants || [])
  const [images, setImages] = useState<ProductImage[]>(initialData?.images || [])
  const [previewMode, setPreviewMode] = useState(false)
  const [selectedColorId, setSelectedColorId] = useState<string | null>(null)

  const handleSearch = (query: string) => {
    setSearchQuery(query)
    if (query.trim().length > 0) {
      const results = mockProducts
        .filter((product) => product.productName.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 5)
      setSearchResults(results)
      setShowSearchResults(true)
    } else {
      setSearchResults([])
      setShowSearchResults(false)
    }
  }

  const loadProduct = (product: DotProduct) => {
    setProductName(product.productName)
    setCarouselCount(product.carouselCount)
    setColorVariants(product.colorVariants)
    setImages(product.images)
    setIsEditingExisting(true)
    setShowSearchResults(false)
    setSearchQuery("")
  }

  const startNewProduct = () => {
    setProductName("")
    setCarouselCount(2)
    setColorVariants([])
    setImages([])
    setIsEditingExisting(false)
    setSearchQuery("")
    setShowSearchResults(false)
  }

  const addColorVariant = () => {
    const newColor: ColorVariant = {
      id: `color-${Date.now()}`,
      name: `Color ${colorVariants.length + 1}`,
      colorImage: "",
    }
    setColorVariants([...colorVariants, newColor])
  }

  const removeColorVariant = (colorId: string) => {
    setColorVariants(colorVariants.filter((c) => c.id !== colorId))
    setImages(images.filter((img) => img.colorVariantId !== colorId))
  }

  const updateColorVariant = (colorId: string, field: keyof ColorVariant, value: string) => {
    setColorVariants(colorVariants.map((c) => (c.id === colorId ? { ...c, [field]: value } : c)))
  }

  const deleteImage = (imageId: string) => {
    setImages(images.filter((img) => img.id !== imageId))
  }

  const handleImageUpload = (carouselPos: number, colorId: string, file: File) => {
    const imageUrl = URL.createObjectURL(file)
    const existingImageIndex = images.findIndex(
      (img) => img.carouselPosition === carouselPos && img.colorVariantId === colorId,
    )

    if (existingImageIndex >= 0) {
      const updatedImages = [...images]
      updatedImages[existingImageIndex] = {
        ...updatedImages[existingImageIndex],
        imageUrl,
      }
      setImages(updatedImages)
    } else {
      const newImage: ProductImage = {
        id: `img-${Date.now()}`,
        carouselPosition: carouselPos,
        colorVariantId: colorId,
        imageUrl,
      }
      setImages([...images, newImage])
    }
  }

  const handleColorImageUpload = (colorId: string, file: File) => {
    const imageUrl = URL.createObjectURL(file)
    updateColorVariant(colorId, "colorImage", imageUrl)
  }

  const getImageForPosition = (carouselPos: number, colorId: string) => {
    return images.find((img) => img.carouselPosition === carouselPos && img.colorVariantId === colorId)
  }

  const handleSave = () => {
    const product: DotProduct = {
      dotId,
      productName,
      carouselCount,
      colorVariants,
      images,
    }
    if (onSave) {
      onSave(product)
    }
  }

  const totalImagesNeeded = carouselCount * colorVariants.length
  const uploadedImagesCount = images.length

  return (
    <div className="space-y-3 sm:space-y-4 md:space-y-6">
      <Card className="bg-white/10 border-white/20">
        <CardHeader className="p-3 sm:p-4 md:p-6">
          <CardTitle className="text-sm sm:text-base md:text-lg text-white">Search Existing Products</CardTitle>
          <CardDescription className="text-xs sm:text-sm text-white/60">
            Search for existing products to edit or create a new one
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 p-3 sm:p-4 md:p-6">
          <div className="relative">
            <div className="relative">
              <Search className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-white/60" />
              <Input
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search products..."
                className="bg-white/10 border-white/20 text-white pl-8 sm:pl-10 pr-8 sm:pr-10 text-xs sm:text-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("")
                    setShowSearchResults(false)
                  }}
                  className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white"
                >
                  <X className="w-3 h-3 sm:w-4 sm:h-4" />
                </button>
              )}
            </div>

            {showSearchResults && searchResults.length > 0 && (
              <div className="absolute z-50 w-full mt-2 bg-white/10 backdrop-blur-lg border border-white/20 rounded-lg shadow-xl max-h-60 sm:max-h-80 overflow-y-auto">
                {searchResults.map((product) => (
                  <button
                    key={product.dotId}
                    onClick={() => loadProduct(product)}
                    className="w-full px-3 sm:px-4 py-2 sm:py-3 text-left hover:bg-white/10 transition-colors border-b border-white/10 last:border-b-0"
                  >
                    <p className="text-white font-medium text-xs sm:text-sm">{product.productName}</p>
                    <p className="text-white/60 text-[10px] sm:text-xs mt-0.5 sm:mt-1">
                      {product.carouselCount} views • {product.colorVariants.length} colors
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>

          {isEditingExisting && (
            <div className="flex items-center justify-between p-2 sm:p-3 bg-blue-500/20 border border-blue-500/30 rounded-lg">
              <p className="text-blue-200 text-xs sm:text-sm">Editing existing product: {productName}</p>
              <Button
                onClick={startNewProduct}
                size="sm"
                className="bg-white/20 hover:bg-white/30 text-white text-[10px] sm:text-xs px-2 sm:px-3 py-1 h-auto"
              >
                Create New
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="bg-black/40 border-white/10">
        <CardHeader className="p-3 sm:p-4 md:p-6">
          <CardTitle className="text-sm sm:text-base md:text-lg text-white">
            Product Configuration for {dotName || dotId}
          </CardTitle>
          <CardDescription className="text-xs sm:text-sm text-white/60">
            Configure the product details and upload images for each color variant
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 sm:space-y-4 md:space-y-6 p-3 sm:p-4 md:p-6">
          <div className="space-y-2">
            <Label htmlFor="product-name" className="text-white text-xs sm:text-sm">
              Product Name
            </Label>
            <Input
              id="product-name"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              placeholder="e.g., Modern Cabinet"
              className="bg-white/10 border-white/20 text-white text-xs sm:text-sm"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="carousel-count" className="text-white text-xs sm:text-sm">
              Number of Carousel Images (N)
            </Label>
            <Input
              id="carousel-count"
              type="number"
              min="1"
              max="10"
              value={carouselCount}
              onChange={(e) => setCarouselCount(Number.parseInt(e.target.value) || 1)}
              className="bg-white/10 border-white/20 text-white text-xs sm:text-sm"
            />
            <p className="text-[10px] sm:text-xs text-white/60">How many different views/angles of the product</p>
          </div>

          <div className="space-y-3 sm:space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <Label className="text-white text-xs sm:text-sm">Color Variants (Y = {colorVariants.length})</Label>
              <Button
                onClick={addColorVariant}
                size="sm"
                className="bg-white/20 hover:bg-white/30 text-white border border-white/20 w-full sm:w-auto text-xs"
              >
                <Plus className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                Add Color
              </Button>
            </div>

            {colorVariants.map((color) => (
              <Card key={color.id} className="bg-white/5 border-white/10">
                <CardContent className="pt-3 sm:pt-4 space-y-3 p-3 sm:p-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Input
                      value={color.name}
                      onChange={(e) => updateColorVariant(color.id, "name", e.target.value)}
                      placeholder="Color name"
                      className="bg-white/10 border-white/20 text-white flex-1 text-xs sm:text-sm"
                    />
                    <Button
                      onClick={() => removeColorVariant(color.id)}
                      size="sm"
                      variant="destructive"
                      className="bg-red-500/20 hover:bg-red-500/30 text-red-200 px-2 sm:px-3"
                    >
                      <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                    </Button>
                  </div>

                  <div className="space-y-2">
                    <Label className="text-white text-[10px] sm:text-xs">Color Swatch Image</Label>
                    <div className="flex items-center gap-2 sm:gap-3">
                      {color.colorImage && (
                        <img
                          src={color.colorImage || "/placeholder.svg"}
                          alt={color.name}
                          className="w-10 h-10 sm:w-12 sm:h-12 rounded object-cover"
                        />
                      )}
                      <label className="cursor-pointer flex-1 sm:flex-initial">
                        <div className="px-2 sm:px-3 py-1.5 sm:py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded text-white text-[10px] sm:text-sm flex items-center justify-center gap-2">
                          <Upload className="w-3 h-3 sm:w-4 sm:h-4" />
                          <span className="hidden sm:inline">Upload Swatch</span>
                          <span className="sm:hidden">Upload</span>
                        </div>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0]
                            if (file) handleColorImageUpload(color.id, file)
                          }}
                        />
                      </label>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {colorVariants.length > 0 && (
            <div className="space-y-3 sm:space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <Label className="text-white text-xs sm:text-sm">Product Images</Label>
                  <p className="text-[10px] sm:text-xs text-white/60 mt-1">
                    Upload {totalImagesNeeded} images total ({carouselCount} positions × {colorVariants.length} colors)
                  </p>
                  <p className="text-[10px] sm:text-xs text-white/60">
                    Uploaded: {uploadedImagesCount} / {totalImagesNeeded}
                  </p>
                </div>
                <Button
                  onClick={() => setPreviewMode(!previewMode)}
                  size="sm"
                  className="bg-white/20 hover:bg-white/30 text-white border border-white/20 w-full sm:w-auto text-xs"
                >
                  <Eye className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                  {previewMode ? "Edit Mode" : "Preview Mode"}
                </Button>
              </div>

              {previewMode ? (
                <Card className="bg-white/5 border-white/10">
                  <CardContent className="pt-4 sm:pt-6 p-3 sm:p-6">
                    <div className="space-y-3 sm:space-y-4">
                      <div className="flex gap-2 flex-wrap">
                        {colorVariants.map((color) => (
                          <button
                            key={color.id}
                            onClick={() => setSelectedColorId(color.id)}
                            className={`px-2 sm:px-4 py-1.5 sm:py-2 rounded-lg border transition-all text-xs sm:text-sm ${selectedColorId === color.id
                                ? "bg-white/20 border-white/40 text-white"
                                : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                              }`}
                          >
                            {color.colorImage && (
                              <img
                                src={color.colorImage || "/placeholder.svg"}
                                alt={color.name}
                                className="w-4 h-4 sm:w-6 sm:h-6 rounded inline mr-1 sm:mr-2"
                              />
                            )}
                            {color.name}
                          </button>
                        ))}
                      </div>

                      {selectedColorId && (
                        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
                          {Array.from({ length: carouselCount }).map((_, idx) => {
                            const position = idx + 1
                            const image = getImageForPosition(position, selectedColorId)
                            return (
                              <div key={position} className="space-y-1 sm:space-y-2">
                                <p className="text-[10px] sm:text-xs text-white/60">Position {position}</p>
                                <div className="aspect-square bg-white/5 rounded-lg overflow-hidden border border-white/10">
                                  {image ? (
                                    <img
                                      src={image.imageUrl || "/placeholder.svg"}
                                      alt={`Position ${position}`}
                                      className="w-full h-full object-cover"
                                    />
                                  ) : (
                                    <div className="w-full h-full flex items-center justify-center text-white/40 text-[10px] sm:text-sm">
                                      No image
                                    </div>
                                  )}
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ) : (
                <Tabs defaultValue={colorVariants[0]?.id} className="w-full">
                  <TabsList className="bg-white/10 border border-white/20 w-full flex-wrap h-auto gap-1 p-1">
                    {colorVariants.map((color) => (
                      <TabsTrigger
                        key={color.id}
                        value={color.id}
                        className="data-[state=active]:bg-white/20 text-white text-xs sm:text-sm px-2 sm:px-3 py-1 sm:py-1.5"
                      >
                        {color.name}
                      </TabsTrigger>
                    ))}
                  </TabsList>

                  {colorVariants.map((color) => (
                    <TabsContent key={color.id} value={color.id} className="space-y-3 sm:space-y-4">
                      <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3 md:gap-4">
                        {Array.from({ length: carouselCount }).map((_, idx) => {
                          const position = idx + 1
                          const existingImage = getImageForPosition(position, color.id)

                          return (
                            <div key={position} className="space-y-1 sm:space-y-2">
                              <Label className="text-white text-[10px] sm:text-xs">Position {position}</Label>
                              <div className="aspect-square bg-white/5 rounded-lg overflow-hidden border border-white/10 relative group">
                                {existingImage ? (
                                  <>
                                    <img
                                      src={existingImage.imageUrl || "/placeholder.svg"}
                                      alt={`Position ${position}`}
                                      className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                      <label className="cursor-pointer">
                                        <div className="text-white text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2 bg-white/20 px-2 py-1 rounded">
                                          <Upload className="w-3 h-3 sm:w-4 sm:h-4" />
                                          Change
                                        </div>
                                        <input
                                          type="file"
                                          accept="image/*"
                                          className="hidden"
                                          onChange={(e) => {
                                            const file = e.target.files?.[0]
                                            if (file) handleImageUpload(position, color.id, file)
                                          }}
                                        />
                                      </label>
                                      <button
                                        onClick={() => deleteImage(existingImage.id)}
                                        className="text-white text-[10px] sm:text-sm flex items-center gap-1 sm:gap-2 bg-red-500/80 hover:bg-red-500 px-2 py-1 rounded"
                                      >
                                        <Trash2 className="w-3 h-3 sm:w-4 sm:h-4" />
                                        Delete
                                      </button>
                                    </div>
                                  </>
                                ) : (
                                  <label className="w-full h-full flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors">
                                    <div className="text-center text-white/60">
                                      <Upload className="w-4 h-4 sm:w-6 sm:h-6 mx-auto mb-1 sm:mb-2" />
                                      <span className="text-[10px] sm:text-xs">Upload</span>
                                    </div>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      className="hidden"
                                      onChange={(e) => {
                                        const file = e.target.files?.[0]
                                        if (file) handleImageUpload(position, color.id, file)
                                      }}
                                    />
                                  </label>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              )}
            </div>
          )}

          <div className="flex justify-end pt-3 sm:pt-4">
            <Button
              onClick={handleSave}
              disabled={!productName || colorVariants.length === 0}
              className="bg-white/20 hover:bg-white/30 text-white border border-white/20 disabled:opacity-50 w-full sm:w-auto text-xs sm:text-sm"
            >
              Save Product Configuration
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
