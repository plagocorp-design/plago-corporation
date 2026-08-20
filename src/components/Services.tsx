import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Camera,
  Code,
  Megaphone,
  MessageCircle,
  Palette,
  PenTool,
  Search,
  Server,
  Share2,
  Smartphone,
  Store,
  Target,
} from 'lucide-react';
import ScrollReveal from './ui/ScrollReveal';
import TextReveal from './ui/TextReveal';
import MagneticButton from './ui/MagneticButton';
import { SERVICIOS } from '../data/servicios';

const ICONOS: Record<string, React.ReactNode> = {
  branding: <Palette className="w-6 h-6" />,
  'estrategia-digital': <Megaphone className="w-6 h-6" />,
  'contenido-y-produccion': <Camera className="w-6 h-6" />,
  'seo-local': <Search className="w-6 h-6" />,
  'publicidad-google-ads': <Target className="w-6 h-6" />,
  'desarrollo-web': <Code className="w-6 h-6" />,
  'desarrollo-de-apps': <Smartphone className="w-6 h-6" />,
  ecommerce: <Store className="w-6 h-6" />,
  'software-a-medida': <Server className="w-6 h-6" />,
  'automatizacion-whatsapp': <MessageCircle className="w-6 h-6" />,
};

const Services: React.FC = () => (
  <section id="services" className="py-24 bg-black relative">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <ScrollReveal>
          <h2 className="text-neon-red font-bold text-sm tracking-[0.3em] uppercase mb-4">
            Soluciones
          </h2>
          <TextReveal
            text="Nuestros Servicios"
            as="h3"
            className="text-4xl md:text-5xl font-black uppercase text-white mb-5"
          />
          <p className="text-gray-400 max-w-2xl mx-auto">
            Estrategia, diseño y tecnología bajo un mismo equipo. Cada servicio tiene su propia
            página con proceso, entregables y planes.
          </p>
        </ScrollReveal>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {SERVICIOS.map((s, idx) => (
          <ScrollReveal key={s.slug} animation="fadeUp" delay={(idx % 4) * 0.08}>
            <Link
              to={`/servicios/${s.slug}`}
              className="group relative h-full flex flex-col bg-neon-charcoal border border-white/5 p-7 rounded-3xl hover:border-neon-red/50 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(255,0,51,0.12)] transition-all duration-300"
            >
              <div className="mb-5 p-4 bg-black inline-flex w-fit rounded-2xl border border-white/10 text-neon-red group-hover:border-neon-red/40 transition-colors">
                {ICONOS[s.slug]}
              </div>

              <h4 className="text-lg font-black uppercase tracking-wide mb-2 group-hover:text-neon-red transition-colors">
                {s.nombre}
              </h4>

              <p className="text-gray-400 text-sm leading-relaxed flex-1">{s.claim}</p>

              <ul className="mt-5 space-y-2">
                {s.entregables.slice(0, 3).map((e) => (
                  <li key={e} className="flex items-start gap-2.5 text-gray-500 text-xs">
                    <span className="w-1.5 h-1.5 mt-1.5 bg-neon-red rounded-full shrink-0 shadow-[0_0_6px_rgba(255,0,51,0.6)]" />
                    {e}
                  </li>
                ))}
              </ul>

              <span className="mt-6 inline-flex items-center gap-2 text-neon-red text-[11px] font-black uppercase tracking-widest">
                Ver servicio
                <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal>
        <div className="mt-14 text-center">
          <MagneticButton href="/servicios" className="inline-flex items-center gap-2 px-8 py-4 border border-neon-red text-neon-red font-bold uppercase tracking-widest text-sm rounded-full hover:bg-neon-red hover:text-white hover:shadow-neon transition-all duration-300">
            Ver todos los servicios y cobertura
            <ArrowRight size={16} />
          </MagneticButton>
        </div>
      </ScrollReveal>
    </div>
  </section>
);

export default Services;
