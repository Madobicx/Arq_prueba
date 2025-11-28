"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import {
  Smartphone, Cpu, Bluetooth, Lock, ShieldCheck, BadgeCheck,
  Battery, Leaf, Wrench, Cable, Sun, Fan, Lightbulb,
  PanelsTopLeft, Download, KeyRound, Link as LinkIcon, Waves,
} from "lucide-react";

/** === DATA TYPES === */
type Feature = { icon: React.ReactNode; title: string; desc: string; pill?: string; };
type SectionBlock = {
  id: string;
  eyebrow?: string;
  title: string;
  kicker?: string;
  image?: { src: string; alt: string };
  features: Feature[];
  cta?: { label: string; href: string };
};

/** === CONTENT === */
const sections: SectionBlock[] = [
  {
    id: "mobile-app",
    eyebrow: "Harmoni App",
    title: "Controla tu espacio desde tu teléfono",
    kicker:
      "Automatiza iluminación, escenas y accesos. Programa rutinas y monitorea energía, todo en un solo lugar.",
    image: { src: "/images/technology/harmoni-app-mock.png", alt: "Harmoni App – Mobile mockup" },
    features: [
      { icon: <Smartphone className="w-5 h-5" />, title: "Escenas inteligentes", desc: "Activa combinaciones de luz, persianas y enchufes con un toque o por horarios.", pill: "iOS · Android" },
      { icon: <Bluetooth className="w-5 h-5" />, title: "Conectividad híbrida", desc: "Wi-Fi + BLE para respuesta local y control remoto fuera de casa.", pill: "Local + Cloud" },
      { icon: <KeyRound className="w-5 h-5" />, title: "Llave digital", desc: "Autorizaciones temporales para abrir vitrinas o cajones con cierre eléctrico.", pill: "Guest Access" },
      { icon: <ShieldCheck className="w-5 h-5" />, title: "Privacidad y seguridad", desc: "Usuarios y roles por familia/proyecto, cifrado de datos y registros de actividad.", pill: "Roles" },
    ],
    cta: { label: "Descargar la app", href: "#" },
  },
  {
    id: "cabinetry-tech",
    eyebrow: "Kitchens & Wardrobes",
    title: "Mecánicas silenciosas, precisión y orden",
    kicker:
      "Hardware de alto desempeño para cocinas y armarios: cierre suave, elevables asistidos y organización modular.",
    image: { src: "/images/technology/cabinetry.jpg", alt: "Detalle de herrajes y organización en mueble" },
    features: [
      { icon: <Wrench className="w-5 h-5" />, title: "Soft-close & Servo-assist", desc: "Bisagras y correderas con cierre suave; elevables con asistencia eléctrica opcional.", pill: "Low Noise" },
      { icon: <PanelsTopLeft className="w-5 h-5" />, title: "Módulos configurables", desc: "Divisores, portacubiertos, especieros, zapateras y colgantes con ajuste milimétrico.", pill: "Modular" },
      { icon: <Lock className="w-5 h-5" />, title: "Bloqueo electromecánico", desc: "Cajones/vitrinas con cerraduras ocultas activadas desde la app o tags NFC.", pill: "NFC" },
      { icon: <Cable className="w-5 h-5" />, title: "Gestión de cableado", desc: "Canalización segura para tomas integradas y accesorios de cocina.", pill: "Safe Routing" },
    ],
  },
  {
    id: "lighting-power",
    eyebrow: "Lighting & Power",
    title: "Luz funcional y energía al alcance",
    kicker:
      "Perfiles LED de alta CRI, drivers regulables y tomas integradas para pequeños electrodomésticos.",
    image: { src: "/images/technology/lighting.jpg", alt: "Perfil LED y regleta empotrada" },
    features: [
      { icon: <Lightbulb className="w-5 h-5" />, title: "Perfiles LED CRI 95+", desc: "Luz uniforme para tareas; temperatura regulable y atenuación sin flicker.", pill: "Dim to Warm" },
      { icon: <Sun className="w-5 h-5" />, title: "Escenas por actividad", desc: "Cocinar, limpiar, noche: presets que se integran con tu rutina.", pill: "Presets" },
      { icon: <Battery className="w-5 h-5" />, title: "Consumo y alertas", desc: "Monitoreo de energía y notificaciones para cargas inusuales.", pill: "Energy" },
      { icon: <Fan className="w-5 h-5" />, title: "Ventilación integrada", desc: "Extracción localizada y sensores de calidad de aire opcionales.", pill: "IAQ" },
    ],
  },
  {
    id: "materials-durability",
    eyebrow: "Materials",
    title: "Superficies técnicas para uso diario",
    kicker:
      "Laminados de alto desempeño, nanotexturas anti-huella y tableros con sellos de baja emisión.",
    image: { src: "/images/technology/materials.jpg", alt: "Muestra de materiales y acabados" },
    features: [
      { icon: <BadgeCheck className="w-5 h-5" />, title: "Nanotex anti-huella", desc: "Acabados suaves, resistentes a micro-rayas y fáciles de limpiar.", pill: "Easy Clean" },
      { icon: <Waves className="w-5 h-5" />, title: "Resistencia a humedad", desc: "Sellos perimetrales y bases técnicas para zonas húmedas.", pill: "Moisture Guard" },
      { icon: <Leaf className="w-5 h-5" />, title: "Baja emisión", desc: "Paneles con certificaciones de emisiones y maderas de origen responsable.", pill: "Low VOC" },
      { icon: <Cpu className="w-5 h-5" />, title: "Corte CNC & QC", desc: "Precisión industrial y control de calidad por lotes.", pill: "±0.2 mm" },
    ],
  },
  {
    id: "digital-extras",
    eyebrow: "Digital Extras",
    title: "Funciones que evolucionan contigo",
    kicker:
      "Agrega módulos con el tiempo: recetas guiadas, checklist de mantenimiento y visualizador AR para nuevos módulos.",
    image: { src: "/images/technology/digital.jpg", alt: "Panel de extras digitales" },
    features: [
      { icon: <Download className="w-5 h-5" />, title: "Paquetes ampliables", desc: "Activa extras desde la app sin reemplazar hardware.", pill: "Add-ons" },
      { icon: <LinkIcon className="w-5 h-5" />, title: "Integraciones", desc: "Atajos con ecosistemas populares (atajos de iOS y asistentes).", pill: "Shortcuts" },
      { icon: <ShieldCheck className="w-5 h-5" />, title: "Backups & logs", desc: "Respaldo de escenas y registros de eventos para soporte.", pill: "Cloud" },
    ],
  },
];

const faqs = [
  { q: "¿Necesito internet para usar Harmoni App?", a: "En casa puedes operar por BLE o Wi-Fi local. Para control fuera de casa sí requieres internet." },
  { q: "¿Puedo agregar módulos después?", a: "Sí. La arquitectura es modular: puedes sumar luminarias, tomas, cerraduras y extras digitales con el tiempo." },
  { q: "¿Compatibilidad con asistentes de voz?", a: "Puedes crear atajos y rutinas; la integración directa depende de la región y del ecosistema elegido." },
  { q: "¿Cómo se gestionan los accesos?", a: "Desde la app: usuarios, roles, invitaciones temporales y registro de eventos." },
];

/** === UI PRIMITIVES === */
function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center text-xs tracking-wider uppercase text-foreground/60 border border-foreground/10 rounded-full px-3 py-1 bg-background/60 backdrop-blur-sm">
      {children}
    </span>
  );
}

function Section({ block, reversed }: { block: SectionBlock; reversed?: boolean }) {
  return (
    <section id={block.id} className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
      <div className={`grid grid-cols-1 lg:grid-cols-2 gap-10 items-center ${reversed ? "lg:[&>div:first-child]:order-2" : ""}`}>
        <div className="space-y-5">
          {block.eyebrow && <Eyebrow>{block.eyebrow}</Eyebrow>}
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight">{block.title}</h2>
          {block.kicker && <p className="text-base sm:text-lg text-foreground/70">{block.kicker}</p>}

          <ul className="grid sm:grid-cols-2 gap-4 pt-4">
            {block.features.map((f, i) => (
              <li key={i} className="group rounded-2xl border border-foreground/10 p-4 bg-gradient-to-b from-background/60 to-background/30 hover:from-background/80 hover:to-background transition-all">
                <div className="flex items-center gap-3">
                  <span className="rounded-xl border border-foreground/10 bg-background p-2 group-hover:scale-110 transition-transform">{f.icon}</span>
                  <div className="min-w-0">
                    <p className="font-medium">{f.title}</p>
                    {f.pill && (
                      <span className="mt-1 inline-block text-[10px] px-2 py-0.5 rounded-full border border-foreground/10 text-foreground/60">
                        {f.pill}
                      </span>
                    )}
                  </div>
                </div>
                <p className="mt-3 text-sm text-foreground/70">{f.desc}</p>
              </li>
            ))}
          </ul>

          {block.cta && (
            <div className="pt-4">
              <a href={block.cta.href} className="inline-flex items-center gap-2 rounded-full bg-foreground text-background px-5 py-3 text-sm font-semibold shadow-lg hover:shadow-xl transition-all">
                {block.cta.label}
              </a>
            </div>
          )}
        </div>

        <div className="relative">
          <div className="aspect-[4/3] w-full overflow-hidden rounded-3xl border border-foreground/10 shadow-2xl bg-gradient-to-b from-background/40 to-background/10">
            {block.image ? (
              <Image
                src={block.image.src}
                alt={block.image.alt}
                fill
                className="object-cover object-center"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={block.id === "mobile-app"}
              />
            ) : (
              <div className="w-full h-full grid place-content-center text-foreground/40">(Add image)</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      <div className="mb-8 text-center">
        <Eyebrow>FAQ</Eyebrow>
        <h3 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight">Preguntas frecuentes</h3>
      </div>
      <div className="divide-y divide-foreground/10 rounded-2xl border border-foreground/10 bg-background/50 backdrop-blur-sm">
        {faqs.map((item, i) => {
          const isOpen = open === i;
          return (
            <button
              key={i}
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full text-left px-5 sm:px-6 py-5 sm:py-6 hover:bg-background/60 transition-colors"
              aria-expanded={isOpen}
            >
              <div className="flex items-start justify-between gap-6">
                <p className="font-medium">{item.q}</p>
                <span className={`shrink-0 mt-1 h-5 w-5 rounded-full grid place-content-center border border-foreground/10 ${isOpen ? "rotate-45" : ""} transition-transform`}>+</span>
              </div>
              <div className={`overflow-hidden transition-all ${isOpen ? "mt-3 max-h-40 opacity-100" : "max-h-0 opacity-0"}`}>
                <p className="text-sm text-foreground/70 pr-4">{item.a}</p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}

/** === PAGE (NO HEADER/FOOTER, SIN <main>) === */
export default function technologyPage() {
  const pairs = useMemo(() => sections.map((s, idx) => ({ block: s, reversed: idx % 2 === 1 })), []);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_0%,hsl(var(--foreground)_/_0.06),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8 sm:pt-24 sm:pb-16 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="space-y-6">
              <Eyebrow>Tecnología Harmoni</Eyebrow>
              <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight">
                Tecnología que se siente, <span className="text-foreground/70">todos los días</span>
              </h1>
              <p className="text-base sm:text-lg text-foreground/70 max-w-xl">
                Desde una app móvil fluida hasta herrajes silenciosos, perfiles LED de alto CRI y superficies técnicas.
                Harmoni integra hardware y software para una experiencia consistente en cocinas, armarios y zonas sociales.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a href="#mobile-app" className="rounded-full bg-foreground text-background px-5 py-3 text-sm font-semibold shadow-lg hover:shadow-xl transition-all">Ver la app</a>
                <a href="#cabinetry-tech" className="rounded-full border border-foreground/20 px-5 py-3 text-sm font-semibold hover:bg-foreground/5 transition-all">Ver herrajes</a>
                <a href="#digital-extras" className="rounded-full border border-foreground/20 px-5 py-3 text-sm font-semibold hover:bg-foreground/5 transition-all">Extras digitales</a>
              </div>

              <div className="flex items-center gap-4 pt-4">
                <div className="flex items-center gap-2 text-sm text-foreground/70"><Smartphone className="w-4 h-4" /> iOS · Android</div>
                <div className="flex items-center gap-2 text-sm text-foreground/70"><ShieldCheck className="w-4 h-4" /> Roles y privacidad</div>
                <div className="flex items-center gap-2 text-sm text-foreground/70"><BadgeCheck className="w-4 h-4" /> Garantía y soporte</div>
              </div>
            </div>

            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl border border-foreground/10 shadow-2xl overflow-hidden bg-gradient-to-b from-background/60 to-background/10">
                <Image
                  src="/images/technology/hero-tech.jpg"
                  alt="Tecnología Harmoni – Integración en cocina"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTIONS */}
      {pairs.map(({ block, reversed }) => (
        <Section key={block.id} block={block} reversed={reversed} />
      ))}

      {/* FAQ */}
      <FAQ />
    </>
  );
}
