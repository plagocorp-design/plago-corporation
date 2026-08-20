import React from 'react';
import { Sparkles } from 'lucide-react';

// Botón flotante inferior-derecha. Clases base tomadas del DOM de plago.co:
// "fixed bottom-6 right-6 z-[60] group" con la etiqueta "ASISTENTE IA · 2 GRATIS".
const AsistenteFloat: React.FC = () => {
  const irAlAsistente = () => {
    const el = document.getElementById('asistente');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      window.location.href = '/#asistente';
    }
  };

  return (
    <button
      onClick={irAlAsistente}
      aria-label="Abrir el asistente virtual"
      className="fixed bottom-6 right-6 z-[60] group flex items-center gap-3"
    >
      {/* Etiqueta: visible en hover, igual que en el sitio publicado */}
      <span className="hidden sm:block whitespace-nowrap bg-black/90 border border-neon-red/40 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-2 rounded-full opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
        Asistente IA · 2 gratis
      </span>

      <span className="relative w-14 h-14 rounded-full bg-neon-red flex items-center justify-center shadow-[0_0_20px_rgba(255,0,51,0.45)] group-hover:scale-110 transition-transform duration-300">
        <span className="absolute inset-0 rounded-full border border-neon-red opacity-40 animate-ping" />
        <Sparkles size={22} className="text-white relative" />
        {/* Punto verde de disponibilidad */}
        <span className="absolute top-0 right-0 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-black" />
      </span>
    </button>
  );
};

export default AsistenteFloat;
