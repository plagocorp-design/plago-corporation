import React, { useState } from 'react';
import FadeIn from './ui/FadeIn';
import Modal from './ui/Modal';
import { ArrowUpRight, Check } from 'lucide-react';

const Portfolio: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<any>(null);

  const projects = [
    {
      title: "P-Book",
      desc: "Sistema de reservas y gestión para salones, barberías y spas. Reservas online, fidelización, WhatsApp y dashboard admin.",
      details: "P-Book es la plataforma todo-en-uno para negocios de belleza. Reservas en 3 pasos, tarjeta de fidelidad digital, gestión de empleados, campañas promocionales y reportes de ventas. White-label disponible.",
      features: ["Reservas Online 24/7", "Tarjeta Fidelidad Digital", "WhatsApp Inbox", "Dashboard con Métricas", "Campañas Promocionales", "Multi-sucursal"],
      tags: ["Reservas", "Belleza", "SaaS"],
      color: "border-pink-500/30 hover:border-pink-500",
      glow: "hover:shadow-[0_0_30px_rgba(236,72,153,0.3)]",
      gradient: "from-pink-900/40 to-transparent",
      precio: "Desde $2.5M COP",
      techVisual: (
        <div className="flex items-center justify-center h-full opacity-60">
          <div className="flex gap-2">
            <div className="w-8 h-8 bg-pink-500/20 rounded-lg border border-pink-500/40 flex items-center justify-center text-xs">📅</div>
            <div className="w-8 h-8 bg-pink-500/30 rounded-lg border border-pink-500/50 flex items-center justify-center text-xs animate-pulse">💈</div>
            <div className="w-8 h-8 bg-pink-500/20 rounded-lg border border-pink-500/40 flex items-center justify-center text-xs">💅</div>
          </div>
        </div>
      )
    },
    {
      title: "P-Urban",
      desc: "El software de gestión de Propiedad Horizontal más completo de Latam. Certificado por abogados especialistas para garantizar cumplimiento legal total.",
      details: "P-Urban centraliza la administración de conjuntos residenciales. Incluye módulos para votaciones asamblearias, gestión de PQRS, control de acceso, contabilidad automatizada y comunicación directa con residentes. Cumple con la normativa de Habeas Data y Ley 675.",
      features: ["Asambleas Virtuales Legales", "Pagos Online (PSE)", "Control de Visitantes QR", "Gestión de Zonas Comunes"],
      tags: ["PropTech", "Legal", "SaaS"],
      color: "border-cyan-500/30 hover:border-cyan-500",
      glow: "hover:shadow-[0_0_30px_rgba(6,182,212,0.3)]",
      gradient: "from-cyan-900/40 to-transparent",
      precio: "Desde $6M COP",
      techVisual: (
        <div className="flex items-end justify-center gap-2 p-4 h-full opacity-60">
           <div className="w-4 h-12 bg-cyan-500/20 border-t border-cyan-500/50 rounded-t"></div>
           <div className="w-6 h-20 bg-cyan-500/30 border-t border-cyan-500/50 rounded-t animate-pulse"></div>
           <div className="w-5 h-16 bg-cyan-500/20 border-t border-cyan-500/50 rounded-t"></div>
           <div className="w-4 h-10 bg-cyan-500/10 border-t border-cyan-500/50 rounded-t"></div>
        </div>
      )
    },
    {
      title: "P-Foodie",
      desc: "Plataforma de domicilios descentralizada. Permite a restaurantes gestionar envíos sin comisiones abusivas, enfocada en municipios desatendidos.",
      details: "Rompiendo el monopolio de las apps tradicionales. P-Foodie ofrece a los restaurantes su propia 'Web App' de pedidos, flota de repartidores local y control total sobre su base de datos de clientes.",
      features: ["0% Comisiones por venta", "Rastreo GPS en vivo", "Pagos Contraentrega/Online", "Panel de Restaurante"],
      tags: ["Delivery", "Marketplace", "App"],
      color: "border-orange-500/30 hover:border-orange-500",
      glow: "hover:shadow-[0_0_30px_rgba(249,115,22,0.3)]",
      gradient: "from-orange-900/40 to-transparent",
      precio: "Desde $3M COP",
      techVisual: (
        <div className="relative h-full w-full flex items-center justify-center p-4 opacity-70">
           <div className="absolute w-24 h-24 border border-dashed border-orange-500/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
           <div className="absolute w-16 h-16 border border-orange-500/40 rounded-full"></div>
           <div className="w-2 h-2 bg-orange-500 rounded-full shadow-[0_0_10px_#f97316]"></div>
           <div className="absolute top-8 right-10 w-1 h-1 bg-orange-500 rounded-full animate-ping"></div>
        </div>
      )
    },
    {
      title: "PQuote",
      desc: "Sistema administrativo integral (ERP ligero). Maneja facturación, cotización, contabilidad de proyectos y gestión de clientes de forma optimizada.",
      details: "Diseñado para PYMES de servicios. PQuote simplifica el ciclo de venta desde la cotización hasta la factura electrónica. Incluye seguimiento de leads, rentabilidad por proyecto y alertas de cobro automatizadas.",
      features: ["Facturación Electrónica DIAN", "CRM Ligero Integrado", "Rentabilidad en Tiempo Real", "Cotizaciones PDF Automáticas"],
      tags: ["ERP", "Finanzas", "Desktop"],
      color: "border-emerald-500/30 hover:border-emerald-500",
      glow: "hover:shadow-[0_0_30px_rgba(16,185,129,0.3)]",
      gradient: "from-emerald-900/40 to-transparent",
      precio: "Desde $500K COP",
      techVisual: (
        <div className="flex flex-col gap-2 p-4 h-full justify-center opacity-60">
           <div className="flex justify-between items-center bg-emerald-500/10 p-1 rounded border border-emerald-500/20">
              <div className="w-2/3 h-1 bg-emerald-500/50 rounded"></div>
              <div className="w-1/4 h-1 bg-emerald-500/50 rounded"></div>
           </div>
           <div className="flex justify-between items-center bg-emerald-500/10 p-1 rounded border border-emerald-500/20">
              <div className="w-1/2 h-1 bg-emerald-500/50 rounded"></div>
              <div className="w-1/4 h-1 bg-emerald-500/50 rounded"></div>
           </div>
           <div className="flex justify-between items-center bg-emerald-500/20 p-1 rounded border border-emerald-500/40 animate-pulse">
              <div className="w-3/4 h-1 bg-emerald-500/80 rounded"></div>
              <div className="w-1/6 h-1 bg-emerald-500/80 rounded"></div>
           </div>
        </div>
      )
    },
    {
      title: "TuApoyoSuma+",
      desc: "Software de inteligencia electoral. Gestión avanzada de campañas políticas, control de testigos electorales y análisis de Big Data de votantes.",
      details: "La herramienta definitiva para ganar elecciones. Permite mapear el territorio, gestionar líderes barriales, proyectar votación por mesa y controlar el día D en tiempo real.",
      features: ["Mapa de Calor Electoral", "Gestión de Testigos E-14", "CRM de Votantes", "App Móvil para Líderes"],
      tags: ["GovTech", "Big Data", "Politics"],
      color: "border-purple-500/30 hover:border-purple-500",
      glow: "hover:shadow-[0_0_30px_rgba(168,85,247,0.3)]",
      gradient: "from-purple-900/40 to-transparent",
      precio: "Cotizar",
      techVisual: (
        <div className="relative h-full w-full p-4 opacity-60">
           <div className="absolute top-4 left-4 w-2 h-2 bg-purple-500 rounded-full"></div>
           <div className="absolute top-10 right-8 w-2 h-2 bg-purple-500 rounded-full animate-ping delay-75"></div>
           <div className="absolute bottom-6 left-12 w-2 h-2 bg-purple-500 rounded-full"></div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-purple-500/20 rotate-45"></div>
           <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[1px] bg-purple-500/20 -rotate-12"></div>
        </div>
      )
    },
    {
      title: "P-Call",
      desc: "Call center VoIP con inteligencia artificial. Llamadas vía Twilio, asistente IA (Gemini), subida de contactos CSV y dashboard de agente.",
      details: "Potencia tu equipo de ventas o servicio al cliente con IA. P-Call automatiza la marcación, sugiere respuestas en tiempo real y registra automáticamente cada interacción.",
      features: ["VoIP con Twilio", "IA Asistente (Gemini)", "Subida CSV", "Dashboard de Agente"],
      tags: ["VoIP", "Call Center", "IA"],
      color: "border-violet-500/30 hover:border-violet-500",
      glow: "hover:shadow-[0_0_30px_rgba(139,92,246,0.3)]",
      gradient: "from-violet-900/40 to-transparent",
      precio: "Desde $4M COP",
      techVisual: (
        <div className="flex flex-col items-center justify-center h-full gap-2 opacity-60">
           <div className="w-10 h-10 border border-violet-500/50 rounded-full flex items-center justify-center animate-pulse">📞</div>
           <div className="w-16 h-1 bg-violet-500/30 rounded"></div>
        </div>
      )
    },
    {
      title: "GDC (Certificados)",
      desc: "Plataforma de certificación masiva. Generación automática de certificados para eventos, carreras atléticas y seminarios.",
      details: "Automatización pura para organizadores de eventos. Sube una base de datos Excel, diseña tu plantilla y envía miles de certificados personalizados por correo electrónico en minutos.",
      features: ["Renderizado PDF Masivo", "Envío de Email Automatizado", "Validación QR", "Diseñador Drag & Drop"],
      tags: ["Automation", "EdTech", "Events"],
      color: "border-indigo-500/30 hover:border-indigo-500",
      glow: "hover:shadow-[0_0_30px_rgba(99,102,241,0.3)]",
      gradient: "from-indigo-900/40 to-transparent",
      precio: "Desde $500K COP",
      techVisual: (
        <div className="flex items-center justify-center h-full opacity-60 relative">
           <div className="absolute w-16 h-20 bg-indigo-500/10 border border-indigo-500/30 rounded rotate-6 transform translate-x-2"></div>
           <div className="absolute w-16 h-20 bg-indigo-500/20 border border-indigo-500/40 rounded -rotate-3 transform -translate-x-1"></div>
           <div className="relative w-16 h-20 bg-black border border-indigo-500/60 rounded flex flex-col items-center justify-center gap-1 shadow-lg">
              <div className="w-8 h-1 bg-indigo-500/50 rounded-full"></div>
              <div className="w-6 h-1 bg-indigo-500/30 rounded-full"></div>
              <div className="w-4 h-4 rounded-full border border-indigo-500/50 mt-2"></div>
           </div>
        </div>
      )
    },
    {
      title: "WhatPSender",
      desc: "Herramienta de marketing automatizado. Envíos masivos y gestión de flujos de comunicación a través de WhatsApp Web.",
      details: "Potencia tu WhatsApp. Realiza envíos masivos segmentados, configura respuestas automáticas inteligentes y gestiona etiquetas de clientes sin riesgo de bloqueo mediante nuestros algoritmos de 'Human-Behavior'.",
      features: ["Envíos Masivos Seguros", "Chatbot Simple", "Gestión de Etiquetas", "Importación de Contactos"],
      tags: ["Marketing", "Automation", "WhatsApp"],
      color: "border-green-400/30 hover:border-green-400",
      glow: "hover:shadow-[0_0_30px_rgba(74,222,128,0.3)]",
      gradient: "from-green-900/40 to-transparent",
      precio: "Desde $300K COP",
      techVisual: (
        <div className="flex flex-col items-center justify-center h-full gap-2 opacity-60">
           <div className="w-12 h-8 bg-green-400/20 rounded-tr-xl rounded-tl-xl rounded-bl-xl border border-green-400/40 self-end mr-4 animate-pulse"></div>
           <div className="w-12 h-8 bg-white/10 rounded-tr-xl rounded-tl-xl rounded-br-xl border border-white/20 self-start ml-4"></div>
        </div>
      )
    },
  ];

  return (
    <section id="portfolio" className="py-32 bg-neon-dark border-t border-white/5 relative">
       {/* Background Noise/Grid */}
       <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <FadeIn>
          <div className="flex flex-col md:flex-row justify-between items-end mb-24">
            <div>
              <h2 className="text-neon-red font-bold text-sm tracking-[0.3em] uppercase mb-4">P-Systems</h2>
              <h3 className="text-4xl md:text-6xl font-black uppercase leading-none">
                Ecosistema de <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">Software</span>
              </h3>
            </div>
            <div className="mt-8 md:mt-0">
              <p className="text-gray-400 max-w-md text-right md:text-left leading-relaxed text-lg">
                Productos listos para implementar. Compra la licencia o contrata nuestro servicio de personalización.
              </p>
              <a href="/portafolio" className="text-neon-red text-sm font-bold mt-2 inline-flex items-center gap-1 hover:gap-2 transition-all">
                Ver portafolio completo →
              </a>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((project, idx) => (
            <FadeIn key={idx} delay={idx * 0.1}>
              <div 
                onClick={() => setSelectedProject(project)}
                className={`group h-full flex flex-col justify-between bg-neutral-900 border ${project.color} p-6 transition-all duration-500 ${project.glow} rounded-2xl relative overflow-hidden hover:-translate-y-2 cursor-pointer`}
              >
                
                {/* Visual Header Background */}
                <div className={`absolute top-0 left-0 w-full h-32 bg-gradient-to-b ${project.gradient} transition-opacity opacity-40 group-hover:opacity-70`}></div>
                
                <div className="relative z-10 flex flex-col h-full">
                  {/* Tech Abstract Visual */}
                  <div className="mb-4 h-20 w-full rounded-xl bg-black/50 border border-white/5 overflow-hidden backdrop-blur-sm group-hover:border-white/20 transition-colors">
                     {project.techVisual}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.tags.map((tag: string, t: number) => (
                      <span key={t} className="text-[9px] font-bold uppercase tracking-wider px-2 py-1 bg-black/60 backdrop-blur border border-white/10 text-gray-300 rounded-md">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <h4 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">{project.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed mb-4">
                    {project.desc}
                  </p>

                  {project.precio && (
                    <span className="text-neon-red font-bold text-sm mb-4">{project.precio}</span>
                  )}
                  
                  <div className="mt-auto pt-4 border-t border-white/5 flex justify-between items-center opacity-50 group-hover:opacity-100 transition-opacity">
                     <span className="text-[10px] font-mono uppercase group-hover:text-neon-red transition-colors">Ver Detalles</span>
                     <span className="text-lg leading-none group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.8}>
          <div className="text-center mt-12">
            <a href="/portafolio" className="inline-flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 text-white px-8 py-3 rounded-full font-bold transition-all hover:scale-105">
              Ver los 18 proyectos del portafolio
              <span className="text-neon-red">→</span>
            </a>
          </div>
        </FadeIn>
      </div>

      {/* Detail Modal */}
      <Modal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ""}
      >
        <div className="space-y-6">
          <p className="text-gray-300 text-lg leading-relaxed">
            {selectedProject?.details}
          </p>

          <div className="bg-black/30 p-6 rounded-xl border border-white/5">
            <h4 className="text-sm font-bold uppercase tracking-widest text-white mb-4">Características Clave</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
               {selectedProject?.features.map((feat: string, i: number) => (
                 <div key={i} className="flex items-center gap-3 text-gray-400">
                    <Check size={16} className="text-neon-red" />
                    <span className="text-sm">{feat}</span>
                 </div>
               ))}
            </div>
          </div>

          <div className="flex justify-end pt-4">
             <a 
               href="#contact" 
               onClick={() => setSelectedProject(null)}
               className="flex items-center gap-2 bg-neon-red text-white px-6 py-3 rounded-full font-bold uppercase tracking-wider hover:bg-red-700 hover:shadow-neon transition-all"
             >
               Solicitar Demo <ArrowUpRight size={18} />
             </a>
          </div>
        </div>
      </Modal>

    </section>
  );
};

export default Portfolio;