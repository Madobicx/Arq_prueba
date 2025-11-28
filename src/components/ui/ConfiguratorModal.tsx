"use client"

import type React from "react"
import { useEffect, useRef } from "react"
import { X } from "lucide-react"

type ConfiguratorModalProps = {
  open: boolean
  onOpenChange(open: boolean): void
  title?: string
  children?: React.ReactNode
}

export default function ConfiguratorModal({ open, onOpenChange, title, children }: ConfiguratorModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const previousFocusRef = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement
      document.body.style.overflow = "hidden"

      setTimeout(() => {
        closeButtonRef.current?.focus()
      }, 100)
    } else {
      document.body.style.overflow = ""
      previousFocusRef.current?.focus()
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onOpenChange(false)
      }
    }

    document.addEventListener("keydown", handleEscape)
    return () => document.removeEventListener("keydown", handleEscape)
  }, [open, onOpenChange])

  useEffect(() => {
    if (!open || !contentRef.current) return

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return

      const focusableElements = contentRef.current?.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      )

      if (!focusableElements || focusableElements.length === 0) return

      const firstElement = focusableElements[0] as HTMLElement
      const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault()
          lastElement.focus()
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault()
          firstElement.focus()
        }
      }
    }

    document.addEventListener("keydown", handleTab)
    return () => document.removeEventListener("keydown", handleTab)
  }, [open])

  if (!open) return null

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) {
      onOpenChange(false)
    }
  }

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? "modal-title" : undefined}
    >
      <div
        ref={contentRef}
        className="bg-white w-full h-full flex flex-col overflow-hidden"
      >
        {/* Header - Más compacto en móvil */}
        <div className="sticky top-0 z-10 bg-neutral-900 border-b border-neutral-700 px-3 py-2 sm:px-4 sm:py-3 md:px-6 md:py-4 flex items-center justify-between">
          <h2 id="modal-title" className="text-sm sm:text-base md:text-lg lg:text-xl font-semibold text-white truncate mr-2">
            {title || "Kitchen Configurator"}
          </h2>
          <button
            ref={closeButtonRef}
            onClick={() => onOpenChange(false)}
            className="p-1.5 sm:p-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 transition-colors focus:outline-none focus:ring-2 focus:ring-white flex-shrink-0"
            aria-label="Close configurator"
          >
            <X className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
          </button>
        </div>

        {/* Content - Ocupa todo el espacio disponible */}
        <div className="flex-1 overflow-hidden">{children}</div>
      </div>
    </div>
  )
}