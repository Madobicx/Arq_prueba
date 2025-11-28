"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Palette, Copy, Check, RotateCcw, Shuffle } from "lucide-react"
import { toast } from "react-toastify"
import { updateFooterColor } from "@/actions/landingSections"
import { ColorPicker } from "./ColorPicker"
import { FooterPreview } from "@/app/[locale]/dashboard/ui/FooterPreview"

interface Props {
  token: string;
  lastSectionInfo: any;
}

export function ThemeManagement({ token, lastSectionInfo }: Props) {
  const [tempColor, setTempColor] = useState(lastSectionInfo?.footerColor)
  const [copied, setCopied] = useState(false)

  const generateRandomColor = () => {
    const randomColor =
      "#" +
      Math.floor(Math.random() * 16777215)
        .toString(16)
        .padStart(6, "0")
    setTempColor(randomColor)
    toast.success("Color aleatorio generado", {
      autoClose: 2000,
    })
  }

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
      toast.success("Color copiado al portapapeles", {
        autoClose: 2000,
      })
    } catch (err) {
      console.error("Failed to copy: ", err)
      toast.error("Error al copiar el color", {
        autoClose: 2000,
      })
    }
  }

  const resetToDefault = () => {
    setTempColor(lastSectionInfo?.footerColor)
    toast.success("Color restaurado al predeterminado", {
      autoClose: 2000,
    })
  }

  const handleSaveColor = async () => {
    const data = await updateFooterColor(token, tempColor, lastSectionInfo.id);
    if (data?.ok) {
      setTempColor(tempColor)
      toast.success("Color saved succesfully", {
        autoClose: 2000,
      })
    } else {
      toast.error("Error updating color", {
        autoClose: 2000,
      })
    }
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-col gap-4">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-white">Theme Settings</h2>
          <p className="text-white/60 text-sm mt-1">Customize your website's appearance</p>
        </div>
        <div className="flex flex-col xs:flex-row gap-2 w-full xs:w-auto">
          <Button
            onClick={generateRandomColor}
            className="bg-purple-500/20 hover:bg-purple-500/30 text-purple-200 border border-purple-500/30 rounded-xl flex-1 xs:flex-none"
          >
            <Shuffle className="w-4 h-4 mr-2" />
            Random Color
          </Button>
          <Button
            onClick={resetToDefault}
            className="bg-gray-500/20 hover:bg-gray-500/30 text-gray-200 border border-gray-500/30 rounded-xl flex-1 xs:flex-none"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset
          </Button>
        </div>
      </div>

      <Card className="bg-black/20 border-white/10 p-4 sm:p-6">
        <div className="flex items-center space-x-3 mb-6">
          <Palette className="w-6 h-6 text-white/80" />
          <h3 className="text-lg sm:text-xl font-medium text-white">Footer Color</h3>
        </div>

        <div className="mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl border-2 border-white/20 shadow-lg flex-shrink-0"
              style={{ backgroundColor: tempColor }}
            />
            <div className="flex-1">
              <p className="text-white/80 text-sm mb-2">Current Footer Color</p>
              <div className="flex flex-col sm:flex-row sm:items-center space-y-2 sm:space-y-0 sm:space-x-2">
                <code className="bg-black/30 px-3 py-2 rounded-lg text-white font-mono text-sm">
                  {tempColor.toUpperCase()}
                </code>
                <Button
                  size="sm"
                  onClick={() => copyToClipboard(tempColor)}
                  className="bg-white/10 hover:bg-white/20 text-white border border-white/10 rounded-lg h-8 w-full sm:w-auto"
                >
                  {copied ? <Check className="w-3 h-3 mr-1" /> : <Copy className="w-3 h-3 mr-1" />}
                  {copied ? "Copied!" : "Copy"}
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h4 className="text-white/80 font-medium mb-3">Color Picker</h4>
          <ColorPicker color={tempColor} onChange={setTempColor} onSave={handleSaveColor} />
        </div>

        <div>
          <h4 className="text-white/80 font-medium mb-3">Footer Preview</h4>
          <div className="bg-black/30 rounded-xl overflow-hidden border border-white/10">
            <FooterPreview gradientColor={tempColor} />
          </div>
        </div>
      </Card>

      <Card className="bg-black/20 border-white/10 p-4 sm:p-6">
        <h4 className="text-white/80 font-medium mb-3">Color Information</h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
          <div>
            <p className="text-white/60 mb-1">Hex Code</p>
            <p className="text-white font-mono">{tempColor.toUpperCase()}</p>
          </div>
          <div>
            <p className="text-white/60 mb-1">RGB</p>
            <p className="text-white font-mono text-xs sm:text-sm">
              {Number.parseInt(tempColor.slice(1, 3), 16)}, {Number.parseInt(tempColor.slice(3, 5), 16)},{" "}
              {Number.parseInt(tempColor.slice(5, 7), 16)}
            </p>
          </div>
          <div>
            <p className="text-white/60 mb-1">Brightness</p>
            <p className="text-white">
              {(() => {
                const r = Number.parseInt(tempColor.slice(1, 3), 16)
                const g = Number.parseInt(tempColor.slice(3, 5), 16)
                const b = Number.parseInt(tempColor.slice(5, 7), 16)
                const brightness = (r * 299 + g * 587 + b * 114) / 1000
                return brightness > 128 ? "Light" : "Dark"
              })()}
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}
