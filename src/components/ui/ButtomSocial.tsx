"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Facebook, Instagram, MessageCircle } from "lucide-react";



export default function SocialMediaFAB({
  footerSelector = "#siteFooter",   // cámbialo si tu footer no tiene este id
  hideOffsetPx = 0,                  // oculta unos px antes de tocar el footer (ej: 40)
}: {
  footerSelector?: string;
  hideOffsetPx?: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [hide, setHide] = useState(false);
  const ticking = useRef(false);

  useEffect(() => {
    const footer =
      (document.querySelector(footerSelector) as HTMLElement | null) ||
      (document.querySelector("footer") as HTMLElement | null);
    if (!footer) return;

    const recompute = () => {
      const footerTop = footer.getBoundingClientRect().top; // top del footer relativo al viewport
      const viewportBottom = window.innerHeight;            // borde inferior del viewport
      const shouldHide = viewportBottom >= footerTop - hideOffsetPx;
      setHide(shouldHide);
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(() => {
        recompute();
        ticking.current = false;
      });
    };

    // Si el contenido cambia de tamaño (lazy images, etc.), reevalúa
    const ro = new ResizeObserver(recompute);
    ro.observe(document.body);
    ro.observe(footer);

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", recompute);
    recompute();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", recompute);
      ro.disconnect();
    };
  }, [footerSelector, hideOffsetPx]);

  const socialLinks = [
    { name: "WhatsApp", icon: MessageCircle, url: "https://wa.me/1234567890", position: "bottom-28 -left-2" },
    { name: "Instagram", icon: Instagram, url: "https://instagram.com", position: "bottom-24 left-14" },
    { name: "Facebook", icon: Facebook, url: "https://facebook.com", position: "bottom-12 left-24" },
    {
      name: "Pinterest",
      icon: ({ className }: { className?: string }) => (
        <svg className={className} viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
        </svg>
      ),
      url: "https://pinterest.com",
      position: "-bottom-5 left-[150%]",
    },
  ];

  const toggleMenu = () => {
    if (isOpen) {
      setIsClosing(true);
      setTimeout(() => {
        setIsOpen(false);
        setIsClosing(false);
      }, 350);
    } else {
      setIsOpen(true);
    }
  };

  return (
    <div
      className={`fixed bottom-6 left-6 z-50 transition-all duration-300
                  ${hide ? "opacity-0 translate-y-2 pointer-events-none" : "opacity-100 translate-y-0"}`}
    >
      {/* Botones de redes sociales */}
      {(isOpen || isClosing) &&
        socialLinks.map((social, index) => {
          const Icon = social.icon as any;
          return (
            <a
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`absolute ${social.position} bg-[#948a82] hover:bg-gray-100 text-white p-3 rounded-[20px] shadow-lg transition-all duration-300 ease-out transform hover:scale-110 w-12 h-12 flex items-center justify-center ${
                isClosing ? "animate-fadeOut" : "animate-fadeIn"
              }`}
              style={{
                animationDelay: isClosing
                  ? `${(socialLinks.length - 1 - index) * 50}ms`
                  : `${index * 50}ms`,
              }}
              aria-label={social.name}
            >
              <Icon className="w-6 h-6" />
            </a>
          );
        })}

      {/* Botón principal */}
      <button
        onClick={toggleMenu}
        className={`bg-[#948a82] text-white p-4 rounded-full shadow-xl transition-all duration-300 ease-out transform hover:scale-110`}
        aria-label={isOpen ? "Cerrar menú de redes sociales" : "Abrir menú de redes sociales"}
      >
        <div className="flex justify-center items-center h-8 w-8 rounded-3xl">
          <Image
            src="/images/Logos_material/HB-LOGOS-BLANCO-2.png"
            alt="LogoHarmoni"
            className="h-5"
            width={60}
            height={40}
          />
        </div>
      </button>

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.5);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes fadeOut {
          from {
            opacity: 1;
            transform: scale(1);
          }
          to {
            opacity: 0;
            transform: scale(0.5);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out forwards;
        }
        .animate-fadeOut {
          animation: fadeOut 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
