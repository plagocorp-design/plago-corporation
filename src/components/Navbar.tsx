import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICIOS } from '../data/servicios';

const anchorLinks = [
  { name: 'Nosotros', href: '#about' },
];

/** Menú desplegable de escritorio: abre en hover y en foco de teclado. */
const Dropdown: React.FC<{
  label: string;
  hubTo?: string;
  items: { to: string; label: string; hint?: string }[];
  columnas?: 1 | 2 | 3;
  align?: 'center' | 'left';
}> = ({ label, hubTo, items, columnas = 1, align = 'center' }) => {
  const [open, setOpen] = useState(false);
  const cerrar = useRef<number | undefined>(undefined);

  const abrir = () => {
    window.clearTimeout(cerrar.current);
    setOpen(true);
  };
  const programarCierre = () => {
    cerrar.current = window.setTimeout(() => setOpen(false), 120);
  };

  return (
    <div className="relative" onMouseEnter={abrir} onMouseLeave={programarCierre}>
      <button
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={abrir}
        className={`flex items-center gap-1.5 text-sm font-bold uppercase tracking-wide transition-colors ${
          open ? 'text-neon-red' : 'text-gray-300 hover:text-white'
        }`}
      >
        {label}
        <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.15 }}
            className={`fixed left-1/2 -translate-x-1/2 top-[72px] ${
              columnas === 3 ? 'w-[46rem]' : columnas === 2 ? 'w-[34rem]' : 'w-80'
            }`}
          >
            <div className="bg-neutral-950/95 backdrop-blur-xl border border-white/10 rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden">
              <div className={
                columnas === 3 ? 'grid grid-cols-3' :
                columnas === 2 ? 'grid grid-cols-2' : ''
              }>
                {items.map((it) => (
                  <Link
                    key={it.to}
                    to={it.to}
                    onClick={() => setOpen(false)}
                    className="block px-5 py-3.5 border-b border-white/5 hover:bg-neon-red/10 transition-colors group"
                  >
                    <span className="block text-[13px] font-bold text-gray-200 group-hover:text-neon-red transition-colors">
                      {it.label}
                    </span>
                    {it.hint && (
                      <span className="block text-[10px] text-gray-600 mt-0.5">{it.hint}</span>
                    )}
                  </Link>
                ))}
              </div>
              {hubTo && (
                <Link
                  to={hubTo}
                  onClick={() => setOpen(false)}
                  className="block px-5 py-3 text-[11px] font-black uppercase tracking-widest text-neon-red hover:bg-neon-red/10 transition-colors"
                >
                  Ver todo →
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [movilAbierto, setMovilAbierto] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      let current = '';
      for (const link of anchorLinks) {
        const el = document.getElementById(link.href.substring(1));
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) current = link.href.substring(1);
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const itemsServicios = SERVICIOS.map((s) => ({
    to: `/servicios/${s.slug}`,
    label: s.nombre,
    hint: s.claim.slice(0, 46),
  }));

  const itemsExplora = [
    { to: '/sobre-nosotros', label: 'Sobre Nosotros', hint: 'Nuestra historia, filosofía y proceso' },
    { to: '/portafolio', label: 'Portafolio', hint: 'Nuestros proyectos y casos de éxito' },
    { to: '/academy', label: 'Academy', hint: 'Cursos de IA y tecnología' },
    { to: '/blog', label: 'Blog', hint: 'Artículos y novedades del sector' },
    { to: '/portal', label: 'Portal Clientes', hint: 'Consulta tu contrato y pagos' },
  ];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md border-b border-white/10 py-4' : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="relative z-50">
          <img
            src="/images/plago-logo.png"
            alt="Plago Corporation"
            className="h-10 md:h-12 w-auto select-none"
            draggable={false}
          />
        </Link>

        {/* Escritorio */}
        <div className="hidden lg:flex space-x-7 items-center">
          <Dropdown label="Servicios" hubTo="/servicios" items={itemsServicios} columnas={2} />

          {anchorLinks.map((link) => {
            const isActive = activeSection === link.href.substring(1);
            return (
              <a
                key={link.name}
                href={link.href}
                className={`text-sm font-bold uppercase tracking-wide transition-colors ${
                  isActive ? 'text-neon-red' : 'text-gray-300 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            );
          })}

          <Dropdown label="Explora" items={itemsExplora} columnas={2} />

          <a
            href="#contact"
            className="px-6 py-2.5 border border-neon-red text-neon-red text-sm font-bold uppercase hover:bg-neon-red hover:text-white hover:shadow-neon transition-all duration-300 rounded-full"
          >
            Contactar
          </a>
        </div>

        <button
          className="lg:hidden text-white relative z-50"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Móvil */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 top-0 bg-black/97 backdrop-blur-xl lg:hidden overflow-y-auto z-40 pt-24 pb-12"
          >
            <div className="container mx-auto px-6 space-y-2">
              {[
                { id: 'servicios', label: 'Servicios', hub: '/servicios', items: itemsServicios },
                { id: 'explora', label: 'Explora', items: itemsExplora },
              ].map((grupo) => (
                <div key={grupo.id} className="border-b border-white/10">
                  <button
                    onClick={() => setMovilAbierto(movilAbierto === grupo.id ? null : grupo.id)}
                    className="w-full flex justify-between items-center py-4 text-xl font-black uppercase tracking-wide"
                  >
                    {grupo.label}
                    <ChevronDown
                      size={20}
                      className={`text-neon-red transition-transform ${movilAbierto === grupo.id ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {movilAbierto === grupo.id && (
                    <div className="pb-4 space-y-1">
                      {grupo.items.map((it) => (
                        <Link
                          key={it.to}
                          to={it.to}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-2.5 pl-4 text-sm text-gray-400 hover:text-neon-red transition-colors"
                        >
                          {it.label}
                        </Link>
                      ))}
                      {grupo.hub && (
                        <Link
                          to={grupo.hub}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block py-2.5 pl-4 text-xs font-black uppercase tracking-widest text-neon-red"
                        >
                          Ver todo →
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              ))}

              <a
                href="#about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block py-4 border-b border-white/10 text-xl font-black uppercase tracking-wide text-gray-300 hover:text-neon-red"
              >
                Nosotros
              </a>

              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-6 block text-center px-10 py-4 bg-neon-red text-white font-bold uppercase tracking-wider rounded-full shadow-neon"
              >
                Contactar
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
