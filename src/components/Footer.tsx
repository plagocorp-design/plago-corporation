import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook, Linkedin } from 'lucide-react';
import { CIUDADES } from '../data/ciudades';
import { SITE } from '../seo/site';

const TikTok: React.FC<{ size?: number }> = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 0010.86 4.48V13.2a8.16 8.16 0 005.58 2.17V12a4.83 4.83 0 01-3.77-1.54V6.69h3.77z" />
  </svg>
);

const Footer: React.FC = () => {
  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact-info" className="bg-black border-t border-white/10 pt-24 pb-12">
      <div className="container mx-auto px-6">
        
        {/* Main CTA Section */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-24 gap-12">
          <div className="max-w-3xl text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-black uppercase mb-8 leading-tight">
              ¿Listo para <span className="text-neon-red">Despegar?</span>
            </h2>
            <p className="text-gray-400 text-xl font-light">No dejes que tu competencia tome la delantera. Hablemos hoy mismo.</p>
          </div>
          <div>
            <a 
              href="https://wa.me/573216886568?text=Hola%2C%20me%20interesa%20informaci%C3%B3n%20sobre%20sus%20servicios."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-20 items-center justify-center px-12 text-lg font-bold text-white bg-neon-red hover:bg-red-700 transition-all duration-300 uppercase tracking-wide shadow-neon hover:shadow-neon-strong animate-pulse rounded-full"
            >
              👉 Quiero Impulsar Mi Negocio
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 border-t border-white/10 pt-20">
          {/* Column 1: Brand */}
          <div>
            <a href="#" onClick={scrollToTop} className="text-3xl font-extrabold tracking-tighter uppercase mb-8 block">
              Plago <span className="text-neon-red">Corp.</span>
            </a>
            <p className="text-gray-500 text-sm mb-8 max-w-xs leading-relaxed">
              Creamos marcas que impactan y venden. Somos tu socio estratégico en la era digital.
            </p>
            <div className="flex space-x-4">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-neon-red transition-colors"><Instagram size={20} /></a>
              <a href={SITE.tiktok} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-neon-red transition-colors"><TikTok size={20} /></a>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-neon-red transition-colors"><Facebook size={20} /></a>
              <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-neon-red transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>

          {/* Column 2: Contact */}
          <div>
            <h4 className="text-white font-bold uppercase mb-8 tracking-widest text-sm border-b border-neon-red/30 inline-block pb-2">Contacto</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-5 text-gray-400">
                <MapPin className="text-neon-red mt-1 shrink-0" size={24} />
                <span className="text-lg">Bogotá, Colombia</span>
              </li>
              <li className="flex items-center gap-5 text-gray-400">
                <Phone className="text-neon-red shrink-0" size={24} />
                <span className="text-lg">+57 321 688 6568</span>
              </li>
              <li className="flex items-center gap-5 text-gray-400">
                <Mail className="text-neon-red shrink-0" size={24} />
                <span className="text-lg">plago.corp@gmail.com</span>
              </li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div>
            <h4 className="text-white font-bold uppercase mb-8 tracking-widest text-sm border-b border-neon-red/30 inline-block pb-2">Explora</h4>
            <ul className="space-y-4 text-gray-400 text-base">
              <li><a href="#about" className="hover:text-neon-red transition-colors hover:translate-x-2 inline-block duration-200">Sobre Nosotros</a></li>
              <li><a href="#services" className="hover:text-neon-red transition-colors hover:translate-x-2 inline-block duration-200">Servicios</a></li>
              <li><Link to="/portafolio" className="hover:text-neon-red transition-colors hover:translate-x-2 inline-block duration-200">Portafolio</Link></li>
              <li><Link to="/academy" className="hover:text-neon-red transition-colors hover:translate-x-2 inline-block duration-200">Academy</Link></li>
              <li><Link to="/blog" className="hover:text-neon-red transition-colors hover:translate-x-2 inline-block duration-200">Blog</Link></li>
              <li><Link to="/portal" className="hover:text-neon-red transition-colors hover:translate-x-2 inline-block duration-200">Portal Clientes</Link></li>
            </ul>
          </div>
        </div>

        {/* Hub SEO: da al rastreador un camino directo a las landings por ciudad */}
        <div className="border-t border-white/5 mt-20 pt-10">
          <h3 className="text-[10px] font-mono text-gray-600 tracking-[0.25em] mb-4">
            SERVICIOS POR CIUDAD
          </h3>
          <div className="flex flex-wrap gap-x-5 gap-y-2 mb-8">
            {CIUDADES.map((c) => (
              <Link
                key={c.slug}
                to={`/servicios/estrategia-digital/${c.slug}`}
                className="text-gray-600 hover:text-neon-red text-xs transition-colors"
              >
                Estrategia digital en {c.nombre}
              </Link>
            ))}
            <Link to="/servicios" className="text-neon-red hover:text-white text-xs font-bold transition-colors">
              Ver todos los servicios →
            </Link>
          </div>
        </div>

        <div className="border-t border-white/5 pt-10 text-center text-gray-600 text-xs uppercase tracking-widest">
          &copy; 2026 Plago Corporation. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
};

export default Footer;