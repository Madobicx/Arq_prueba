import Image from "next/image"
import { useCart } from "@/context/cartContext"
import { PackagePlus } from "lucide-react";

export default function Mostrador() {
  const { addToCart } = useCart();

  const product = [
    { img: "/images/OutdoorCollection/1_SALA.jpg", text: "Sala Moderna", price: "1000 USD" },
    { img: "/images/OutdoorCollection/2_SALA.jpg", text: "Confort Natural", price: "1000 USD" },
    { img: "/images/OutdoorCollection/3_SALA.jpg", text: "Estilo Minimalista", price: "1000 USD" },
    { img: "/images/OutdoorCollection/4_SALA.jpg", text: "Diseño Premium", price: "1000 USD" },
    { img: "/images/OutdoorCollection/5_MESA_CENTRO.jpg", text: "Mesa Central", price: "1000 USD" },
    { img: "/images/OutdoorCollection/6_MESA_CENTRO.jpg", text: "Ambiente Exterior", price: "1000 USD" },
    { img: "/images/OutdoorCollection/1_SALA.jpg", text: "Relax y Elegancia", price: "1000 USD" },
    { img: "/images/OutdoorCollection/2_SALA.jpg", text: "Texturas Suaves", price: "1000 USD" },
    { img: "/images/OutdoorCollection/3_SALA.jpg", text: "Luz y Espacio", price: "1000 USD" },
    { img: "/images/OutdoorCollection/4_SALA.jpg", text: "Diseño Natural", price: "1000 USD" },
    { img: "/images/OutdoorCollection/5_MESA_CENTRO.jpg", text: "Centro de Reunión", price: "1000 USD" },
    { img: "/images/OutdoorCollection/6_MESA_CENTRO.jpg", text: "Colección Única", price: "1000 USD" },
    { img: "/images/OutdoorCollection/1_SALA.jpg", text: "Comodidad Absoluta", price: "1000 USD" },
    { img: "/images/OutdoorCollection/2_SALA.jpg", text: "Estilo Atemporal", price: "1000 USD" },
    { img: "/images/OutdoorCollection/3_SALA.jpg", text: "Inspiración Natural", price: "1000 USD" },
  ]

  const pares = product.filter((_, index) => index % 2 === 0);
  const impares = product.filter((_, index) => index % 2 !== 0);

  const renderCard = (media: any, id: number) => (
    <div key={id} className="w-full p-3 sm:p-4 md:p-5">
      <div className="relative group w-full h-[40vh] sm:h-[45vh] md:h-[50vh] overflow-hidden rounded-sm">
        <Image src={media.img} alt={media.text} width={1920} height={1080} className="w-full h-full object-cover" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        <div className="absolute inset-0 flex items-end justify-start p-4 sm:p-5 md:p-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-5 group-hover:translate-y-0">
          <div className="flex flex-row justify-between w-full">
            <h2 className="text-white text-lg sm:text-xl md:text-2xl font-light tracking-wide flex flex-col">
              <div>{media.text}</div>
              <div>{media.price}</div>
            </h2>
            <button onClick={() => addToCart(media)}>
              <PackagePlus size={48} className="text-white hover:text-green-400 transition" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section className="w-full grid grid-cols-1 md:grid-cols-2">
      <div className="flex flex-col">{pares.map(renderCard)}</div>
      <div className="flex flex-col">{impares.map(renderCard)}</div>
    </section>
  );
}