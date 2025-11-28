export type Dot = {
  id: string
  x: number // percentage (0-100)
  y: number // percentage (0-100)
  name: string // Added name field for dot labels
  status: string
}

export type ColorVariant = {
  id: string
  name: string
  colorImage: string // URL of the color swatch image
}

export type ProductImage = {
  id: string
  carouselPosition: number // Which position in the carousel (1, 2, 3, etc.)
  colorVariantId: string // Which color this image belongs to
  imageUrl: string // The actual product image URL
}

export type DotProduct = {
  dotId: string
  productName: string
  carouselCount: number // N - number of carousel positions
  colorVariants: ColorVariant[] // Y - array of color variants
  images: ProductImage[] // N×Y images total
}

export type CatalogData = {
  catalogImageUrl: string
  dots: Dot[]
  products: DotProduct[]
}
