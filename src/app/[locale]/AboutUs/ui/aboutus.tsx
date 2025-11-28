'use client';

import React from 'react';
import Image from 'next/image';
import { Facebook, Instagram, X } from 'lucide-react';

const employees = [
  {
    id: 1,
    name: 'María García',
    position: 'CEO & Fundadora',
    image: '/images/team/employee1.jpg',
    description: 'Líder visionaria con más de 15 años de experiencia en la industria.'
  },
  {
    id: 2,
    name: 'Carlos Rodríguez',
    position: 'Director de Operaciones',
    image: '/images/team/employee2.jpg',
    description: 'Experto en optimización de procesos y gestión estratégica.'
  },
  {
    id: 3,
    name: 'Ana Martínez',
    position: 'Directora Creativa',
    image: '/images/team/employee3.jpg',
    description: 'Diseñadora galardonada con pasión por la innovación.'
  },
  {
    id: 4,
    name: 'Juan López',
    position: 'Director de Tecnología',
    image: '/images/team/employee4.jpg',
    description: 'Ingeniero especializado en soluciones tecnológicas de vanguardia.'
  },
];

export default function AboutUs() {
  return (
    <div className="w-full bg-white">
      {/* Hero Section - Título Principal */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-4 sm:mb-6">
            Sobre Nosotros
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto">
            Construyendo el futuro con pasión, innovación y compromiso
          </p>
        </div>
      </section>

      {/* Section: Imagen/Video + Texto */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Columna Izquierda - Imagen o Video */}
            <div className="order-2 lg:order-1">
              <div className="relative w-full aspect-video rounded-2xl overflow-hidden shadow-2xl">
                {/* Opción 1: Imagen */}
                <Image
                  src="/images/about-us-main.jpg"
                  alt="Nuestra empresa"
                  fill
                  className="object-cover"
                  priority
                />
                
                {/* Opción 2: Video (Descomenta para usar)
                <video
                  className="w-full h-full object-cover"
                  controls
                  poster="/images/video-poster.jpg"
                >
                  <source src="/videos/about-us.mp4" type="video/mp4" />
                  Tu navegador no soporta el elemento de video.
                </video>
                */}
              </div>
            </div>

            {/* Columna Derecha - Texto Descriptivo */}
            <div className="order-1 lg:order-2 space-y-4 sm:space-y-6">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
                Nuestra Historia
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                Desde nuestros inicios en 2010, hemos estado comprometidos con la excelencia 
                y la innovación. Lo que comenzó como una pequeña idea en un garaje, se ha 
                transformado en una empresa líder reconocida a nivel internacional.
              </p>
              <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed">
                Nuestro enfoque siempre ha sido crear soluciones que no solo cumplan con las 
                expectativas, sino que las superen. Trabajamos día a día para hacer realidad 
                los sueños de nuestros clientes.
              </p>
              <div className="pt-4">
                <button className="px-6 sm:px-8 py-3 sm:py-4 bg-black text-white rounded-lg hover:bg-gray-800 transition duration-300 text-base sm:text-lg font-semibold">
                  Conoce Más
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Texto Adicional Completo */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-12 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="space-y-6 sm:space-y-8">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center mb-8">
              Nuestra Misión y Visión
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
              {/* Misión */}
              <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-black text-white rounded-full flex items-center justify-center mb-4 sm:mb-6 text-2xl sm:text-3xl">
                  🎯
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Misión
                </h3>
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                  Proporcionar soluciones innovadoras y de alta calidad que transformen la 
                  manera en que nuestros clientes operan, siempre manteniendo nuestro compromiso 
                  con la excelencia, la integridad y el servicio excepcional.
                </p>
              </div>

              {/* Visión */}
              <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
                <div className="w-12 h-12 sm:w-16 sm:h-16 bg-black text-white rounded-full flex items-center justify-center mb-4 sm:mb-6 text-2xl sm:text-3xl">
                  🚀
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
                  Visión
                </h3>
                <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
                  Ser reconocidos como líderes globales en nuestra industria, estableciendo 
                  nuevos estándares de innovación y sostenibilidad, mientras creamos un impacto 
                  positivo duradero en las comunidades que servimos.
                </p>
              </div>
            </div>

            {/* Valores */}
            <div className="bg-white p-6 sm:p-8 md:p-10 rounded-xl shadow-lg mt-8 sm:mt-12">
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-6 sm:mb-8 text-center">
                Nuestros Valores
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">💡</div>
                  <h4 className="font-semibold text-lg sm:text-xl text-gray-900 mb-2">Innovación</h4>
                  <p className="text-sm sm:text-base text-gray-600">Siempre buscando nuevas formas de mejorar</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🤝</div>
                  <h4 className="font-semibold text-lg sm:text-xl text-gray-900 mb-2">Integridad</h4>
                  <p className="text-sm sm:text-base text-gray-600">Actuamos con honestidad y transparencia</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">⭐</div>
                  <h4 className="font-semibold text-lg sm:text-xl text-gray-900 mb-2">Excelencia</h4>
                  <p className="text-sm sm:text-base text-gray-600">Comprometidos con la calidad superior</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl sm:text-4xl mb-3 sm:mb-4">🌱</div>
                  <h4 className="font-semibold text-lg sm:text-xl text-gray-900 mb-2">Sostenibilidad</h4>
                  <p className="text-sm sm:text-base text-gray-600">Cuidamos nuestro planeta y futuro</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Nuestro Equipo */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 sm:mb-6">
              Nuestro Equipo
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
              Conoce a las personas apasionadas que hacen posible nuestra visión
            </p>
          </div>

          {/* Grid de Empleados */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-10">
            {employees.map((employee) => (
              <div
                key={employee.id}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Imagen del empleado */}
                <div className="relative w-full aspect-square overflow-hidden bg-gray-200">
                  <Image
                    src={employee.image}
                    alt={employee.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  {/* Overlay en hover */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300" />
                </div>

                {/* Información del empleado */}
                <div className="p-4 sm:p-6">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-1 sm:mb-2">
                    {employee.name}
                  </h3>
                  <p className="text-sm sm:text-base text-gray-600 font-semibold mb-2 sm:mb-3">
                    {employee.position}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
                    {employee.description}
                  </p>

                  {/* Redes sociales (opcional) */}
                  <div className="flex gap-3 sm:gap-4 mt-4 sm:mt-6">
                    <a href="#" className="text-gray-400 hover:text-gray-900 transition text-lg sm:text-xl">
                      <Instagram />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-gray-900 transition text-lg sm:text-xl">
                      <Facebook />
                    </a>
                    <a href="#" className="text-gray-400 hover:text-gray-900 transition text-lg sm:text-xl">
                      <X />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Botón para ver más empleados (opcional) */}
          <div className="text-center mt-12 sm:mt-16">
            {/* <button className="px-6 sm:px-8 py-3 sm:py-4 border-2 border-black text-black rounded-lg hover:bg-black hover:text-white transition duration-300 text-base sm:text-lg font-semibold">
              Ver Todo el Equipo
            </button> */}
          </div>
        </div>
      </section>

      {/* Section: Call to Action Final */}
      {/* <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 md:px-8 lg:px-12 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
            ¿Listo para trabajar con nosotros?
          </h2>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8 text-gray-300">
            Únete a cientos de clientes satisfechos que confían en nuestra experiencia
          </p>
          <button className="px-6 sm:px-8 py-3 sm:py-4 bg-white text-black rounded-lg hover:bg-gray-100 transition duration-300 text-base sm:text-lg font-semibold">
            Contáctanos Hoy
          </button>
        </div>
      </section> */}
    </div>
  );
}