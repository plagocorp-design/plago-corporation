import React from 'react';
import { Link } from 'react-router-dom';

import { Home } from 'lucide-react';

const NotFound: React.FC = () => (
  <div className="bg-black min-h-screen text-white font-spartan flex flex-col items-center justify-center px-6 text-center">
    <>
      <title>404 | Plago Corporation</title>
      <meta name="robots" content="noindex" />
    </>

    <span className="font-mono text-xs text-neon-red tracking-[0.3em] mb-4">ERROR_404</span>
    <h1 className="text-7xl md:text-9xl font-black uppercase leading-none mb-6">
      Sin <span className="text-neon-red">señal.</span>
    </h1>
    <p className="text-gray-400 text-lg max-w-md mb-10">
      La ruta que buscas no existe o fue movida. Volvamos a terreno conocido.
    </p>
    <Link
      to="/"
      className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all"
    >
      <Home size={16} />
      Ir al inicio
    </Link>
  </div>
);

export default NotFound;
