import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SectionLgProps {
  bgImage: string;
  extraText: string;
  title: string;
  description: string;
  infoPosition?: "top-right" | "top-left" | "bottom-right" | "bottom-left" | "center";
  children?: React.ReactNode;
  pointer?: "cursor-pointer" | "cursor-auto";
  onClick?: () => void;
  fontText?: string; 
  fontTitle?: string; 
}

const SectionLg: React.FC<SectionLgProps> = ({
  bgImage,
  extraText,
  title,
  description,
  infoPosition = "top-left",
  children,
  pointer = "cursor-pointer",
  onClick = () => {},
  fontText = 'font-italiana',
  fontTitle = 'font-italiana',
}) => {
  const prefersReducedMotion = useReducedMotion();

  // Contenedor: define un stagger para los hijos (extraText, title, description)
  const textContainer = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: prefersReducedMotion ? 0 : 0.08,
      },
    },
  };

  // Ítems: fade + slide up suave
  const textItem = {
    hidden: { opacity: 0, y: prefersReducedMotion ? 0 : 12, filter: prefersReducedMotion ? "none" : "blur(2px)" },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: 2,
        //ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const positionClasses = {
    "top-right": "absolute top-[15%] right-[3%] text-right",
    "top-left": "absolute top-[15%] left-[3%] text-left",
    "bottom-right": "absolute bottom-[2%] right-[3%] text-right",
    "bottom-left": "absolute bottom-[2%] left-[3%] text-left",
    "center": "absolute top-[50%] left-[50%] text-center",
  } as const;

  return (
    <section
      className={`w-full h-96 ${pointer} sm:flex flex-col sm:w-full px-0 py-0 relative justify-center sm:min-h-screen sm:h-screen bg-center bg-no-repeat bg-cover sm:bg-cover`}
      style={{ backgroundImage: `url(${bgImage})` }}
      onClick={onClick}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/10 z-0" aria-hidden="true" />

      {/* Contenido animado al entrar en viewport */}
      <div className="relative z-10 w-full h-full flex items-center justify-center">
        <motion.div
          className={`${positionClasses[infoPosition]} w-[50%] sm:max-w-xl`}
          variants={textContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.45 }} // dispara cuando ~45% visible
        >
          {extraText ? (
            <motion.h2
              variants={textItem}
              className={`text-[2vw] sm:text-3xl md:text-lg font-normal text-white/70 drop-shadow-xl ${fontText} font-bold`}
            >
              {extraText}
            </motion.h2>
          ) : null}

          <motion.h1
            variants={textItem}
            className={`text-3xl font-thin sm:text-4xl  md:text-5xl lg:text-[7vw] mb-4 text-white/80 drop-shadow-xl ${fontTitle}`} // para vista de pagina de tablet 7xl  o 7vw
          >
            {title}
          </motion.h1>

          <motion.p
            variants={textItem}
            className={`text-[2vw] sm:text-2xl lg:text-lg mb-8 text-white/70 drop-shadow-xl ${fontText} font-light`} //texto tablet lg 
          >
            {description}
          </motion.p>
        </motion.div>

        {children && (
          <div className="w-full flex flex-col gap-6 items-center justify-center">
            {children}
          </div>
        )}
      </div>
    </section>
  );
};

export default SectionLg;
