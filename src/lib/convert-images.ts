
interface Base64Image {
  id: string
  w: number
  h: number
  u: string
  p: string // base64 data URL
  e: number
}

export function convertBase64ToDownloadLinks(images: Base64Image[]) {
  images.forEach((img, index) => {
    // Create a link element
    const link = document.createElement("a")
    link.href = img.p
    link.download = `frame-${String(index + 1).padStart(3, "0")}.jpg`

    // Trigger download
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)

    // Add delay to avoid browser blocking multiple downloads
    return new Promise((resolve) => setTimeout(resolve, 100))
  })
}

// Instructions:
// 1. Import your base64 images array
// 2. Call: convertBase64ToDownloadLinks(images)
// 3. Save all downloaded images to /public/frames/
// 4. Use the MotoScroll component with external paths
