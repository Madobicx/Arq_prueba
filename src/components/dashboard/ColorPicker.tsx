"use client"

import type React from "react"

import { useState, useRef, useEffect, useCallback } from "react"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Save } from "lucide-react"

interface ColorPickerProps {
  color: string
  onChange: (color: string) => void
  onSave?: () => void
}

export function ColorPicker({ color, onChange, onSave }: ColorPickerProps) {
  const [hue, setHue] = useState(0)
  const [saturation, setSaturation] = useState(100)
  const [lightness, setLightness] = useState(50)
  const [isDragging, setIsDragging] = useState(false)
  const [dragType, setDragType] = useState<"saturation" | "hue" | null>(null)
  const [isInternalUpdate, setIsInternalUpdate] = useState(false)
  const [hexInput, setHexInput] = useState(color)

  const saturationRef = useRef<HTMLDivElement>(null)
  const hueRef = useRef<HTMLDivElement>(null)

  const hslToHex = useCallback((h: number, s: number, l: number) => {
    l /= 100
    const a = (s * Math.min(l, 1 - l)) / 100
    const f = (n: number) => {
      const k = (n + h / 30) % 12
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)
      return Math.round(255 * color)
        .toString(16)
        .padStart(2, "0")
    }
    return `#${f(0)}${f(8)}${f(4)}`
  }, [])

  // Convert Hex to HSL
  const hexToHsl = useCallback((hex: string) => {
    const r = Number.parseInt(hex.slice(1, 3), 16) / 255
    const g = Number.parseInt(hex.slice(3, 5), 16) / 255
    const b = Number.parseInt(hex.slice(5, 7), 16) / 255

    const max = Math.max(r, g, b)
    const min = Math.min(r, g, b)
    let h = 0,
      s = 0,
      l = (max + min) / 2

    if (max !== min) {
      const d = max - min
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min)
      switch (max) {
        case r:
          h = (g - b) / d + (g < b ? 6 : 0)
          break
        case g:
          h = (b - r) / d + 2
          break
        case b:
          h = (r - g) / d + 4
          break
      }
      h /= 6
    }

    return [h * 360, s * 100, l * 100]
  }, [])

  useEffect(() => {
    if (color && /^#[0-9A-F]{6}$/i.test(color) && !isInternalUpdate) {
      const [h, s, l] = hexToHsl(color)
      setHue(h)
      setSaturation(s)
      setLightness(l)
      setHexInput(color)
    }
    setIsInternalUpdate(false)
  }, [color, hexToHsl, isInternalUpdate])

  useEffect(() => {
    const newColor = hslToHex(hue, saturation, lightness)
    if (newColor !== color) {
      setIsInternalUpdate(true)
      setHexInput(newColor)
      onChange(newColor)
    }
  }, [hue, saturation, lightness, color, onChange, hslToHex])

  const handleSaturationMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragType("saturation")
    handleSaturationMove(e)
  }

  const handleHueMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true)
    setDragType("hue")
    handleHueMove(e)
  }

  const handleSaturationMove = useCallback((e: React.MouseEvent | MouseEvent) => {
    if (!saturationRef.current) return

    const rect = saturationRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left))
    const y = Math.max(0, Math.min(rect.height, e.clientY - rect.top))

    // x-axis: saturation (0-100%)
    const newSaturation = (x / rect.width) * 100

    // y-axis: lightness (50% in middle for pure colors, 100% at top for white, 0% at bottom for black)
    const yPercent = y / rect.height
    const newLightness = 100 - yPercent * 100

    setSaturation(newSaturation)
    setLightness(newLightness)
  }, [])

  const handleHueMove = useCallback((e: React.MouseEvent | MouseEvent) => {
    if (!hueRef.current) return

    const rect = hueRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(rect.width, e.clientX - rect.left))
    const newHue = (x / rect.width) * 360

    setHue(newHue)
  }, [])

  const handleHexInputChange = (value: string) => {
    setHexInput(value)
    if (/^#[0-9A-F]{6}$/i.test(value)) {
      const [h, s, l] = hexToHsl(value)
      setHue(h)
      setSaturation(s)
      setLightness(l)
      onChange(value)
    }
  }

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return

      if (dragType === "saturation") {
        handleSaturationMove(e)
      } else if (dragType === "hue") {
        handleHueMove(e)
      }
    }

    const handleMouseUp = () => {
      setIsDragging(false)
      setDragType(null)
    }

    if (isDragging) {
      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    return () => {
      document.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, dragType, handleSaturationMove, handleHueMove])

  const isValidHex = (hex: string) => /^#[0-9A-F]{6}$/i.test(hex)

  return (
    <Card className="bg-black/20 border-white/10 p-4 space-y-4">
      <div className="space-y-2">
        <label className="text-white/80 text-sm font-medium">Hex Color</label>
        <div className="flex items-center gap-2">
          <Input
            value={hexInput}
            onChange={(e) => handleHexInputChange(e.target.value.toUpperCase())}
            placeholder="#000000"
            className="bg-black/30 border-white/10 text-white placeholder:text-white/40 rounded-lg font-mono flex-1"
            maxLength={7}
          />
          <div
            className="w-12 h-10 rounded-lg border-2 border-white/20 flex-shrink-0"
            style={{ backgroundColor: color }}
          />
        </div>
        {hexInput && !isValidHex(hexInput) && (
          <p className="text-red-400 text-xs">Please enter a valid hex color (e.g., #FF5733)</p>
        )}
      </div>

      <div
        ref={saturationRef}
        className="relative w-full h-48 sm:h-64 rounded-lg cursor-crosshair select-none"
        style={{
          backgroundImage: `
            linear-gradient(to top, #000, transparent),
            linear-gradient(to right, #fff, hsl(${hue}, 100%, 50%))
          `,
        }}
        onMouseDown={handleSaturationMouseDown}
      >
        <div
          className="absolute w-4 h-4 border-2 border-white rounded-full shadow-lg pointer-events-none transform -translate-x-1/2 -translate-y-1/2"
          style={{
            left: `${saturation}%`,
            top: `${100 - lightness}%`,
            backgroundColor: hslToHex(hue, saturation, lightness),
          }}
        />
      </div>

      <div
        ref={hueRef}
        className="relative w-full h-6 rounded-lg cursor-pointer select-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ff0000 0%, #ffff00 17%, #00ff00 33%, #00ffff 50%, #0000ff 67%, #ff00ff 83%, #ff0000 100%)",
        }}
        onMouseDown={handleHueMouseDown}
      >
        <div
          className="absolute w-4 h-6 bg-white border-2 border-gray-300 rounded-sm shadow-lg pointer-events-none transform -translate-x-1/2"
          style={{ left: `${(hue / 360) * 100}%` }}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
        <div>
          <p className="text-white/60 mb-1">RGB</p>
          <p className="text-white font-mono text-xs">
            {Number.parseInt(color.slice(1, 3), 16)}, {Number.parseInt(color.slice(3, 5), 16)},{" "}
            {Number.parseInt(color.slice(5, 7), 16)}
          </p>
        </div>
        <div>
          <p className="text-white/60 mb-1">HSL</p>
          <p className="text-white font-mono text-xs">
            {Math.round(hue)}°, {Math.round(saturation)}%, {Math.round(lightness)}%
          </p>
        </div>
        <div>
          <p className="text-white/60 mb-1">Preview</p>
          <div className="w-full h-8 rounded border border-white/20" style={{ backgroundColor: color }} />
        </div>
      </div>

      {onSave && (
        <Button
          onClick={onSave}
          className="w-full bg-green-500/20 hover:bg-green-500/30 text-green-200 border border-green-500/30 rounded-xl"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Color
        </Button>
      )}
    </Card>
  )
}
