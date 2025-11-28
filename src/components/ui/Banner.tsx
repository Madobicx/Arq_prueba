import Image from "next/image"
import { Button } from "@/components/ui/button"

interface Props {
  lastSectionInfo: any
}

export default function Banner({ lastSectionInfo }: Props) {
  const buttons = JSON?.parse(lastSectionInfo?.community_buttons)

  return (
    <div className="relative w-full h-auto min-h-[100svh] overflow-hidden sm:-mt-[30vh] md:-mt-[35vh] lg:-mt-[20vw] xl:-mt-[80vh] mb-16 sm:mb-24 md:mb-32 lg:mb-40 xl:mb-44">
      <div className="flex flex-col lg:grid lg:grid-cols-12 h-full min-h-[100svh]">
        {/* Sección de imagen */}
        <div className="relative w-full h-[40vh] min-h-[280px] xs:h-[42vh] xs:min-h-[300px] sm:h-[45vh] sm:min-h-[350px] md:h-[50vh] md:min-h-[400px] lg:col-span-4 lg:h-full lg:min-h-[100svh] xl:col-span-5">
          <Image
            src={lastSectionInfo?.community_imageUrl || "/placeholder.svg"}
            alt="image"
            fill
            className="object-cover object-center sm:object-cover md:object-cover lg:object-cover"
            priority
          />
          {/* Gradiente */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/30 lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-black/40"></div>
        </div>

        {/* Sección de contenido con liquid glass */}
        <div className="relative w-full flex-1 lg:col-span-8 xl:col-span-7 min-h-[60vh] lg:min-h-[100svh]">
          {/* Fondo glass TRANSPARENTE con blur fuerte */}
          <div className="absolute inset-0 bg-transparent backdrop-blur-3xl"></div>

          {/* Brillo superior sutil */}
          <div className="absolute top-0 left-0 right-0 h-px bg-transparent"></div>

          {/* Contenido */}
          <div className="relative z-10 flex flex-col justify-center items-center h-full px-4 py-8 xs:px-5 xs:py-10 sm:px-6 sm:py-12 md:px-10 md:py-16 lg:px-12 lg:py-20 xl:px-20 xl:py-24 2xl:px-28 2xl:py-32">
            <div className="flex flex-col gap-3 xs:gap-4 sm:gap-5 md:gap-6 lg:gap-7 xl:gap-8 w-full max-w-full sm:max-w-2xl md:max-w-3xl lg:max-w-3xl xl:max-w-4xl 2xl:max-w-5xl">
              {/* Título con glass card */}
              <div className="relative group">
                <div className="absolute -inset-2 bg-gradient-to-r from-white/10 via-white/5 to-transparent rounded-3xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <h1 className="relative text-2xl xs:text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-bold leading-tight text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.9)] break-words">
                  {lastSectionInfo?.community_title}
                </h1>
              </div>

              {/* Descripción con liquid glass card */}
              <div className="relative group">
                {/* Fondo glass TRANSPARENTE con blur */}
                <div className="absolute inset-0 bg-white/8 backdrop-blur-2xl rounded-2xl sm:rounded-3xl border border-white/20 shadow-[0_8px_32px_rgba(0,0,0,0.3)]"></div>

                {/* Brillo interno muy sutil */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/8 via-transparent to-transparent rounded-2xl sm:rounded-3xl opacity-40"></div>

                {/* Borde luminoso en hover */}
                <div className="absolute -inset-[1px] bg-gradient-to-br from-white/25 via-white/10 to-transparent rounded-2xl sm:rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>

                <p className="relative z-10 text-sm xs:text-base sm:text-lg md:text-xl lg:text-xl xl:text-2xl 2xl:text-3xl leading-relaxed text-white/95 text-justify lg:text-left p-4 xs:p-5 sm:p-6 md:p-7 lg:p-7 xl:p-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)] break-words">
                  {lastSectionInfo?.community_description}
                </p>
              </div>

              {/* Botones con liquid glass premium */}
              <div className="flex flex-col xs:flex-row gap-2.5 xs:gap-3 sm:gap-4 md:gap-5 lg:gap-5 xl:gap-6 mt-2 xs:mt-3 sm:mt-4 md:mt-6 lg:mt-6 xl:mt-8">
                {buttons.Button1.status && (
                  <Button
                    className="group relative w-full xs:w-auto xs:flex-1 sm:flex-none px-5 py-2.5 xs:px-6 xs:py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 lg:px-10 lg:py-5 xl:px-12 xl:py-6 text-xs xs:text-sm sm:text-base md:text-lg lg:text-lg xl:text-xl font-semibold rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95
                    bg-white/15 backdrop-blur-2xl border border-white/30 hover:bg-white/25 hover:border-white/40 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.2)] hover:shadow-[0_12px_48px_rgba(255,255,255,0.2),inset_0_1px_0_rgba(255,255,255,0.3)] text-white"
                  >
                    {/* Capa de brillo animado */}
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/25 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out"></span>

                    {/* Brillo superior */}
                    <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/50 to-transparent opacity-70"></span>

                    <span className="relative z-10 drop-shadow-lg whitespace-nowrap overflow-hidden text-ellipsis">
                      {buttons.Button1.text}
                    </span>
                  </Button>
                )}
                {buttons.Button2.status && (
                  <Button
                    className="group relative w-full xs:w-auto xs:flex-1 sm:flex-none px-5 py-2.5 xs:px-6 xs:py-3 sm:px-8 sm:py-4 md:px-10 md:py-5 lg:px-10 lg:py-5 xl:px-12 xl:py-6 text-xs xs:text-sm sm:text-base md:text-lg lg:text-lg xl:text-xl font-semibold rounded-xl sm:rounded-2xl overflow-hidden transition-all duration-500 hover:scale-105 active:scale-95
                    bg-white/10 backdrop-blur-2xl border border-white/25 hover:bg-white/20 hover:border-white/35 shadow-[0_8px_32px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.15)] hover:shadow-[0_12px_48px_rgba(255,255,255,0.15),inset_0_1px_0_rgba(255,255,255,0.25)] text-white"
                  >
                    {/* Capa de brillo animado */}
                    <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-out"></span>

                    {/* Brillo superior */}
                    <span className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-60"></span>

                    <span className="relative z-10 drop-shadow-lg whitespace-nowrap overflow-hidden text-ellipsis">
                      {buttons.Button2.text}
                    </span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
