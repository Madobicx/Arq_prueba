"use client";
import Image from "next/image";
import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion"

const VIDEO_URL = "/images/pruebavideo.mp4";

export function ContenidoVideo() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoOffset, setVideoOffset] = useState(0); 
  const [viewportWidth, setViewportWidth] = useState(0);
  const [isLandscape, setIsLandscape] = useState(false);

  useEffect(() => {
    setViewportWidth(window.innerWidth);
    setIsLandscape(window.innerHeight < window.innerWidth && window.innerWidth < 1024);
    
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
      setIsLandscape(window.innerHeight < window.innerWidth && window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = (): void => {
      const hasOpenModal = document.querySelector('[data-state="open"]')
      if (hasOpenModal) return
      
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight

      const isVisible = rect.top < windowHeight && rect.bottom > 0

      if (isVisible) {
        const scrollProgress = Math.min(
          Math.max((windowHeight - rect.top) / (rect.height + windowHeight), 0),
          1
        )
        setVideoOffset(scrollProgress * -950)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    const video = sectionRef.current?.querySelector("video");
    if (!video) return;

    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, []);

  const handleTogglePlay = () => {
    const video = sectionRef.current?.querySelector("video") as HTMLVideoElement;
    if (!video) return;

    if (playing) {
      video.pause();
    } else {
      video.play().catch((error) => {
        console.error("Error reproduciendo video:", error);
      });
    }
  };

  return (
    <div
      ref={sectionRef}
      // className={`relative flex flex-col items-center pt-10 sm:pt-32 sm:pb-52 mb-32 md:mb-0 w-full h-auto overflow-hidden border-4 border-pink-600 ${ h-[240vw] sm:h-[230vw] md:h-[210vw] lg:h-[160vw] xl:h-[120vw]
      className={`relative flex flex-col items-center w-full  overflow-hidden pb-40`}
    >
      {/* <div className={`relative grid grid-rows-3 w-full lg:pt-[12vh] xl:pt-48 ${isLandscape ? 'landscape:grid-rows-1 landscape:grid-cols-2 landscape:gap-6' : ''}`}> */}
      <div className={`relative flex flex-col w-full`}>

        <div className="flex justify-center items-start">
        <motion.div 
        initial = {{opacity: 0, y: 60, zIndex: -2}}
        whileInView={{ opacity: 1, y: 2 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="flex justify-center items-end"
        >
        <div className="w-full flex justify-center items-start -mb-[4.7vw] md:-mb-[4.5vw] lg:-mb-[4.7vw] xl:-mb-[5vw]">
          <h1 className="font-spacesuperstars text-[10vw] text-black/20 m-0 p-0">ELEVREL</h1>
        </div>
        </motion.div>
        </div>
        <motion.div
        initial = {{opacity: 0}}
        whileInView={{opacity: 1}}
        viewport={{ once: true }}
        transition={{duration: 1.2}}
        className="absolute -z-30 bg-gradient-to-b from-white to-neutral-300  w-full h-[45vw] xl:h-[35vw]"/>
        {/* Imagen inicial del componente */}
        <div className={`flex flex-col gap-16 sm:gap-28 justify-center w-full h-auto px-[2rem] sm:px-[3rem] md:px-[4.2rem] lg:px-[5.4rem] xl:px-[11.3rem] ${isLandscape ? 'landscape:col-span-1' : ''}`}>
          <div className="w-full flex justify-center items-center">
            <Image
              src="/images/kitchen_material/Header03.png"
              alt="Video Placeholder"
              width={1920}
              height={300}
              className={`w-[85vw] sm:h-[40vh] md:h-[50vw] sm:w-[80vw] md:w-[80vw] xl:w-[85vw] lg:h-[50vw] xl:h-[40vw] object-cover rounded-xl`}
            />
          </div>
          <div className=" md:px-0 lg:px-1 xl:px-[0vw]">
          <div className="flex justify-center items-start md:w-[40vw] lg:w-[55%] xl:w-[60%]">
            <p className="text-black text-sm sm:text-lg md:text-[1rem]/6 lg:text-[1rem]/8 xl:text-[2rem]/10 text-justify">
              Elevrel is a wardrobe line that transforms open spaces, combining elegance, fluidity, and modernity. Its modular design allows for open lines without
              visible structures, creating a harmonious and airy environment. The surfaces feacture melamine textures in multiple tones, while integrated lighting
              linies highlight the architecture of the space and the detail of the finishes.
              Every element of Elevrel is designed to offer maximum functionality without sacrificing style, creating sophisticated, dynamicm, and personalized spaces,
              aligned with the philosophy of exclusivity and design of Harmony Builder.       
            </p>
          </div>
          </div>
        <div className="flex justify-start lg:justify-center items-center -ml-20 sm:-ml-10 md:ml-0 w-full lg:mt-0 ">
            <div className="flex justify-center items-center  md:ml-0 lg:ml-0 w-[80vw] md:w-[60vw] lg:w-[65vw] xl:w-[55vw]">
              <Image
                src="/images/kitchen_material/Header04.png"
                alt="Imagen secundaria"
                width={1920}
                height={1080}
                className="rounded-xl"
              />
          </div>
      </div>
        </div>
        {/* <div className={`flex flex-col items-center sm:items-start sm:justify-center gap-10 -mt-20 md:mt-0 sm:gap-8 lg:gap-14 w-full md:w-[50vw] lg:w-[60vw] px-10 md:px-2 md:pr-[15vw] lg:pl-36 lg:pr-20 xl:pl-64 xl:pr-0 h-[53vh] ${
          isLandscape ? 'landscape:mt-0 landscape:px-6 landscape:gap-4 landscape:h-auto landscape:w-full landscape:col-span-1' : ''
        }`}>
          <h1 className="text-3xl md:text-4xl"></h1>
          <p className={`text-sm sm:text-lg md:text-base lg:text-xl text-justify ${
            isLandscape ? 'landscape:text-sm landscape:leading-relaxed' : ''
          }`}>
            ELARA was born from the union of architecture, interior design, and automation—crafted to transform every kitchen into a sensory and intelligent experience. Each line, texture, and material has been meticulously selected to embody elegance, functionality, and a contemporary aesthetic that transcends time. Through seamless smart integration, every space becomes a living environment where technology and design converge to deliver comfort, precision, and a new standard of sophistication.
          </p>
        </div> */}
      </div>

      {/* Video con animación de subida */}
      <div
        ref={videoRef}
        className={`absolute flex justify-center items-center bottom-0 -z-10 md:z-0 top-1/2 md:top-3/4 right-0 md:right-[0%] lg:right-[4%] h-[50vh] md:h-[60vh] lg:h-[100vw] sm:mt-8 transition-transform duration-100 ease-out`}
        style={{
          transform: `translateY(${viewportWidth > 1280
            ? videoOffset * 2.7
            : viewportWidth > 1023
              ? videoOffset * 1.8 
              : viewportWidth > 767 ?
               -630
              : viewportWidth > 640 ?
                250
              : 140
          }px)`,
        }}
      >
        <div className="relative w-[50vw] h-[30vh] sm:w-[50vw] sm:h-[50vh] lg:w-[40vw] lg:h-[50rem] xl:w-[30vw] md:w-[48vw] md:h-[70vw] rounded-l-xl md:rounded-xl shadow-lg overflow-hidden bg-black">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source src={VIDEO_URL} type="video/mp4" />
            <source src="/videos/sample-video.webm" type="video/webm" />
            Tu navegador no soporta la reproducción de video.
          </video>

          <div className="absolute bottom-4 right-4">
            <button
              onClick={handleTogglePlay}
              className="bg-white bg-opacity-80 rounded-full p-3 shadow-lg hover:bg-opacity-100 transition-all duration-200 hover:scale-110"
            >
              {playing ? (
                <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <polygon points="6,4 20,12 6,20" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>


{/* 
      <div className={`absolute md:hidden w-[50vw] h-[40vh] bottom-0 right-0 rounded-l-xl shadow-lg overflow-hidden bg-black ${
        isLandscape ? 'landscape:hidden' : ''
      }`}>
        <video
          className="w-full h-full object-cover"
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
        >
          <source src={VIDEO_URL} type="video/mp4" />
          <source src="/videos/sample-video.webm" type="video/webm" />
          Tu navegador no soporta la reproducción de video.
        </video>

        <div className="absolute bottom-4 right-4">
          <button
            onClick={handleTogglePlay}
            className="bg-white bg-opacity-80 rounded-full p-3 shadow-lg hover:bg-opacity-100 transition-all duration-200 hover:scale-110"
          >
            {playing ? (
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                <polygon points="6,4 20,12 6,20" />
              </svg>
            )}
          </button>
        </div>
      </div> */}
      {/* <div className={`pb-20 absolute bottom-[18%] left-0 md:relative rounded-r-xl md:rounded-xl z-[-99] overflow-hidden w-[70%] h-[20%] md:h-auto md:w-[60%] lg:w-[50%] aspect-[16/9] mx-auto -mt-20 lg:-mt-38 ${
        isLandscape ? 'landscape:hidden' : ''
      }`}>
        <Image
          src="/images/kitchen_material/Header04.png"
          alt="Imagen secundaria"
          fill
          className="object-cover rounded-r-xl md:rounded-xl"
        />
      </div> */}
      {/* <div className={`md:hidden h-[40vh] ${isLandscape ? 'landscape:hidden' : ''}`}></div> */}
    </div>
  );
}

export function ContenidoVideoInvertido() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [videoOffset, setVideoOffset] = useState(0); 
  const [viewportWidth, setViewportWidth] = useState(0);
  const [isLandscape, setIsLandscape] = useState(false);

  useEffect(() => {
    setViewportWidth(window.innerWidth);
    setIsLandscape(window.innerHeight < window.innerWidth && window.innerWidth < 1024);
    
    const handleResize = () => {
      setViewportWidth(window.innerWidth);
      setIsLandscape(window.innerHeight < window.innerWidth && window.innerWidth < 1024);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = (): void => {
      const hasOpenModal = document.querySelector('[data-state="open"]')
      if (hasOpenModal) return
      
      if (!sectionRef.current) return

      const rect = sectionRef.current.getBoundingClientRect()
      const windowHeight = window.innerHeight

      const isVisible = rect.top < windowHeight && rect.bottom > 0

      if (isVisible) {
        const scrollProgress = Math.min(
          Math.max((windowHeight - rect.top) / (rect.height + windowHeight), 0),
          1
        )
        setVideoOffset(scrollProgress * -950)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  useEffect(() => {
    const video = sectionRef.current?.querySelector("video");
    if (!video) return;

    const handlePlay = () => setPlaying(true);
    const handlePause = () => setPlaying(false);

    video.addEventListener("play", handlePlay);
    video.addEventListener("pause", handlePause);

    return () => {
      video.removeEventListener("play", handlePlay);
      video.removeEventListener("pause", handlePause);
    };
  }, []);

  const handleTogglePlay = () => {
    const video = sectionRef.current?.querySelector("video") as HTMLVideoElement;
    if (!video) return;

    if (playing) {
      video.pause();
    } else {
      video.play().catch((error) => {
        console.error("Error reproduciendo video:", error);
      });
    }
  };

  return (
    <div
      ref={sectionRef}
      className={`relative flex flex-col items-center w-full pb-40 h-[120vh] sm:h-auto overflow-hidden`}
    >
      <div className={`relative flex flex-col w-full`}>
        {/* <div className="h-[20vh] sm:h-[30vh]"> */}

        {/* </div> */}
        <div className="flex justify-center items-start">
          <motion.div 
          initial = {{opacity: 0, y: 60, zIndex: -2}}
          whileInView={{ opacity: 1, y: 2 }}
          viewport={{ once: true }}
          transition={{ duration: 2 }}
          className=" flex justify-center items-end"
          >
            <div className="w-full flex justify-center items-start -mb-[4.7vw] md:-mb-[4.5vw] lg:-mb-[4.7vw] xl:-mb-[5vw]">
              <h1 className="font-spacesuperstars text-[10vw] text-black/20 m-0 p-0 ">LEXMORE</h1> 
            </div>
          </motion.div>
        </div>
        <motion.div
        initial = {{opacity: 0}}
        whileInView={{opacity: 1}}
        viewport={{ once: true }}
        transition={{duration: 1.2}}
        className="absolute -z-30 bg-gradient-to-b from-white to-neutral-300  w-full h-[45vw] xl:h-[35vw]"/>
        {/* Imagen inicial del componente */}
        <div className={`flex flex-col gap-16 sm:gap-28 justify-center w-full h-auto px-[2rem] sm:px-[3rem] md:px-[4.2rem] lg:px-[5.4rem] xl:px-[11.3rem] ${isLandscape ? 'landscape:col-span-1' : ''}`}>
          <div className="w-full flex justify-center items-center">
            <Image
              src="/images/Dresssing/Classic/3_DEF.jpg"
              alt="Video Placeholder"
              width={1920}
              height={300}
              className={`w-[85vw] sm:h-[40vh] md:h-[50vw] sm:w-[80vw] md:w-[80vw] xl:w-[85vw] lg:h-[50vw] xl:h-[40vw] object-cover rounded-xl`}
            />
          </div>
          <div className=" md:px-0 lg:px-1 xl:px-[0vw]">
          <div className="flex justify-center items-start md:w-[40vw] lg:w-[55%] xl:w-[60%]">
              <p className="text-black text-sm sm:text-lg md:text-[1rem]/6 lg:text-[1rem]/8 xl:text-[2rem]/10 text-justify">
              Elevrel is a wardrobe line that transforms open spaces, combining elegance, fluidity, and modernity. Its modular design allows for open lines without
              visible structures, creating a harmonious and airy environment. The surfaces feacture melamine textures in multiple tones, while integrated lighting
              linies highlight the architecture of the space and the detail of the finishes.
              Every element of Elevrel is designed to offer maximum functionality without sacrificing style, creating sophisticated, dynamicm, and personalized spaces,
              aligned with the philosophy of exclusivity and design of Harmony Builder.       
            </p>
          </div>
          </div>
        <div className="flex justify-start lg:justify-center items-center -ml-20 sm:-ml-10 md:ml-0 w-full lg:mt-0">
            <div className="flex justify-center items-center  md:ml-0 lg:ml-0 w-[80vw] md:w-[60vw] lg:w-[65vw] xl:w-[55vw]">
              <div className="relative w-full h-[60vw] sm:h-[40vw] lg:h-[30rem] rounded-xl shadow-lg overflow-hidden bg-black ">
          <video
            className="w-full h-full object-cover"
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
          >
            <source src={VIDEO_URL} type="video/mp4" />
            <source src="/videos/sample-video.webm" type="video/webm" />
            Tu navegador no soporta la reproducción de video.
          </video>

          <div className="absolute bottom-4 right-4">
            <button
              onClick={handleTogglePlay}
              className="bg-white bg-opacity-80 rounded-full p-3 shadow-lg hover:bg-opacity-100 transition-all duration-200 hover:scale-110"
            >
              {playing ? (
                <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="6" y="5" width="4" height="14" rx="1" />
                  <rect x="14" y="5" width="4" height="14" rx="1" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24">
                  <polygon points="6,4 20,12 6,20" />
                </svg>
              )}
            </button>
          </div>
        </div>
          </div>
      </div>
        </div>
      </div>

      {/* Imagen con animación de subida */}
      <div
        ref={videoRef}
        className={`absolute flex justify-center items-center bottom-0 -z-10 md:z-0 top-1/2 md:top-3/4 right-0 md:right-[0%] lg:right-[4%] h-[50vh] md:h-[60vh] lg:h-[100vw] sm:mt-8 transition-transform duration-100 ease-out`}
        style={{
          transform: `translateY(${viewportWidth > 1280
            ? videoOffset * 2.7
            : viewportWidth > 1023
              ? videoOffset * 1.8 
              : viewportWidth > 767 ?
               -630
              : viewportWidth > 640 ?
                250
              : 150
          }px)`,
        }}
      >
        <div className="relative w-[50vw] h-[30vh] sm:w-[50vw] sm:h-[50vh] lg:w-[40vw] lg:h-[50rem] xl:w-[30vw] md:w-[48vw] md:h-[70vw] rounded-l-xl md:rounded-xl shadow-lg overflow-hidden">
          <Image
                src="/images/1.png"
                alt="Imagen secundaria"
                width={1920}
                height={1080}
                className="w-full h-full object-cover rounded-l-xl sm:rounded-xl"
              />
        </div>
      </div>
    </div>
  );
}