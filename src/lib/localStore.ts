export type ConfirmedSelection = {
  activeView: { id: string; label: string }
  items: Array<{
    categoryId: string
    categoryLabel: string
    optionId: string
    optionName: string
  }>
  createdAt: string
}

const STORAGE_KEY = "kitchenSelections"

export function getSelections(): ConfirmedSelection[] {
  if (typeof window === "undefined") return []
  try {
    const data = localStorage.getItem(STORAGE_KEY)
    return data ? JSON.parse(data) : []
  } catch (error) {
    console.error("[v0] Failed to read selections from localStorage:", error)
    return []
  }
}

export function addSelection(selection: ConfirmedSelection): void {
  if (typeof window === "undefined") return
  try {
    const current = getSelections()
    current.push(selection)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(current))
  } catch (error) {
    console.error("[v0] Failed to save selection to localStorage:", error)
  }
}

export function clearSelections(): void {
  if (typeof window === "undefined") return
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch (error) {
    console.error("[v0] Failed to clear selections from localStorage:", error)
  }
}
