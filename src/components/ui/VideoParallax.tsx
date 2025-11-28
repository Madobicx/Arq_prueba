'use client';

import { useEffect, useRef, useState } from 'react';

export default function ParallaxVideo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollY, setScrollY] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const progress = -rect.top / (rect.height + window.innerHeight);
        const normalizedProgress = Math.max(0, Math.min(1, -rect.top / rect.height));
        
        setScrollY(progress);
        setScrollProgress(normalizedProgress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const parallaxOffset = scrollY * 50;
  
  // Calcula la opacidad del primer texto (se desvanece)
  const firstTextOpacity = Math.max(0, 1 - scrollProgress * 2);
  
  // Calcula la opacidad del segundo texto (aparece)
  const secondTextOpacity = Math.max(0, Math.min(1, (scrollProgress - 0.5) * 2));

  return (
    <div className="min-h-screen bg-gray-900">
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden"
        style={{ height: '180vh' }}
      >
        {/* Video con efecto parallax */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
            transform: `translateY(${parallaxOffset}%)`,
            transition: 'transform 0.1s ease-out',
          }}
        >
          <iframe
            src="https://player.vimeo.com/video/1088950908?background=1&autoplay=1&loop=1&muted=1"
            style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              width: '100vw',
              height: '56.25vw',
              minHeight: '180vh',
              minWidth: '320vh',
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
            }}
            frameBorder="0"
            allow="autoplay; fullscreen"
            title="Video de fondo"
          />
          
          {/* Overlay oscuro para mejorar legibilidad del texto */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Contenido de texto sobre el video */}
        <div className="relative z-10 h-full">
          {/* Primer texto - Se desvanece - En el centro */}
          <div 
            className="absolute inset-0 flex items-center justify-center transition-opacity duration-500"
            style={{ 
              opacity: firstTextOpacity,
              transform: 'translateY(-30%)' 
            }}
          >
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
                Bienvenido
              </h2>
              <p className="text-xl md:text-2xl text-white drop-shadow-lg">
                Descubre una nueva experiencia visual
              </p>
            </div>
          </div>

          {/* Segundo texto - Aparece gradualmente - En la parte inferior */}
          <div 
            className="absolute bottom-0 left-0 right-0 pb-16 transition-opacity duration-500"
            style={{ opacity: secondTextOpacity }}
          >
            <div className="max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
                Experiencia Inmersiva
              </h2>
              <p className="text-xl md:text-2xl text-white mb-8 drop-shadow-lg">
                El efecto parallax crea profundidad y dinamismo en tu contenido
              </p>
              <button className="bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg hover:bg-gray-100 transition-colors shadow-2xl">
                Explorar Más
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}