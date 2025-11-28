import Image from "next/image";
import { useState } from "react"
import ConfiguratorModal from "@/components/ui/ConfiguratorModal";
import { KitchenConfigurator } from "@/components/ui/KitchenConfigurator"
import { addSelection } from "@/lib/localStore"
import type { Category, View } from "@/components/ui/KitchenConfigurator"


const cards = [
  { title: "Prueba_1", path: "", img: "/images/kitchen_material/cocina2.jpg", icon: "/images/Logos_material/HB-LOGOS-BLANCO-2.png" },
  { title: "Prueba_2", path: "", img: "/images/kitchen_material/cocina2.jpg", icon: "/images/Logos_material/HB-LOGOS-BLANCO-2.png" },
  { title: "Prueba_3", path: "", img: "/images/kitchen_material/cocina2.jpg", icon: "/images/Logos_material/HB-LOGOS-BLANCO-2.png" },
  { title: "Prueba_4", path: "", img: "/images/kitchen_material/cocina2.jpg", icon: "/images/Logos_material/HB-LOGOS-BLANCO-2.png" },
];

const sampleCategories: Category[] = [
{
  id: "alacena",
  label: "Alacena",
  zIndex: 30,
  defaultOptionId: "alacena-milan",
  options: [
    {
      id: "alacena-azul",
      name: "Azul",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-azul.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-azul.png",
    },
    {
      id: "alacena-bronce-metal",
      name: "Bronce Metal",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-bronce-metal.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-bronce-metal.png",
    },
    {
      id: "alacena-bronceinox-metal",
      name: "Bronce Inox Metal",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-bronceinox-metal.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-bronceinox-metal.png",
    },
    {
      id: "alacena-buxy",
      name: "Buxy",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-buxy.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-buxy.png",
    },
    {
      id: "alacena-concrete",
      name: "Concrete",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-concrete.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-concrete.png",
    },
    {
      id: "alacena-gris-claro-metal",
      name: "Gris Claro Metal",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-gris_claro-metal.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-gris_claro-metal.png",
    },
    {
      id: "alacena-gris-osc-metal",
      name: "Gris Oscuro Metal",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-gris_osc-metal.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-gris_osc-metal.png",
    },
    {
      id: "alacena-milan",
      name: "Milan",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-milan.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-milan.png",
    },
    {
      id: "alacena-rovere",
      name: "Rovere",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-Rovere.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-Rovere.png",
    },
    {
      id: "alacena-sherwood",
      name: "Sherwood",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-sherwood.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-sherwood.png",
    },
    {
      id: "alacena-skov",
      name: "Skov",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-skov.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-skov.png",
    },
    {
      id: "alacena-terracotta",
      name: "Terracotta",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-terracotta.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-terracotta.png",
    },
    {
      id: "alacena-travertino",
      name: "Travertino",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-travertino.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-travertino.png",
    },
    {
      id: "alacena-verde-metal",
      name: "Verde Metal",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-verde-metal.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-verde-metal.png",
    },
    {
      id: "alacena-verde",
      name: "Verde",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-verde.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-verde.png",
    },
    {
      id: "alacena-viones-metal",
      name: "Viones Metal",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-viones-metal.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-viones-metal.png",
    },
    {
      id: "alacena-visone",
      name: "Visone",
      thumbnail: "/images/ImagenesTest/Alacena/Cfr-Alacena-visone.png",
      layer: "/images/ImagenesTest/Alacena/Cfr-Alacena-visone.png",
    },
  ],
},
{
  id: "frentes",
  label: "Frentes",
  zIndex: 35,
  defaultOptionId: "frentes-milan",
  options: [
    {
      id: "frentes-azul",
      name: "Azul",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-azul.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-azul.png",
    },
    {
      id: "frentes-buxy",
      name: "Buxy",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-buxy.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-buxy.png",
    },
    {
      id: "frentes-concrete",
      name: "Concrete",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-concrete.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-concrete.png",
    },
    {
      id: "frentes-grigio-claro",
      name: "Grigio Claro",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-grigio_clro.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-grigio_clro.png",
    },
    {
      id: "frentes-grigio-scuro",
      name: "Grigio Scuro",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-grigio-scuro.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-grigio-scuro.png",
    },
    {
      id: "frentes-metal-bronce-inox",
      name: "Metal Bronce Inox",
      thumbnail:
        "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Bronce_inox.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Bronce_inox.png",
    },
    {
      id: "frentes-metal-bronce",
      name: "Metal Bronce",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Bronce.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Bronce.png",
    },
    {
      id: "frentes-metal-gris-claro",
      name: "Metal Gris Claro",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Gris_Claro.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Gris_Claro.png",
    },
    {
      id: "frentes-metal-gris-oscuro",
      name: "Metal Gris Oscuro",
      thumbnail:
        "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Gris_Oscuro.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Gris_Oscuro.png",
    },
    {
      id: "frentes-metal-verde",
      name: "Metal Verde",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Verde.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Verde.png",
    },
    {
      id: "frentes-metal-visone",
      name: "Metal Visone",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Visone.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-Metal-Visone.png",
    },
    {
      id: "frentes-milan",
      name: "Milan",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-milan.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-milan.png",
    },
    {
      id: "frentes-nero",
      name: "Nero",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-nero.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-nero.png",
    },
    {
      id: "frentes-rovere",
      name: "Rovere",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-rovere.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-rovere.png",
    },
    {
      id: "frentes-sherwood",
      name: "Sherwood",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-sherwood.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-sherwood.png",
    },
    {
      id: "frentes-terracota",
      name: "Terracota",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-terracota.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-terracota.png",
    },
    {
      id: "frentes-verde",
      name: "Verde",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-verde.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-verde.png",
    },
    {
      id: "frentes-visone",
      name: "Visone",
      thumbnail: "/images/ImagenesTest/Frentes/Cfr-frentes-visone.png",
      layer: "/images/ImagenesTest/Frentes/Cfr-frentes-visone.png",
    },
  ],
},
{
  id: "frontal",
  label: "Frontal",
  zIndex: 40,
  defaultOptionId: "frontal-mesa-buxy",
  options: [
    // MESA
    {
      id: "frontal-mesa-buxy",
      name: "Mesa Buxy",
      thumbnail: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-buxy.png",
      layer: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-buxy.png",
    },
    {
      id: "frontal-mesa-concrete",
      name: "Mesa Concrete",
      thumbnail: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-concrete.png",
      layer: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-concrete.png",
    },
    {
      id: "frontal-mesa-corten",
      name: "Mesa Corten",
      thumbnail: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-Corten.png",
      layer: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-Corten.png",
    },
    {
      id: "frontal-mesa-curio",
      name: "Mesa Curio",
      thumbnail: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-curio.png",
      layer: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-curio.png",
    },
    {
      id: "frontal-mesa-fango",
      name: "Mesa Fango",
      thumbnail: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-fango.png",
      layer: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-fango.png",
    },
    {
      id: "frontal-mesa-milan",
      name: "Mesa Milan",
      thumbnail: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-milan.png",
      layer: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-milan.png",
    },
    {
      id: "frontal-mesa-rovere",
      name: "Mesa Rovere",
      thumbnail: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-rovere.png",
      layer: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-rovere.png",
    },
    {
      id: "frontal-mesa-sherwood",
      name: "Mesa Sherwood",
      thumbnail: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-sherwood.png",
      layer: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-sherwood.png",
    },
    {
      id: "frontal-mesa-skov",
      name: "Mesa Skov",
      thumbnail: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-skov.png",
      layer: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-skov.png",
    },
    {
      id: "frontal-mesa-travertino",
      name: "Mesa Travertino",
      thumbnail: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-travertino.png",
      layer: "/images/ImagenesTest/Frontal/Cocina_frontal-mesa-travertino.png",
    },
  ],
}
,
  {
    id: "frontal-meson",
    label: "Frontal Meson",
    zIndex: 10,
    defaultOptionId: "frontal-meson-concrete",
    options: [
         // MESÓN
    {
      id: "frontal-meson-concrete",
      name: "Mesón Concrete",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-concrete.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-concrete.png",
    },
    {
      id: "frontal-meson-calcatta",
      name: "Mesón Calcatta",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-calcatta.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-calcatta.png",
    },
    {
      id: "frontal-meson-corten",
      name: "Mesón Corten",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-corten.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-corten.png",
    },
    {
      id: "frontal-meson-hermitage",
      name: "Mesón Hermitage",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-hermitage.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-hermitage.png",
    },
    {
      id: "frontal-meson-magellano",
      name: "Mesón Magellano",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-magellano.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-magellano.png",
    },
    {
      id: "frontal-meson-milan",
      name: "Mesón Milan",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-milan.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-milan.png",
    },
    {
      id: "frontal-meson-nero",
      name: "Mesón Nero",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-nero.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-nero.png",
    },
    {
      id: "frontal-meson-ocean",
      name: "Mesón Ocean",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-ocean.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-ocean.png",
    },
    {
      id: "frontal-meson-orobico",
      name: "Mesón Orobico",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-orobico.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-orobico.png",
    },
    {
      id: "frontal-meson-palladium",
      name: "Mesón Palladium",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-palladium.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-palladium.png",
    },
    {
      id: "frontal-meson-pietra",
      name: "Mesón Pietra",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-pietra.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-pietra.png",
    },
    {
      id: "frontal-meson-pulpis",
      name: "Mesón Pulpis",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-pulpis.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-pulpis.png",
    },
    {
      id: "frontal-meson-rosso",
      name: "Mesón Rosso",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-rosso.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-rosso.png",
    },
    {
      id: "frontal-meson-royal",
      name: "Mesón Royal",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-Royal.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-Royal.png",
    },
    {
      id: "frontal-meson-sahara",
      name: "Mesón Sahara",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-sahara.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-sahara.png",
    },
    {
      id: "frontal-meson-skov",
      name: "Mesón Skov",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-skov.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-skov.png",
    },
    {
      id: "frontal-meson-statuario",
      name: "Mesón Statuario",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-statuario.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-statuario.png",
    },
    {
      id: "frontal-meson-travertino",
      name: "Mesón Travertino",
      thumbnail: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-travertino.png",
      layer: "/images/ImagenesTest/Frontal_meson/Cocina_frontal-meson-travertino.png",
    },    
  ],
  },
  {
  id: "muro",
  label: "Muro",
  zIndex: 20,
  defaultOptionId: "muro-milan",
  options: [
    {
      id: "muro-buxy",
      name: "Buxy",
      thumbnail: "/images/ImagenesTest/Muro/Cfre-Muro-buxy-1.png",
      layer: "/images/ImagenesTest/Muro/Cfre-Muro-buxy-1.png",
    },
    {
      id: "muro-concrete",
      name: "Concrete",
      thumbnail: "/images/ImagenesTest/Muro/Cfre-Muro-concrete-1.png",
      layer: "/images/ImagenesTest/Muro/Cfre-Muro-concrete-1.png",
    },
    {
      id: "muro-milan",
      name: "Milan",
      thumbnail: "/images/ImagenesTest/Muro/Cfre-Muro-milan-1.png",
      layer: "/images/ImagenesTest/Muro/Cfre-Muro-milan-1.png",
    },
    {
      id: "muro-paladium",
      name: "Paladium",
      thumbnail: "/images/ImagenesTest/Muro/Cfre-Muro-paladium-1.png",
      layer: "/images/ImagenesTest/Muro/Cfre-Muro-paladium-1.png",
    },
    {
      id: "muro-rovere",
      name: "Rovere",
      thumbnail: "/images/ImagenesTest/Muro/Cfre-Muro-rovere-1.png",
      layer: "/images/ImagenesTest/Muro/Cfre-Muro-rovere-1.png",
    },
    {
      id: "muro-sherwood",
      name: "Sherwood",
      thumbnail: "/images/ImagenesTest/Muro/Cfre-Muro-Sherwood-1.png",
      layer: "/images/ImagenesTest/Muro/Cfre-Muro-Sherwood-1.png",
    },
    {
      id: "muro-skov",
      name: "Skov",
      thumbnail: "/images/ImagenesTest/Muro/Cfre-Muro-skov-1.png",
      layer: "/images/ImagenesTest/Muro/Cfre-Muro-skov-1.png",
    },
    {
      id: "muro-travertino",
      name: "Travertino",
      thumbnail: "/images/ImagenesTest/Muro/Cfre-Muro-travertino-1.png",
      layer: "/images/ImagenesTest/Muro/Cfre-Muro-travertino-1.png",
    },
    {
      id: "muro-visone",
      name: "Visone",
      thumbnail: "/images/ImagenesTest/Muro/Cfre-Muro-visone-1.png",
      layer: "/images/ImagenesTest/Muro/Cfre-Muro-visone-1.png",
    },
  ],
},
{
  id: "nicho",
  label: "Nicho",
  zIndex: 25,
  defaultOptionId: "nicho-milan",
  options: [
    {
      id: "nicho-azzurro",
      name: "Azzurro",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-azzurro.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-azzurro.png",
    },
    {
      id: "nicho-bronce-inox",
      name: "Bronce Inox",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-bronce_inox.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-bronce_inox.png",
    },
    {
      id: "nicho-bronce",
      name: "Bronce",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-bronce.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-bronce.png",
    },
    {
      id: "nicho-buxy",
      name: "Buxy",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-buxy.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-buxy.png",
    },
    {
      id: "nicho-concrete",
      name: "Concrete",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-concrete.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-concrete.png",
    },
    {
      id: "nicho-gris-claro-metal",
      name: "Gris Claro Metal",
      thumbnail:
        "/images/ImagenesTest/Nicho/Cfr-Nicho-gris-osc-claro-metal.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-gris-osc-claro-metal.png",
    },
    {
      id: "nicho-gris-osc-metal",
      name: "Gris Oscuro Metal",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-gris-osc-metal.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-gris-osc-metal.png",
    },
    {
      id: "nicho-milan",
      name: "Milan",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-milan.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-milan.png",
    },
    {
      id: "nicho-rovere",
      name: "Rovere",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-Rovere.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-Rovere.png",
    },
    {
      id: "nicho-sherwood",
      name: "Sherwood",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-sherwood.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-sherwood.png",
    },
    {
      id: "nicho-skov",
      name: "Skov",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-skov.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-skov.png",
    },
    {
      id: "nicho-terracotta",
      name: "Terracotta",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-terracotta.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-terracotta.png",
    },
    {
      id: "nicho-travertino",
      name: "Travertino",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-travertino.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-travertino.png",
    },
    {
      id: "nicho-verde-metal",
      name: "Verde Metal",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-verde_metal.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-verde_metal.png",
    },
    {
      id: "nicho-verde",
      name: "Verde",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-verde.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-verde.png",
    },
    {
      id: "nicho-visone-metal",
      name: "Visone Metal",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-Visone-metal.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-Visone-metal.png",
    },
    {
      id: "nicho-visone",
      name: "Visone",
      thumbnail: "/images/ImagenesTest/Nicho/Cfr-Nicho-visone.png",
      layer: "/images/ImagenesTest/Nicho/Cfr-Nicho-visone.png",
    },
  ],
},
{
  id: "piso",
  label: "Piso",
  zIndex: 10,
  defaultOptionId: "piso-milan",
  options: [
    {
      id: "piso-buxy",
      name: "Buxy",
      thumbnail: "/images/ImagenesTest/Piso/Cfrontal_piso-buxy.png",
      layer: "/images/ImagenesTest/Piso/Cfrontal_piso-buxy.png",
    },
    {
      id: "piso-concrete",
      name: "Concrete",
      thumbnail: "/images/ImagenesTest/Piso/Cfrontal_piso-concrete.png",
      layer: "/images/ImagenesTest/Piso/Cfrontal_piso-concrete.png",
    },
    {
      id: "piso-milan",
      name: "Milan",
      thumbnail: "/images/ImagenesTest/Piso/Cfrontal_piso-milan.png",
      layer: "/images/ImagenesTest/Piso/Cfrontal_piso-milan.png",
    },
    {
      id: "piso-paladium",
      name: "Paladium",
      thumbnail: "/images/ImagenesTest/Piso/Cfrontal_piso-paladium.png",
      layer: "/images/ImagenesTest/Piso/Cfrontal_piso-paladium.png",
    },
    {
      id: "piso-skov",
      name: "Skov",
      thumbnail: "/images/ImagenesTest/Piso/Cfrontal_piso-skov.png",
      layer: "/images/ImagenesTest/Piso/Cfrontal_piso-skov.png",
    },
    {
      id: "piso-travertino",
      name: "Travertino",
      thumbnail: "/images/ImagenesTest/Piso/Cfrontal_piso-travertino.png",
      layer: "/images/ImagenesTest/Piso/Cfrontal_piso-travertino.png",
    },
  ],
},


]

const sampleViews: View[] = [
  {
    id: "front",
    label: "Front View",
    base: "/images/ImagenesTest/Cocina_frontal-base-1.jpg",
  },
  {
    id: "island",
    label: "Island View",
    base: "/placeholder.svg?height=800&width=1200",
  },
  {
    id: "side",
    label: "Side View",
    base: "/placeholder.svg?height=800&width=1200",
  },
]

export default function ButtonImage() {

    const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState<string>("")

  const handleOpenConfigurator = (title: string) => {
    setSelectedCard(title)
    setIsModalOpen(true)
  }

  const handleConfirm = (selection: any) => {
    addSelection(selection)
    // Close modal after confirming
    setTimeout(() => {
      setIsModalOpen(false)
    }, 500)
  }
  return (
    <div className="flex flex-col items-center justify-center gap-8 px-4 py-8 sm:py-12 md:py-20 lg:py-24">
      <div className="">
          <h1 className="text-2xl font-semibold text-black/50 ">
            Title_text
          </h1>
        </div>
      <div
        className="
          w-full max-w-[300px] md:max-w-3xl
          grid grid-cols-4 md:grid-cols-4
          gap-2 md:gap-0 lg:gap-6
          justify-items-center items-center
          lg:justify-items-stretch lg:items-stretch
        "
      >

        {cards.map((item) => (
            <button
              key={item.title}
              type="button"
              onClick={() => handleOpenConfigurator(item.title)}
              aria-label={`Open configurator for ${item.title}`}
              className="group relative w-full h-[20vh] md:h-[40vh] lg:h-[48vh] aspect-[2/3] lg:aspect-[9/16] max-w-[120px] md:max-w-[130px] lg:max-w-[220px] md:mx-auto overflow-hidden border border-neutral-200 shadow-md hover:shadow-xl transition-shadow"
            >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
              style={{ backgroundImage: `url(${item.img})` }}
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />

            <div
              className="
                absolute left-1/2 -translate-x-1/2 scale-75 sm:scale-90 md:scale-100
                bottom-[26%] sm:bottom-[24%] md:bottom-[28%] lg:bottom-[30%]
                h-8 w-16 sm:h-9 sm:w-20 md:h-10 md:w-20 lg:h-12 lg:w-24
                transition-transform duration-300 group-hover:-translate-y-4
              "
            >
              <Image src={item.icon} alt={item.icon} fill className="object-contain" />
            </div>

            {/* Título */}
            <div
              className="
                absolute left-1/2 -translate-x-1/2 text-center text-white font-semibold drop-shadow-lg
                bottom-[12%] sm:bottom-[12%] md:bottom-[14%] lg:bottom-[16%]
                transition-transform duration-300 group-hover:-translate-y-4
              "
            >
              <h2 className="leading-tight text-xs sm:text-sm md:text-base lg:text-lg">
                {item.title}
                <br />
                {item.title}
              </h2>
            </div>
          </button>
        ))}
      </div>

       <ConfiguratorModal open={isModalOpen} onOpenChange={setIsModalOpen} title={selectedCard}>
        <KitchenConfigurator
          categories={sampleCategories}
          views={sampleViews}
          initialViewId="front"
          onConfirm={handleConfirm}
          i18n={{
            clear: "Clear",
            confirmSelection: "Confirm Selection",
            changeView: "Change View",
            categories: "Categories",
            searchPlaceholder: "Search materials...",
            savedToast: "Configuration saved locally.",
          }}
        />
      </ConfiguratorModal>
    </div>
  );
}
