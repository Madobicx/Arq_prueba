"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Edit, Save, X, Upload, Eye, EyeOff } from "lucide-react"
import { toast } from "react-toastify"
import { updateCommunitySection, uploadImage } from "@/actions/landingSections"

interface FinalInfoSection {
    id: number;
    imageUrl: string
    title: string
    description: string
    button1Text: string
    button1Enabled: boolean
    button2Text: string
    button2Enabled: boolean
}

interface Props {
    lastSectionInfo: any;
    token: string;
}

export const CommunitySection = ({ lastSectionInfo, token }: Props) => {
    const [isEditing, setIsEditing] = useState(false)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)
    const [uploadingImage, setUploadingImage] = useState(false)
    
    const buttons = JSON?.parse(lastSectionInfo?.community_buttons);

    const [finalInfo, setFinalInfo] = useState<FinalInfoSection>({
        id: lastSectionInfo?.id,
        imageUrl: lastSectionInfo?.community_imageUrl,
        title: lastSectionInfo?.community_title,
        description: lastSectionInfo?.community_description,
        button1Text: buttons.Button1.text,
        button1Enabled: buttons.Button1.status,
        button2Text: buttons.Button2.text,
        button2Enabled: buttons.Button2.status,
    })

    const [editForm, setEditForm] = useState<FinalInfoSection>(finalInfo)

    const handleEdit = () => {
        setIsEditing(true)
        setEditForm({ ...finalInfo })
        setSelectedFile(null)
    }

    const handleSave = async () => {
        try {
            let updatedImageUrl = editForm.imageUrl

            // Upload image if a new file was selected
            if (selectedFile) {
                setUploadingImage(true)
                
                const toastId = toast.info("Uploading image...", {
                    position: "top-right",
                    autoClose: false,
                    hideProgressBar: false,
                    closeOnClick: false,
                    pauseOnHover: false,
                    draggable: false,
                })

                // Create FormData
                const formData = new FormData()
                formData.append('image', selectedFile)
                formData.append('tableName', 'landingLastSections')
                formData.append('columnName', 'community_imageUrl')
                formData.append('recordId', editForm.id.toString())

                // Upload image using your function
                const uploadResponse = await uploadImage(token, formData)

                toast.dismiss(toastId)

                if (!uploadResponse.ok) {
                    throw new Error(uploadResponse.message || 'Failed to upload image')
                }

                updatedImageUrl = uploadResponse.data.url

                // Update editForm with the new URL
                editForm.imageUrl = updatedImageUrl
                
                toast.success("Image uploaded successfully!", {
                    position: "top-right",
                    autoClose: 2000,
                })
            }

            // Update section data
            const data = await updateCommunitySection(token, editForm)
            
            if (data?.ok) {
                setFinalInfo(editForm)
                setIsEditing(false)
                setSelectedFile(null)
                toast.success("Community section updated successfully", {
                    autoClose: 2000,
                })
            } else {
                throw new Error(data?.message || 'Failed to update section')
            }
        } catch (error) {
            console.error('Save error:', error)
            toast.error(
                error instanceof Error 
                    ? error.message 
                    : "Error updating community section",
                {
                    autoClose: 3000,
                }
            )
        } finally {
            setUploadingImage(false)
        }
    }

    const handleCancel = () => {
        setIsEditing(false)
        setEditForm(finalInfo)
        setSelectedFile(null)
    }

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                toast.error('Please select an image file', {
                    position: "top-right",
                    autoClose: 2000,
                })
                return
            }

            // Validate file size (5MB)
            if (file.size > 50 * 1024 * 1024) {
                toast.error('File size must be less than 50MB', {
                    position: "top-right",
                    autoClose: 2000,
                })
                return
            }

            setSelectedFile(file)
            
            // Create preview URL
            const previewUrl = URL.createObjectURL(file)
            setEditForm({ ...editForm, imageUrl: previewUrl })
        }
    }

    return (
        <div className="space-y-4 sm:space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl sm:text-2xl font-semibold text-white">Community Section</h2>
                    <p className="text-white/60 text-sm mt-1">Manage the final community section on your landing page</p>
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
                            <h3 className="text-lg font-medium text-white">Edit Community Section</h3>
                            <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-2">
                                <Button
                                    onClick={handleSave}
                                    disabled={uploadingImage}
                                    className="bg-green-500/20 hover:bg-green-500/30 text-green-200 border border-green-500/30 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <Save className="w-4 h-4 mr-2" />
                                    {uploadingImage ? 'Uploading...' : 'Save'}
                                </Button>
                                <Button
                                    onClick={handleCancel}
                                    disabled={uploadingImage}
                                    className="bg-gray-500/20 hover:bg-gray-500/30 text-gray-200 border border-gray-500/30 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    <X className="w-4 h-4 mr-2" />
                                    Cancel
                                </Button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">Section Image</label>
                                    <div className="space-y-3">
                                        <div className="relative">
                                            <img
                                                src={editForm.imageUrl || "/placeholder.svg"}
                                                alt="Final section"
                                                className="w-full h-48 object-cover rounded-xl border border-white/10"
                                            />
                                            {selectedFile && (
                                                <div className="absolute top-2 right-2 px-2 py-1 bg-green-500/90 text-white text-xs rounded-lg">
                                                    New image selected
                                                </div>
                                            )}
                                        </div>
                                        <div className="flex flex-col space-y-2">
                                            <div className="flex items-center space-x-2">
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageUpload}
                                                    className="hidden"
                                                    id="final-image-upload"
                                                    disabled={uploadingImage}
                                                />
                                                <label
                                                    htmlFor="final-image-upload"
                                                    className={`flex items-center px-4 py-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-200 border border-blue-500/30 rounded-lg cursor-pointer transition-colors text-sm ${
                                                        uploadingImage ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''
                                                    }`}
                                                >
                                                    <Upload className="w-4 h-4 mr-2" />
                                                    {selectedFile ? 'Change Image' : 'Upload New Image'}
                                                </label>
                                            </div>
                                            {selectedFile && (
                                                <div className="space-y-1">
                                                    <p className="text-xs text-white/60 truncate">
                                                        📎 {selectedFile.name}
                                                    </p>
                                                    <p className="text-xs text-yellow-400">
                                                        ⚠️ Image will be uploaded when you click Save
                                                    </p>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">Title</label>
                                    <Input
                                        value={editForm.title}
                                        onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                                        className="bg-black/20 border-white/10 text-white placeholder:text-white/40 rounded-xl"
                                        placeholder="Section title"
                                        disabled={uploadingImage}
                                    />
                                </div>

                                <div>
                                    <label className="block text-white/80 text-sm font-medium mb-2">Description</label>
                                    <Textarea
                                        value={editForm.description}
                                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                                        className="bg-black/20 border-white/10 text-white placeholder:text-white/40 rounded-xl min-h-[120px]"
                                        placeholder="Section description"
                                        disabled={uploadingImage}
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="block text-white/80 text-sm font-medium">Button 1</label>
                                    <Input
                                        value={editForm.button1Text}
                                        onChange={(e) => setEditForm({ ...editForm, button1Text: e.target.value })}
                                        className="bg-black/20 border-white/10 text-white placeholder:text-white/40 rounded-xl"
                                        placeholder="Button 1 text"
                                        disabled={uploadingImage}
                                    />
                                    <div className="flex items-center space-x-3 p-3 bg-black/20 rounded-xl border border-white/10">
                                        <Switch
                                            checked={editForm.button1Enabled}
                                            onCheckedChange={(checked) => setEditForm({ ...editForm, button1Enabled: checked })}
                                            disabled={uploadingImage}
                                        />
                                        <span className="text-white/80 text-sm">
                                            {editForm.button1Enabled ? "Button visible" : "Button hidden"}
                                        </span>
                                        {editForm.button1Enabled ? (
                                            <Eye className="w-4 h-4 text-green-400 ml-auto" />
                                        ) : (
                                            <EyeOff className="w-4 h-4 text-red-400 ml-auto" />
                                        )}
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="block text-white/80 text-sm font-medium">Button 2</label>
                                    <Input
                                        value={editForm.button2Text}
                                        onChange={(e) => setEditForm({ ...editForm, button2Text: e.target.value })}
                                        className="bg-black/20 border-white/10 text-white placeholder:text-white/40 rounded-xl"
                                        placeholder="Button 2 text"
                                        disabled={uploadingImage}
                                    />
                                    <div className="flex items-center space-x-3 p-3 bg-black/20 rounded-xl border border-white/10">
                                        <Switch
                                            checked={editForm.button2Enabled}
                                            onCheckedChange={(checked) => setEditForm({ ...editForm, button2Enabled: checked })}
                                            disabled={uploadingImage}
                                        />
                                        <span className="text-white/80 text-sm">
                                            {editForm.button2Enabled ? "Button visible" : "Button hidden"}
                                        </span>
                                        {editForm.button2Enabled ? (
                                            <Eye className="w-4 h-4 text-green-400 ml-auto" />
                                        ) : (
                                            <EyeOff className="w-4 h-4 text-red-400 ml-auto" />
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-6">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            <div>
                                <h3 className="text-white/80 text-sm font-medium mb-2">Section Image</h3>
                                <img
                                    src={finalInfo.imageUrl || "/placeholder.svg"}
                                    alt="Final section"
                                    className="w-full h-48 object-cover rounded-xl border border-white/10"
                                />
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <h3 className="text-white/80 text-sm font-medium mb-2">Title</h3>
                                    <p className="text-white text-lg font-semibold">{finalInfo.title}</p>
                                </div>

                                <div>
                                    <h3 className="text-white/80 text-sm font-medium mb-2">Description</h3>
                                    <p className="text-white/80">{finalInfo.description}</p>
                                </div>

                                <div>
                                    <h3 className="text-white/80 text-sm font-medium mb-2">Buttons</h3>
                                    <div className="flex flex-wrap gap-3">
                                        {finalInfo.button1Enabled && (
                                            <div className="px-4 py-2 bg-blue-500/20 text-blue-200 border border-blue-500/30 rounded-lg text-sm flex items-center space-x-2">
                                                <span>{finalInfo.button1Text}</span>
                                                <Eye className="w-4 h-4 text-green-400" />
                                            </div>
                                        )}
                                        {finalInfo.button2Enabled && (
                                            <div className="px-4 py-2 bg-purple-500/20 text-purple-200 border border-purple-500/30 rounded-lg text-sm flex items-center space-x-2">
                                                <span>{finalInfo.button2Text}</span>
                                                <Eye className="w-4 h-4 text-green-400" />
                                            </div>
                                        )}
                                        {!finalInfo.button1Enabled && !finalInfo.button2Enabled && (
                                            <p className="text-white/40 text-sm italic">No buttons enabled</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </Card>
        </div>
    )
}