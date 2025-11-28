"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Edit, Save, X, Check } from "lucide-react"
import { toast } from "react-toastify"
import { updateLastSections } from "@/actions/landingSections"

interface CatalogSection {
    id: number;
    title: string
    description: string
    selectedSections: number[]
}

interface ContentSection {
    id: number
    title: string
    subtitle: string
    description: string
    imageUrl: string
}

interface Props {
    token: string;
    landingInfo: ContentSection[];
    landingLastSections: any[];
}

export const CatalogSection = ({ token, landingInfo, landingLastSections }: Props) => {
    const lastSectionsData = landingLastSections?.[0];
    const [isEditing, setIsEditing] = useState(false)

    const [availableSections, setAvailableSections] = useState<ContentSection[]>(landingInfo);

    const [catalogData, setCatalogData] = useState<CatalogSection>({
        id: lastSectionsData?.id,
        title: lastSectionsData?.catalog_title,
        description: lastSectionsData?.catalog_description,
        selectedSections: lastSectionsData?.catalog_selected_sections?.split(',').map(Number),
    })

    const [editForm, setEditForm] = useState<CatalogSection>(catalogData)

    const handleEdit = () => {
        setIsEditing(true)
        setEditForm({ ...catalogData })
    }

    const handleSave = async () => {
        if (editForm.selectedSections.length !== 3) {
            toast.error("Debes seleccionar exactamente 3 secciones", {
                autoClose: 2000,
            })
            return
        }
        console.log("Edit form:", editForm);
        const data = await updateLastSections(token, editForm);
        if (data?.ok) {
            setCatalogData(editForm)
            setIsEditing(false)
            toast.success("Catálogo actualizado correctamente", {
                autoClose: 2000,
            })
        } else {
            toast.error("Error actualizando el catalogo", {
                autoClose: 2000,
            })
        }
    }

    const handleCancel = () => {
        setIsEditing(false)
        setEditForm(catalogData)
    }

    const toggleSection = (sectionId: number) => {
        const currentSelected = editForm.selectedSections
        if (currentSelected.includes(sectionId)) {
            setEditForm({
                ...editForm,
                selectedSections: currentSelected.filter((id) => id !== sectionId),
            })
        } else {
            if (currentSelected.length < 3) {
                setEditForm({
                    ...editForm,
                    selectedSections: [...currentSelected, sectionId],
                })
            } else {
                toast.error("Solo puedes seleccionar 3 secciones", {
                    autoClose: 2000,
                })
            }
        }
    }

    const selectedSectionsData = availableSections.filter((section) => catalogData.selectedSections.includes(section.id))

    return (
        <div className="space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl sm:text-2xl font-semibold text-white">Catalog Section</h2>
                    <p className="text-white/60 text-sm mt-1">Manage the catalog section on your landing page</p>
                </div>
                {!isEditing && (
                    <Button
                        onClick={handleEdit}
                        className="bg-white/20 hover:bg-white/30 text-white border border-white/20 rounded-xl w-full sm:w-auto"
                    >
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                    </Button>
                )}
            </div>

            <Card className="bg-black/20 border-white/10 p-4 sm:p-6">
                {isEditing ? (
                    <div className="space-y-6">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
                            <h3 className="text-lg font-medium text-white">Edit Catalog Section</h3>
                            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                                <Button
                                    onClick={handleSave}
                                    className="bg-green-500/20 hover:bg-green-500/30 text-green-200 border border-green-500/30 rounded-lg"
                                >
                                    <Save className="w-4 h-4 mr-2" />
                                    Save
                                </Button>
                                <Button
                                    onClick={handleCancel}
                                    className="bg-gray-500/20 hover:bg-gray-500/30 text-gray-200 border border-gray-500/30 rounded-lg"
                                >
                                    <X className="w-4 h-4 mr-2" />
                                    Cancel
                                </Button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <label className="block text-white/80 text-sm font-medium mb-2">Catalog Title</label>
                                <Input
                                    value={editForm.title}
                                    onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                                    className="bg-black/20 border-white/10 text-white placeholder:text-white/40 rounded-xl"
                                    placeholder="Catalog section title"
                                />
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-medium mb-2">Catalog Description</label>
                                <Textarea
                                    value={editForm.description}
                                    onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                    className="bg-black/20 border-white/10 text-white placeholder:text-white/40 rounded-xl min-h-[100px]"
                                    placeholder="Catalog section description"
                                />
                            </div>

                            <div>
                                <label className="block text-white/80 text-sm font-medium mb-3">
                                    Select 3 Sections ({editForm.selectedSections.length}/3 selected)
                                </label>
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                    {availableSections.map((section) => {
                                        const isSelected = editForm.selectedSections.includes(section.id)
                                        return (
                                            <button
                                                key={section.id}
                                                onClick={() => toggleSection(section.id)}
                                                className={`relative p-4 rounded-xl border-2 transition-all text-left ${isSelected
                                                    ? "border-blue-500 bg-blue-500/20"
                                                    : "border-white/10 bg-black/20 hover:border-white/30"
                                                    }`}
                                            >
                                                {isSelected && (
                                                    <div className="absolute top-2 right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                                                        <Check className="w-4 h-4 text-white" />
                                                    </div>
                                                )}
                                                <img
                                                    src={section.imageUrl || "/placeholder.svg"}
                                                    alt={section.title}
                                                    className="w-full h-32 object-cover rounded-lg mb-3"
                                                />
                                                <h4 className="text-white font-semibold text-sm mb-1">{section.title}</h4>
                                                <p className="text-white/60 text-xs line-clamp-2">{section.subtitle}</p>
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div>
                            <h3 className="text-white/80 text-sm font-medium mb-2">Title</h3>
                            <p className="text-white text-lg font-semibold">{catalogData.title}</p>
                        </div>

                        <div>
                            <h3 className="text-white/80 text-sm font-medium mb-2">Description</h3>
                            <p className="text-white/80">{catalogData.description}</p>
                        </div>

                        <div>
                            <h3 className="text-white/80 text-sm font-medium mb-3">Selected Sections (3)</h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                {selectedSectionsData.map((section) => (
                                    <Card key={section.id} className="bg-black/20 border-white/10 p-4">
                                        <img
                                            src={section.imageUrl || "/placeholder.svg"}
                                            alt={section.title}
                                            className="w-full h-32 object-cover rounded-lg mb-3"
                                        />
                                        <h4 className="text-white font-semibold text-sm mb-1">{section.title}</h4>
                                        <p className="text-white/60 text-xs mb-2">{section.subtitle}</p>
                                        <p className="text-white/40 text-xs line-clamp-2">{section.description}</p>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    )
}
