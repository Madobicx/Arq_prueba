// src/lib/data.tsx
import React from "react"
import { CatalogItemsWithDotsV3 } from "@/components/ui/catalogItemsWithDots"
import type { CatalogItemWithDotsProps, Hotspot } from "@/components/ui/catalogItemsWithDots"

export interface KitchenData {
  id: string
  title: string
  description: string
  resourcesImagesHeader: string[]
  hotspotsPorImagen: Hotspot[][]
  kitchenItems: CatalogItemWithDotsProps[]
  imageTextBg: {
    id: number
    title: string
    description: string 
    image: string
  }[]
  imageTextSlides: {
    id: number
    image: string
    title: string
    description: string
  }[]
}
export interface DressingData {
  id: string
  title: string
  description: string
  resourcesImagesHeader: string[]
  hotspotsPorImagen: Hotspot[][]
  kitchenItems: CatalogItemWithDotsProps[]
  imageTextBg: {
    id: number
    title: string
    description: string 
    image: string
  }[]
  imageTextSlides: {
    id: number
    image: string
    title: string
    description: string
  }[]
  BgImageText: {
    id: number
    title: string
    description: string
    image: string
  }[]
}

/** ========= Modern kitchen items (se usan en el hotspot y en kitchenItems) ========= */
const modernKitchenItems: CatalogItemWithDotsProps[] = [
  {
    title: "Material Collection",
    description: "Greige Oak, Natural Oak, Brown Oak, and Black Oak options for modern kitchens.",
    resourcesItems: {
      buttons: [
        "/images/Bathroom_material/Button_GreigeOak.webp",
        "/images/Bathroom_material/Button_NatOak.webp",
        "/images/Bathroom_material/Button_BrwnOak.webp",
        "/images/Bathroom_material/Button_BlkOak.webp",
      ],
      labels: ["Greige Oak", "Natural Oak", "Brown Oak", "Black Oak"],
      imagesByButton: [
        ["/images/Bathroom_material/Bathroom_1_GreigeOak.webp", "/images/Bathroom_material/Bathroom_2_GreigeOak.webp"],
        ["/images/Bathroom_material/Bathroom_1_NatOak.webp", "/images/Bathroom_material/Bathroom_2_NatOak.webp"],
        ["/images/Bathroom_material/Bathroom_1_BrwnOak.webp", "/images/Bathroom_material/Bathroom_2_BrwnOak.webp"],
        ["/images/Bathroom_material/Bathroom_1_BlkOak.webp", "/images/Bathroom_material/Bathroom_2_BlkOak.webp"],
      ],
    },
  },
]

/** ===================== KITCHENS ===================== */
export const kitchens: KitchenData[] = [
  // 🔹 MODERN KITCHEN (con el hotspot dinámico que mapea kitchenItems)
  {
    id: "modern",
    title: "Modern Kitchen",
    description: "Minimalist design blending natural materials with modern finishes.",
    resourcesImagesHeader: [
      "/images/kitchen_material/Header01.png",
      "/images/kitchen_material/Header02.png",
      "/images/kitchen_material/Header03.png",
      "/images/kitchen_material/Header04.png",
      "/images/kitchen_material/Header05.png",
      "/images/kitchen_material/Header06.png",
      "/images/kitchen_material/Header07.png",
    ],
    hotspotsPorImagen: [
      [
        {
          x: 35.45,
          y: 47.5,
          content: (
            <>
              {modernKitchenItems.map((item, index) => (
                <CatalogItemsWithDotsV3
                  key={index}
                  title={item.title}
                  description={item.description}
                  resourcesItems={item.resourcesItems}
                  separator={index !== modernKitchenItems.length - 1}
                />
              ))}
            </>
          ),
        },
        { x: 59.8, y: 46.1, content: <b>Wall cabinetry</b> },
        { x: 40.4, y: 72, content: <b>Storage base units</b> },
        { x: 19.8, y: 65, content: <b>Lighting zone</b> },
        { x: 54.2, y: 63, content: <b>Sink area</b> },
        { x: 76.5, y: 56, content: <b>Stove top</b> },
        { x: 55.6, y: 16.5, content: <b>Upper shelves</b> },
      ],
      [
        { x: 19.3, y: 33.2, content: <b>Hotspot image 2</b> },
        { x: 57.5, y: 33.2, content: <b>Hotspot image 2</b> },
        { x: 57.5, y: 53.2, content: <b>Hotspot image 2</b> },
        { x: 66.5, y: 53.2, content: <b>Hotspot image 2</b> },
        { x: 8.4, y: 53.2, content: <b>Hotspot image 2</b> },
        { x: 94.4, y: 53.2, content: <b>Hotspot image 2</b> },
        { x: 40.0, y: 53.2, content: <b>Hotspot image 2</b> },
        { x: 40.0, y: 70.5, content: <b>Hotspot image 2</b> },
      ],
      [
        { x: 33.7, y: 33.8, content: <b>Hotspot image 3</b> },
        { x: 25.2, y: 45.3, content: <b>Hotspot image 3</b> },
        { x: 51.0, y: 32.0, content: <b>Hotspot image 3</b> },
        { x: 56.8, y: 40.0, content: <b>Hotspot image 3</b> },
        { x: 62.5, y: 40.0, content: <b>Hotspot image 3</b> },
        { x: 94.4, y: 55.0, content: <b>Hotspot image 3</b> },
        { x: 45.5, y: 44.0, content: <b>Hotspot image 3</b> },
        { x: 58.4, y: 50.0, content: <b>Hotspot image 3</b> },
        { x: 45.0, y: 5.0, content: <b>Hotspot image 3</b> },
      ],
      [
        { x: 11.8, y: 38.5, content: <b>Hotspot image 4</b> },
        { x: 33.0, y: 82.0, content: <b>Hotspot image 4</b> },
        { x: 50.0, y: 50.0, content: <b>Hotspot image 4</b> },
      ],
      [
        { x: 22.4, y: 40.8, content: <b>Hotspot image 5</b> },
        { x: 9.5, y: 56.0, content: <b>Hotspot image 5</b> },
        { x: 42.0, y: 38.0, content: <b>Hotspot image 5</b> },
        { x: 47.5, y: 50.0, content: <b>Hotspot image 5</b> },
        { x: 52.5, y: 50.0, content: <b>Hotspot image 5</b> },
        { x: 70.0, y: 50.0, content: <b>Hotspot image 5</b> },
        { x: 36.5, y: 50.0, content: <b>Hotspot image 5</b> },
        { x: 23.5, y: 65.0, content: <b>Hotspot image 5</b> },
        { x: 45.0, y: 5.0, content: <b>Hotspot image 5</b> },
      ],
    ],
    kitchenItems: modernKitchenItems,
    imageTextBg: [
      {
        id: 1,
        title: "ACCESORIES",
        description: "HARMONI STYLE accessories are conceived as architectural extensions of the space, where every element follows a logic of order, proportion, and detail. Their design integrates materiality, texture, and light, shaping systems that elevate functionality and define a timeless, refined aesthetic",
        image: "/images/pruebakitchen.jpg",
      },
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/pruebakitchen.jpg",
        title: "VALET DRAWER",
        description: "A system designed to store and showcase personal valuables, combining architectural precision, texture, and functionality. Every detail reflect order, elegance, and explusivity",
      },
      {
        id: 2,
        image: "/images/pruebakitchen.jpg",
        title: "Efficient and Dynamic.",
        description: "Experience a perfect balance of efficiency and dynamics with the latest generation of engines.",
      },
      {
        id: 3,
        image: "/images/pruebakitchen.jpg",
        title: "Innovative Technology.",
        description: "Cutting-edge technology delivers outstanding performance and reliability.",
      },
      {
        id: 4,
        image: "/images/pruebakitchen.jpg",
        title: "Refined Aesthetics.",
        description: "Elegant finishes crafted to elevate every cooking experience.",
      },
    ],
  },

  // 🔹 CLASSIC KITCHEN
  {
    id: "classic",
    title: "Classic Kitchen",
    description: "Timeless craftsmanship with elegant wood details and balanced lighting.",
    resourcesImagesHeader: [
      "/images/kitchen_material/Header04.png",
      "/images/kitchen_material/Header05.png",
    ],
    hotspotsPorImagen: [
      [
        { x: 40, y: 50, content: <b>Marble countertop</b> },
        { x: 60, y: 45, content: <b>Brass fixtures</b> },
      ],
    ],
    kitchenItems: [
      {
        title: "Walnut Cabinetry",
        description: "Rich tones that bring warmth and sophistication to the space.",
        resourcesItems: {
          buttons: [
            "/images/Bathroom_material/Button_BrwnOak.webp",
            "/images/Bathroom_material/Button_NatOak.webp",
          ],
          labels: ["Brown Oak", "Natural Oak"],
          imagesByButton: [
            ["/images/Bathroom_material/Bathroom_1_BrwnOak.webp"],
            ["/images/Bathroom_material/Bathroom_1_NatOak.webp"],
          ],
        },
      },
    ],
    imageTextBg: [
      {
        id: 1,
        title: "ACCESORIES",
        description: "HARMONI STYLE accessories are conceived as architectural extensions of the space, where every element follows a logic of order, proportion, and detail. Their design integrates materiality, texture, and light, shaping systems that elevate functionality and define a timeless, refined aesthetic",
        image: "/images/pruebakitchen.jpg",
      },  
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/D-1.png",
        title: "VALET DRAWER",
        description: "A system designed to store and showcase personal valuables, combining architectural precision, texture, and functionality. Every detail reflect order, elegance, and explusivity",
      },
      {
        id: 2,
        image: "/images/D-2.png",
        title: "Efficient and Dynamic.",
        description: "Experience a perfect balance of efficiency and dynamics with the latest generation of engines.",
      },
      {
        id: 3,
        image: "/images/D-3.png",
        title: "Innovative Technology.",
        description: "Cutting-edge technology delivers outstanding performance and reliability.",
      },
      {
        id: 4,
        image: "/images/D-4.png",
        title: "Refined Aesthetics.",
        description: "Elegant finishes crafted to elevate every cooking experience.",
      },
      {
        id: 5,
        image: "/images/D-5.png",
        title: "Refined Aesthetics.",
        description: "Elegant finishes crafted to elevate every cooking experience.",
      },
      {
        id: 6,
        image: "/images/D-6.png",
        title: "Refined Aesthetics.",
        description: "Elegant finishes crafted to elevate every cooking experience.",
      },
    ],
  },

  // 🔹 CUSTOM KITCHEN
  {
    id: "custom",
    title: "Custom Kitchen",
    description: "Tailor-made kitchen solutions designed for unique lifestyles and spaces.",
    resourcesImagesHeader: [
      "/images/kitchen_material/Header06.png",
      "/images/kitchen_material/Header07.png",
    ],
    hotspotsPorImagen: [
      [
        { x: 30, y: 50, content: <b>Modular storage zone</b> },
        { x: 65, y: 60, content: <b>Custom appliance fit</b> },
      ],
    ],
    kitchenItems: [
      {
        title: "Custom Finishes",
        description: "Select from endless combinations of materials and textures.",
        resourcesItems: {
          buttons: [
            "/images/Bathroom_material/Button_GreigeOak.webp",
            "/images/Bathroom_material/Button_BlkOak.webp",
          ],
          labels: ["Greige Oak", "Black Oak"],
          imagesByButton: [
            ["/images/Bathroom_material/Bathroom_1_GreigeOak.webp"],
            ["/images/Bathroom_material/Bathroom_1_BlkOak.webp"],
          ],
        },
      },
    ],
        imageTextBg: [
      {
        id: 1,
        title: "Sleek Design",
        description: "Clean lines and minimalist aesthetics for a contemporary look.",
        image: "/images/pruebakitchen.jpg",
      },
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/pruebakitchen.jpg",
        title: "Personal Expression",
        description: "Every space is crafted according to the user's personality.",
      },
      {
        id: 2,
        image: "/images/pruebakitchen.jpg",
        title: "Functional Art",
        description: "The union of technology, materials, and craftsmanship.",
      },
    ],
  },
]

// ==================================================
// 🎬 ENTERTAINMENT SECTION
// ==================================================
export const entertainment: KitchenData[] = [
  // 🔹 Modern Entertainment
  {
    id: "modern",
    title: "Modern Entertainment Room",
    description: "A contemporary space integrating technology and comfort for immersive experiences.",
    resourcesImagesHeader: [
      "/images/entertainment/Header01.webp",
      "/images/entertainment/Header02.webp",
    ],
    hotspotsPorImagen: [
      [
        {
          x: 38,
          y: 50,
          content: (
            <>
              <CatalogItemsWithDotsV3
                title="Acoustic Wall Panels"
                description="Absorbs sound and enhances atmosphere."
                resourcesItems={{
                  buttons: ["/images/entertainment/Button_Wood.webp"],
                  labels: ["Walnut Acoustic Panel"],
                  imagesByButton: [["/images/entertainment/Wood1.webp"]],
                }}
                separator={false}
              />
            </>
          ),
        },
      ],
    ],
    kitchenItems: [
      {
        title: "Minimal LED Lighting",
        description: "Linear embedded lighting to enhance textures and depth.",
        resourcesItems: {
          buttons: ["/images/entertainment/Button_Light.webp"],
          labels: ["Warm White"],
          imagesByButton: [["/images/entertainment/Light1.webp"]],
        },
      },
    ],
        imageTextBg: [
      {
        id: 1,
        title: "Sleek Design",
        description: "Clean lines and minimalist aesthetics for a contemporary look.",
        image: "/images/pruebakitchen.jpg",
      },
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/entertainment/Slide1.webp",
        title: "Immersive Sound",
        description: "Modern acoustic architecture designed for home cinema perfection.",
      },
      {
        id: 2,
        image: "/images/entertainment/Slide2.webp",
        title: "Smart Integration",
        description: "Audio, lighting, and control systems seamlessly connected.",
      },
    ],
  },

  // 🔹 Classic Entertainment
  {
    id: "classic",
    title: "Classic Entertainment Room",
    description: "Elegance and comfort merge with warm tones and refined lighting.",
    resourcesImagesHeader: ["/images/entertainment/Header03.webp"],
    hotspotsPorImagen: [
      [{ x: 50, y: 50, content: <b>Wood carved wall panels</b> }],
    ],
    kitchenItems: [
      {
        title: "Velvet Accents",
        description: "Timeless upholstery textures with luxurious feel.",
        resourcesItems: {
          buttons: ["/images/entertainment/Button_Velvet.webp"],
          labels: ["Deep Red Velvet"],
          imagesByButton: [["/images/entertainment/Velvet1.webp"]],
        },
      },
    ],
        imageTextBg: [
      {
        id: 1,
        title: "Sleek Design",
        description: "Clean lines and minimalist aesthetics for a contemporary look.",
        image: "/images/pruebakitchen.jpg",
      },
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/entertainment/Slide3.webp",
        title: "Heritage Aesthetics",
        description: "Classic design reinterpreted with modern technology.",
      },
    ],
  },

  // 🔹 Custom Entertainment
  {
    id: "custom",
    title: "Custom Entertainment Room",
    description: "Tailored for each lifestyle with adaptable materials and audio configurations.",
    resourcesImagesHeader: ["/images/entertainment/Header04.webp"],
    hotspotsPorImagen: [
      [{ x: 45, y: 60, content: <b>Modular acoustic panels</b> }],
    ],
    kitchenItems: [
      {
        title: "Personalized Layout",
        description: "Flexible wall systems and hidden technology integration.",
        resourcesItems: {
          buttons: ["/images/entertainment/Button_Custom.webp"],
          labels: ["Custom Matte Finish"],
          imagesByButton: [["/images/entertainment/Custom1.webp"]],
        },
      },
    ],
        imageTextBg: [
      {
        id: 1,
        title: "Sleek Design",
        description: "Clean lines and minimalist aesthetics for a contemporary look.",
        image: "/images/pruebakitchen.jpg",
      },
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/entertainment/Slide4.webp",
        title: "Your Way to Watch",
        description: "A curated audiovisual experience tailored to your lifestyle.",
      },
    ],
  },
]

// ==================================================
// 🌇 ZENITH SECTION
// ==================================================
export const zenith: KitchenData[] = [
  // 🔹 Modern Zenith
  {
    id: "modern",
    title: "Modern Zenith Lounge",
    description: "A bright and open space combining textures of glass and stone with seamless minimalism.",
    resourcesImagesHeader: ["/images/zenith/Header01.webp"],
    hotspotsPorImagen: [
      [{ x: 40, y: 48, content: <b>Floor-to-ceiling windows</b> }],
    ],
    kitchenItems: [
      {
        title: "Glass & Steel Fusion",
        description: "Reflective materials for contemporary luxury.",
        resourcesItems: {
          buttons: ["/images/zenith/Button_Glass.webp"],
          labels: ["Frosted Glass"],
          imagesByButton: [["/images/zenith/Glass1.webp"]],
        },
      },
    ],
      imageTextBg: [
      {
        id: 1,
        title: "Sleek Design2",
        description: "Clean lines and minimalist aesthetics for a contemporary look.",
        image: "/images/pruebakitchen.jpg",
      },
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/zenith/Slide1.webp",
        title: "Elevated Design",
        description: "Sleek lines and open spaces for visual harmony.",
      },
    ],
  },

  // 🔹 Classic Zenith
  {
    id: "classic",
    title: "Classic Zenith Lounge",
    description: "Timeless symmetry with natural stone and subtle metallic details.",
    resourcesImagesHeader: ["/images/zenith/Header02.webp"],
    hotspotsPorImagen: [
      [{ x: 35, y: 50, content: <b>Marble Centerpiece</b> }],
    ],
    kitchenItems: [
      {
        title: "Stone Elegance",
        description: "Natural marble elements and neutral palettes.",
        resourcesItems: {
          buttons: ["/images/zenith/Button_Stone.webp"],
          labels: ["Carrara Marble"],
          imagesByButton: [["/images/zenith/Stone1.webp"]],
        },
      },
    ],
        imageTextBg: [
      {
        id: 1,
        title: "Sleek Design",
        description: "Clean lines and minimalist aesthetics for a contemporary look.",
        image: "/images/pruebakitchen.jpg",
      },
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/zenith/Slide2.webp",
        title: "Refined Balance",
        description: "A blend of geometry, light, and proportion.",
      },
    ],
  },

  // 🔹 Custom Zenith
  {
    id: "custom",
    title: "Custom Zenith Lounge",
    description: "Tailor-made details and textures for a unique living environment.",
    resourcesImagesHeader: ["/images/zenith/Header03.webp"],
    hotspotsPorImagen: [
      [{ x: 42, y: 52, content: <b>Custom wall cladding</b> }],
    ],
    kitchenItems: [
      {
        title: "Material Selection",
        description: "Mix and match premium materials to achieve a unique aesthetic.",
        resourcesItems: {
          buttons: ["/images/zenith/Button_Custom.webp"],
          labels: ["Polished Stone"],
          imagesByButton: [["/images/zenith/Custom1.webp"]],
        },
      },
    ],
        imageTextBg: [
      {
        id: 1,
        title: "Sleek Design",
        description: "Clean lines and minimalist aesthetics for a contemporary look.",
        image: "/images/pruebakitchen.jpg",
      },
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/zenith/Slide3.webp",
        title: "Unique Expression",
        description: "Every corner crafted with purpose and personality.",
      },
    ],
  },
]

// ==================================================
// 👗 DRESSING SECTION
// ==================================================
export const dressing: DressingData[] = [
  // 🔹 Modern Dressing
  {
    id: "modern",
    title: "Modern Dressing Room",
    description: "Streamlined modular wardrobes with LED illumination and elegant materials.",
    resourcesImagesHeader: ["/images/Dressing/HB_01.jpeg"],
    hotspotsPorImagen: [
      [{ x: 35, y: 55, content: <b>Island with drawers</b> }],
    ],
    kitchenItems: [
      {
        title: "Light Wood & Glass",
        description: "Subtle oak tones with transparent door fronts.",
        resourcesItems: {
          buttons: ["/images/dressing/Button_Oak.webp"],
          labels: ["Light Oak"],
          imagesByButton: [["/images/dressing/Oak1.webp"]],
        },
      },
    ],
        imageTextBg: [
      {
        id: 1,
        title: "Sleek Design",
        description: "Clean lines and minimalist aesthetics for a contemporary look.",
        image: "/images/D-1.png",
      },
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/dressing/Slide1.webp",
        title: "Modern Order",
        description: "Simplicity, balance, and functionality in every detail.",
      },
    ],
    BgImageText: [
      {
        id: 1,
        title: "Sleek Design",
        description: "Clean lines and minimalist aesthetics for a contemporary look.",
        image: "/images/D-1.png",
      }
    ]
  },

  // 🔹 Classic Dressing
  {
    id: "classic",
    title: "Classic Dressing Room",
    description: "Luxurious finishes and warm wood tones with refined lighting.",
    resourcesImagesHeader: [
      "/images/Dresssing/Classic/2_DEF.jpg",
      "/images/Dresssing/Classic/1_DEF.jpg",
      "/images/Dresssing/Classic/new/Classic_dressing_room_4.jpg",
    ],
    hotspotsPorImagen: [
      [{ x: 60, y: 45, content: <b>Classic mirror section</b> }],
    ],
    kitchenItems: [
      {
        title: "Walnut & Gold",
        description: "Classic wood finish with elegant metallic handles.",
        resourcesItems: {
          buttons: ["/images/dressing/Button_Walnut.webp"],
          labels: ["Dark Walnut"],
          imagesByButton: [["/images/dressing/Walnut1.webp"]],
        },
      },
    ],
        imageTextBg: [
      {
        id: 1,
        title: "Sleek Design",
        description: "Clean lines and minimalist aesthetics for a contemporary look. ",
        image: "/images/Dresssing/Classic/new/Classic_dressing_room_5.jpg",

      },
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/Dresssing/Classic/new/Detalle_1.jpg",
        title: "Luxury Redefined",
        description: "Warm ambiance and timeless sophistication.",
      },
            {
        id: 2,
        image: "/images/Dresssing/Classic/new/Detalle_2.jpg",
        title: "Luxury Redefined",
        description: "Warm ambiance and timeless sophistication.",
      },
            {
        id: 3,
        image: "/images/Dresssing/Classic/new/Detalle_3.jpg",
        title: "Luxury Redefined",
        description: "Warm ambiance and timeless sophistication.",
      },
      {
        id: 4,
        image: "/images/Dresssing/Classic/new/18.png",
        title: "Luxury Redefined",
        description: "Warm ambiance and timeless sophistication.",
      },

    ],
        BgImageText: [
      {
        id: 1,
        title: "Discover Harmoni Automation",
        description: "Where Design Meets Technology.",
        image: "/images/Dresssing/Classic/new/17.1.png",
      }
    ]
  },

  // 🔹 Custom Dressing
  {
    id: "custom",
    title: "Custom Dressing Room",
    description: "Designed according to lifestyle and personal aesthetics, maximizing every corner.",
    resourcesImagesHeader: ["/images/dressing/Header03.webp"],
    hotspotsPorImagen: [
      [{ x: 45, y: 60, content: <b>Custom wardrobe configuration</b> }],
    ],
    kitchenItems: [
      {
        title: "Modular Systems",
        description: "Combine drawers, glass doors, and lighting per your preferences.",
        resourcesItems: {
          buttons: ["/images/dressing/Button_Custom.webp"],
          labels: ["Custom Matte Finish"],
          imagesByButton: [["/images/dressing/Custom1.webp"]],
        },
      },
    ],
        imageTextBg: [
      {
        id: 1,
        title: "Sleek Design",
        description: "Clean lines and minimalist aesthetics for a contemporary look.",
        image: "/images/pruebakitchen.jpg",
      },
    ],
    imageTextSlides: [
      {
        id: 1,
        image: "/images/dressing/Slide3.webp",
        title: "Your Personal Space",
        description: "Every module crafted for comfort and practicality.",
      },
    ],
        BgImageText: [
      {
        id: 1,
        title: "Sleek Design",
        description: "Clean lines and minimalist aesthetics for a contemporary look.",
        image: "/images/D-1.png",
      }
    ]
  },
]