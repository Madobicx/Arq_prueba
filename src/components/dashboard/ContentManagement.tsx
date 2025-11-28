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
import { updateSections, uploadImage } from "@/actions/landingSections"

type TextPosition = "bottom-right" | "bottom-left" | "top-right" | "top-left"

interface ContentSection {
  id: string
  title: string
  subtitle: string
  description: string
  imageUrl: string
  redirectTo: string
  status: boolean
  textPosition: TextPosition
}

interface Props {
  token: string;
  landingInfo: ContentSection[];
}

export function ContentManagement({ token, landingInfo }: Props) {
  const [sections, setSections] = useState<ContentSection[]>(landingInfo);
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editForm, setEditForm] = useState<ContentSection | null>(null)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadingImage, setUploadingImage] = useState(false)

  const navigationOptions = [
    { value: "kitchens", label: "Kitchens" },
    { value: "dressing-rooms", label: "Dressing Rooms" },
    { value: "entertainment-lounges", label: "Entertainment Lounges" },
    { value: "zenith-home", label: "Zenith Home" },
    { value: "outdoor-collection", label: "Outdoor Collection" },
  ]

  const handleEdit = (section: ContentSection) => {
    setEditingId(section.id)
    setEditForm({ ...section })
    setSelectedFile(null)
  }

  const handleSave = async () => {
    if (!editForm) return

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
        formData.append('tableName', 'landingSections')
        formData.append('columnName', 'imageUrl')
        formData.append('recordId', editForm.id)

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
      const data = await updateSections(token, editForm)
      
      if (data?.ok) {
        toast.success("Section updated successfully.", {
          position: "top-right",
          autoClose: 2000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
        })
        
        setSections(sections.map((section) => 
          section.id === editForm.id ? editForm : section
        ))
      } else {
        throw new Error(data?.message || 'Failed to update section')
      }

      setEditingId(null)
      setEditForm(null)
      setSelectedFile(null)
    } catch (error) {
      console.error('Save error:', error)
      toast.error(
        error instanceof Error 
          ? error.message 
          : "Failed to save changes. Please try again.",
        {
          position: "top-right",
          autoClose: 3000,
        }
      )
    } finally {
      setUploadingImage(false)
    }
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditForm(null)
    setSelectedFile(null)
  }

  const handleToggleEnabled = async (id: string) => {
    const updatedSections = sections.map((section) => 
      section.id === id ? { ...section, status: !section.status } : section
    )
    
    const sectionToUpdate = updatedSections.find(s => s.id === id)
    
    if (sectionToUpdate) {
      try {
        const data = await updateSections(token, sectionToUpdate)
        
        if (data?.ok) {
          setSections(updatedSections)
          toast.success("Visibility updated successfully", {
            autoClose: 2000,
          })
        } else {
          throw new Error('Failed to update visibility')
        }
      } catch (error) {
        toast.error("Failed to update visibility", {
          autoClose: 2000,
        })
      }
    }
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && editForm) {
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
        <h2 className="text-xl sm:text-2xl font-semibold text-white">Landing Page Content</h2>
        <p className="text-white/60 text-sm">Manage your homepage sections and content</p>
      </div>

      <div className="grid gap-4 sm:gap-6">
        {sections.map((section) => (
          <Card key={section.id} className="bg-black/20 border-white/10 p-4 sm:p-6">
            {editingId === section.id && editForm ? (
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-4">
                  <h3 className="text-lg font-medium text-white">Edit Section</h3>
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

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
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
                      <label className="block text-white/80 text-sm font-medium mb-2">Subtitle</label>
                      <Input
                        value={editForm.subtitle}
                        onChange={(e) => setEditForm({ ...editForm, subtitle: e.target.value })}
                        className="bg-black/20 border-white/10 text-white placeholder:text-white/40 rounded-xl"
                        placeholder="Section subtitle"
                        disabled={uploadingImage}
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Description</label>
                      <Textarea
                        value={editForm.description}
                        onChange={(e) => setEditForm({ ...editForm, description: e.target.value })}
                        className="bg-black/20 border-white/10 text-white placeholder:text-white/40 rounded-xl min-h-[100px]"
                        placeholder="Section description"
                        disabled={uploadingImage}
                      />
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Redirect To</label>
                      <select
                        value={editForm.redirectTo}
                        onChange={(e) => setEditForm({ ...editForm, redirectTo: e.target.value })}
                        className="w-full bg-black/20 border border-white/10 text-white rounded-xl px-3 py-2 h-10 disabled:opacity-50 disabled:cursor-not-allowed"
                        disabled={uploadingImage}
                      >
                        {navigationOptions.map((option) => (
                          <option key={option.value} value={option.value}>
                            {option.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-3">Text Position</label>
                      <div className="grid grid-cols-2 gap-2">
                        {(["top-left", "top-right", "bottom-left", "bottom-right"] as TextPosition[]).map(
                          (position) => (
                            <button
                              key={position}
                              onClick={() => setEditForm({ ...editForm, textPosition: position })}
                              disabled={uploadingImage}
                              className={`p-3 rounded-lg border-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed ${
                                editForm.textPosition === position
                                  ? "border-blue-500 bg-blue-500/20 text-blue-200"
                                  : "border-white/10 bg-black/20 text-white/60 hover:border-white/30"
                              }`}
                            >
                              <div className="text-xs font-medium capitalize">{position?.replace("-", " ")}</div>
                            </button>
                          ),
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Visibility</label>
                      <div className="flex items-center space-x-3 p-3 bg-black/20 rounded-xl border border-white/10">
                        <Switch
                          checked={editForm.status}
                          onCheckedChange={(checked) => setEditForm({ ...editForm, status: checked })}
                          disabled={uploadingImage}
                        />
                        <span className="text-white/80 text-sm">
                          {editForm.status ? "Section visible" : "Section hidden"}
                        </span>
                        {editForm.status ? (
                          <Eye className="w-4 h-4 text-green-400 ml-auto" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-red-400 ml-auto" />
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-white/80 text-sm font-medium mb-2">Section Image</label>
                      <div className="space-y-3">
                        <div className="relative">
                          <img
                            src={editForm.imageUrl || "/placeholder.svg"}
                            alt={editForm.title}
                            className="w-full h-32 sm:h-48 object-cover rounded-xl border border-white/10 flex-shrink-0"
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
                              id={`image-upload-${section.id}`}
                              disabled={uploadingImage}
                            />
                            <label
                              htmlFor={`image-upload-${section.id}`}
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
                </div>
              </div>
            ) : (
              <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
                <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 lg:space-x-6 flex-1">
                  <img
                    src={section.imageUrl || "/placeholder.svg"}
                    alt={section.title}
                    className="w-full sm:w-32 h-24 sm:h-24 object-cover rounded-xl border border-white/10 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-3 mb-2">
                      <h3 className="text-lg sm:text-xl font-semibold text-white truncate">{section.title}</h3>
                      <div className="flex items-center space-x-2">
                        {section.status ? (
                          <Eye className="w-4 h-4 text-green-400" />
                        ) : (
                          <EyeOff className="w-4 h-4 text-red-400" />
                        )}
                      </div>
                    </div>
                    <p className="text-white/80 font-medium mb-1 text-sm sm:text-base">{section.subtitle}</p>
                    <p className="text-white/60 text-xs sm:text-sm mb-3 line-clamp-2">{section.description}</p>
                    <div className="flex flex-col sm:flex-row sm:items-center space-y-1 sm:space-y-0 sm:space-x-4 text-xs sm:text-sm">
                      <span className="text-white/40">Redirects to:</span>
                      <span className="px-2 py-1 bg-blue-500/20 text-blue-200 border border-blue-500/30 rounded-lg text-xs inline-block">
                        {navigationOptions.find((opt) => opt.value === section.redirectTo)?.label}
                      </span>
                      <span className="text-white/40">Position:</span>
                      <span className="px-2 py-1 bg-purple-500/20 text-purple-200 border border-purple-500/30 rounded-lg text-xs inline-block capitalize">
                        {section.textPosition?.replace("-", " ")}
                      </span>
                    </div>
                  </div>
                </div>
                <Button
                  onClick={() => handleEdit(section)}
                  className="bg-white/20 hover:bg-white/30 text-white border border-white/20 rounded-lg w-full sm:w-auto lg:w-auto"
                >
                  <Edit className="w-4 h-4 mr-2" />
                  Edit
                </Button>
              </div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}