import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface PreloaderProps {
  onLoadingComplete: () => void;
}

const Preloader: React.FC<PreloaderProps> = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState('INITIALIZING...');

  const techTexts = [
    'LOADING CORE MODULES...',
    'ESTABLISHING SECURE CONNECTION...',
    'ANALYZING USER DATA...',
    'RENDERING 3D ASSETS...',
    'SYSTEM READY'
  ];

  // El preloader original tardaba ~2,5 s fijos: puro retraso artificial antes
  // de ver nada, y eso dispara el rebote en móvil. Ahora barre en ~700 ms y
  // se salta entero si el visitante prefiere menos movimiento.
  useEffect(() => {
    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (sinMovimiento) {
      setProgress(100);
      return;
    }

    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + Math.floor(Math.random() * 18) + 12;
      });
    }, 60);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    // Switch texts based on progress
    const index = Math.min(Math.floor((progress / 100) * techTexts.length), techTexts.length - 1);
    setText(techTexts[index]);

    if (progress >= 100) {
      const t = setTimeout(onLoadingComplete, 150);
      return () => clearTimeout(t);
    }
  }, [progress]);

  return (
    <motion.div
      initial={{ y: 0, backgroundColor: 'rgba(0, 0, 0, 1)' }}
      exit={{ y: '-100%', backgroundColor: 'rgba(0, 0, 0, 0)', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center text-white"
    >
      <div className="w-64 relative">
        {/* Percentage */}
        <div className="text-6xl font-black font-mono mb-4 flex items-end">
           {Math.min(progress, 100)}
           <span className="text-2xl text-neon-red mb-2 ml-1">%</span>
        </div>

        {/* Loading Bar */}
        <div className="h-1 w-full bg-gray-800 rounded-full overflow-hidden mb-2">
          <motion.div 
            className="h-full bg-neon-red shadow-[0_0_10px_#ff0033]"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>

        {/* System Text */}
        <div className="flex justify-between items-center">
            <span className="text-xs font-mono text-gray-500 animate-pulse">{text}</span>
            <span className="text-xs font-mono text-neon-red">v2.0.26</span>
        </div>
      </div>

      {/* Background Grid Decoration */}
      <div className="absolute inset-0 z-[-1] opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#333 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>
    </motion.div>
  );
};

export default Preloader;