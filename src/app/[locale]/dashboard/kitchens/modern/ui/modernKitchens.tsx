"use client"

import { useState } from "react"
import { useSearchParams } from "next/navigation"
import type { Dot, DotProduct } from "@/types/catalog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { DotProductManager } from "@/components/catalog/DotProductManager"
import { DotEditor } from "@/components/catalog/DotEditor"

type CatalogItem = {
    id: string
    name: string
    imageUrl: string
    dots: Dot[]
    products: DotProduct[]
}

type Props = {
    itemsCatalog: any;
}

export const ModernKitchensLanding = ({ itemsCatalog }: Props) => {
    const [catalogItems, setCatalogItems] = useState<CatalogItem[]>(itemsCatalog.map((item: any) => ({ ...item, imageUrl: item.dots_background, products: [] })))

    const [selectedCatalogId, setSelectedCatalogId] = useState<string | null>(null)
    const [selectedDotId, setSelectedDotId] = useState<string | null>(null)

    const searchParams = useSearchParams()
    const section = searchParams.get("section") || "catalog-dots"

    const selectedCatalog = catalogItems.find((item) => item.id === selectedCatalogId)

    const handleDotsChange = (catalogId: string, updatedDots: Dot[]) => {
        setCatalogItems(catalogItems.map((item) => (item.id === catalogId ? { ...item, dots: updatedDots } : item)))
    }

    const handleSaveDots = (
        catalogId: string,
        operations: { toCreate: Dot[]; toUpdate: Dot[]; toDelete: Dot[] },
        backgroundImageFile: File | null,
    ) => {
        const allDots = [...operations.toCreate, ...operations.toUpdate]
        setCatalogItems(catalogItems.map((item) => (item.id === catalogId ? { ...item, dots: allDots } : item)))

        console.log(`[v0] Dots save operations for ${catalogId}:`)
        console.log("[v0] Dots to CREATE:", operations.toCreate)
        console.log("[v0] Dots to UPDATE:", operations.toUpdate)
        console.log("[v0] Dots to DELETE:", operations.toDelete)
        console.log("[v0] Background image file:", backgroundImageFile)
    }

    const handleSaveProduct = (catalogId: string, product: DotProduct) => {
        setCatalogItems(
            catalogItems.map((item) => {
                if (item.id !== catalogId) return item

                const existingIndex = item.products.findIndex((p) => p.dotId === product.dotId)
                if (existingIndex >= 0) {
                    const updatedProducts = [...item.products]
                    updatedProducts[existingIndex] = product
                    return { ...item, products: updatedProducts }
                } else {
                    return { ...item, products: [...item.products, product] }
                }
            }),
        )
        console.log("[v0] Product saved:", product)
    }

    const renderContent = () => {
        switch (section) {
            case "catalog-dots":
                return (
                    <div className="space-y-4 sm:space-y-6">
                        <h2 className="text-xl sm:text-2xl font-semibold text-white">Catalog with Dots</h2>

                        {!selectedCatalogId ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                                {catalogItems.map((catalog) => (
                                    <Card
                                        key={catalog.id}
                                        className="bg-white/10 border-white/20 hover:bg-white/20 transition-all cursor-pointer overflow-hidden"
                                        onClick={() => setSelectedCatalogId(catalog.id)}
                                    >
                                        <div className="aspect-video relative">
                                            <img
                                                src={catalog.imageUrl || "/placeholder.svg"}
                                                alt={catalog.name}
                                                className="w-full h-full object-cover"
                                            />
                                            {catalog.dots.length > 0 && (
                                                <div className="absolute top-2 right-2 bg-black/60 text-white text-xs px-2 py-1 rounded">
                                                    {catalog.dots.filter((d) => d.status !== "deleted").length} dots
                                                </div>
                                            )}
                                        </div>
                                        <div className="p-3 sm:p-4">
                                            <h3 className="text-sm sm:text-base font-semibold text-white">{catalog.name}</h3>
                                            <p className="text-xs text-white/60 mt-1">{catalog.products.length} products configured</p>
                                        </div>
                                    </Card>
                                ))}
                            </div>
                        ) : (
                            <div className="space-y-4">
                                <button
                                    onClick={() => {
                                        setSelectedCatalogId(null)
                                        setSelectedDotId(null)
                                    }}
                                    className="text-sm text-white/60 hover:text-white transition-colors"
                                >
                                    ← Back to catalog selection
                                </button>

                                <h3 className="text-lg sm:text-xl font-semibold text-white">{selectedCatalog?.name}</h3>

                                <Tabs defaultValue="editor" className="w-full">
                                    <TabsList className="bg-white/10 border border-white/20 w-full sm:w-auto">
                                        <TabsTrigger
                                            value="editor"
                                            className="data-[state=active]:bg-white/20 text-white text-xs sm:text-sm"
                                        >
                                            Dot Editor
                                        </TabsTrigger>
                                        <TabsTrigger
                                            value="products"
                                            className="data-[state=active]:bg-white/20 text-white text-xs sm:text-sm"
                                        >
                                            Product Manager
                                        </TabsTrigger>
                                    </TabsList>

                                    <TabsContent value="editor" className="space-y-3 sm:space-y-4">
                                        {selectedCatalog && (
                                            <DotEditor
                                                imageUrl={selectedCatalog.imageUrl}
                                                initialDots={selectedCatalog.dots}
                                                onDotsChange={(dots: any) => handleDotsChange(selectedCatalog.id, dots)}
                                                onSave={(operations: any, file: any) => handleSaveDots(selectedCatalog.id, operations, file)}
                                            />
                                        )}
                                    </TabsContent>

                                    <TabsContent value="products" className="space-y-3 sm:space-y-4">
                                        {!selectedCatalog || selectedCatalog.dots.filter((d) => d.status !== "deleted").length === 0 ? (
                                            <div className="p-6 sm:p-8 bg-white/5 rounded-lg border border-white/10 text-center">
                                                <p className="text-white/60 text-xs sm:text-sm">Please add dots in the Dot Editor first</p>
                                            </div>
                                        ) : (
                                            <div className="space-y-3 sm:space-y-4">
                                                <div className="flex gap-2 flex-wrap">
                                                    {selectedCatalog.dots
                                                        .filter((d) => d.status !== "deleted")
                                                        .map((dot, index) => (
                                                            <button
                                                                key={dot.id}
                                                                onClick={() => setSelectedDotId(dot.id)}
                                                                className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg border transition-all text-xs sm:text-sm ${selectedDotId === dot.id
                                                                    ? "bg-white/20 border-white/40 text-white"
                                                                    : "bg-white/5 border-white/10 text-white/60 hover:bg-white/10"
                                                                    }`}
                                                            >
                                                                {dot.name || `Dot ${index + 1}`}
                                                            </button>
                                                        ))}
                                                </div>

                                                {selectedDotId && selectedCatalog && (
                                                    <DotProductManager
                                                        dotId={selectedDotId}
                                                        dotName={
                                                            selectedCatalog.dots.find((d) => d.id === selectedDotId)?.name ||
                                                            `Dot ${selectedCatalog.dots.findIndex((d) => d.id === selectedDotId) + 1}`
                                                        }
                                                        initialData={selectedCatalog.products.find((p) => p.dotId === selectedDotId)}
                                                        onSave={(product: any) => handleSaveProduct(selectedCatalog.id, product)}
                                                    />
                                                )}
                                            </div>
                                        )}
                                    </TabsContent>
                                </Tabs>
                            </div>
                        )}
                    </div>
                )
            case "gallery":
                return (
                    <div>
                        <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">Gallery Management</h2>
                        <p className="text-white/70 text-xs sm:text-sm">Gallery management coming soon...</p>
                    </div>
                )
            case "specifications":
                return (
                    <div>
                        <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">Specifications</h2>
                        <p className="text-white/70 text-xs sm:text-sm">Specifications management coming soon...</p>
                    </div>
                )
            default:
                return null
        }
    }

    return (
        <div className="p-3 sm:p-4 md:p-6 lg:p-8">
            <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8">
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4 sm:mb-6">Elara Kitchen</h1>
                {renderContent()}
            </div>
        </div>
    )
}
