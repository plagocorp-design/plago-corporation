// Intro animada de pantalla completa para Plago Corp — "El Punto".
// Importado desde el proyecto de Claude Design "Plago Corp animated intro"
// (bebb8d1c-665d-4edb-92be-fbb9bfc9b5d2), portado de JSX a TypeScript.
//
// Sustituye al antiguo Preloader, que tenía dos fallos que este diseño evita:
//   1. El sitio colgaba de {!loading && ...}; si el preloader fallaba, la página
//      entera desaparecía. Aquí la intro es un overlay HERMANO: el sitio se
//      renderiza siempre debajo y nunca se retrasa.
//   2. Su salida dependía de una animación de AnimatePresence que podía quedarse
//      colgada. Aquí el desmontaje lo fuerzan dos setTimeout duros.
//
// Toda animación usa solo transform y opacity — nunca width/height/top/left.

import React, { useEffect, useRef, useState } from 'react';

const ROJO = '#ff0033';
const NEGRO = '#050505';
// 2,4 s en vez de 1,8: a 1,8 el logo apenas alcanzaba a registrarse antes de irse.
// 2,4 s en vez de 1,8: a 1,8 el logo apenas alcanzaba a registrarse antes de irse.
const DURACION_TOTAL_MS = 2400;

interface Particula {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  alfaBase: number;
}

const PlagoIntro: React.FC = () => {
  // La decisión se toma SÍNCRONAMENTE en el primer render, con un inicializador
  // perezoso de useState. Antes se hacía en un useEffect, que corre después del
  // primer pintado: durante un frame la intro no existía y se alcanzaba a ver el
  // sitio antes de que apareciera la animación.
  //
  // Se muestra en CADA entrada a la home (decisión del cliente), no solo una vez
  // por sesión. Lo único que la desactiva es la preferencia de sistema de
  // movimiento reducido, que se respeta siempre por accesibilidad.
  const [visible, setVisible] = useState<boolean>(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [saliendo, setSaliendo] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef(0);

  // Orquesta el cierre: a los 1,4 s arranca el fade final, a los 1,8 s desmonta.
  useEffect(() => {
    if (!visible) return;
    const t1 = window.setTimeout(() => setSaliendo(true), DURACION_TOTAL_MS - 400);
    const t2 = window.setTimeout(() => setVisible(false), DURACION_TOTAL_MS);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [visible]);

  // Motor de partículas: la explosión del punto convertida en cielo estrellado.
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;

    // Menos partículas en móvil para mantener el rendimiento.
    const esMovil = window.innerWidth < 768;
    const numParticulas = esMovil ? 45 : Math.floor(80 + Math.random() * 40);

    const particulas: Particula[] = Array.from({ length: numParticulas }, () => {
      const angulo = Math.random() * Math.PI * 2;
      // Velocidad alta + fricción suave: antes (60-280 px/s con fricción 0.945)
      // las partículas se frenaban casi en el centro y quedaban como una mancha
      // roja detrás del logo. Ahora se dispersan y leen como constelación.
      const velocidad = 180 + Math.random() * 520; // px/s inicial
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angulo) * velocidad,
        vy: Math.sin(angulo) * velocidad,
        r: 0.6 + Math.random() * 1.8,
        alfaBase: 0.35 + Math.random() * 0.5,
      };
    });

    startRef.current = performance.now();
    const FRICCION = 0.972; // desaceleración orgánica por frame (~60 fps)
    const DIST_CONSTELACION = esMovil ? 70 : 95;
    let vivo = true;

    const paso = (ahora: number) => {
      if (!vivo) return;
      const t = ahora - startRef.current;
      if (t > DURACION_TOTAL_MS - 300) return;

      // clearRect de verdad, no un fillRect semitransparente encima: si no, las
      // líneas de constelación dejan estelas que se acumulan.
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      // Física simple: desaceleración exponencial hacia la posición de reposo.
      for (const p of particulas) {
        p.vx *= FRICCION;
        p.vy *= FRICCION;
        p.x += p.vx * (1 / 60);
        p.y += p.vy * (1 / 60);
      }

      // Líneas de constelación entre partículas cercanas, muy tenues.
      ctx.lineWidth = 0.5;
      for (let i = 0; i < particulas.length; i++) {
        for (let j = i + 1; j < particulas.length; j++) {
          const a = particulas[i];
          const b = particulas[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < DIST_CONSTELACION) {
            const alfa = (1 - d / DIST_CONSTELACION) * 0.15;
            ctx.strokeStyle = `rgba(255,0,51,${alfa})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (const p of particulas) {
        ctx.beginPath();
        ctx.fillStyle = `rgba(255,0,51,${p.alfaBase})`;
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      rafRef.current = requestAnimationFrame(paso);
    };

    rafRef.current = requestAnimationFrame(paso);

    return () => {
      vivo = false;
      window.removeEventListener('resize', resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [visible]);

  const saltar = () => {
    setSaliendo(true);
    window.setTimeout(() => setVisible(false), 250);
  };

  if (!visible) return null;

  return (
    <div
      onClick={saltar}
      className={`fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden cursor-pointer select-none transition-[opacity,transform] duration-[400ms] ease-[cubic-bezier(0.4,0,0.2,1)] ${
        saliendo ? 'opacity-0 -translate-y-10' : 'opacity-100 translate-y-0'
      }`}
      style={{
        // El diseño original llevaba una máscara que desvanecía el 20% inferior.
        // En la demo no había nada debajo, pero aquí dejaba ver los botones
        // flotantes de WhatsApp y del asistente, y los CTA del hero, encima de
        // la intro: se leía como un fallo. Fondo sólido.
        backgroundColor: NEGRO,
      }}
      aria-hidden="true"
    >
      <style>{`
        @keyframes plago-punto-in {
          0% { opacity: 0; transform: scale(0.3); }
          60% { opacity: 1; transform: scale(1.15); }
          100% { opacity: 1; transform: scale(1); }
        }
        @keyframes plago-punto-out {
          0% { opacity: 1; transform: scale(1); }
          100% { opacity: 0; transform: scale(2.4); }
        }
        @keyframes plago-logo-in {
          0% { opacity: 0; filter: blur(14px); transform: translateY(14px); }
          100% { opacity: 1; filter: blur(0px); transform: translateY(0); }
        }
        .plago-dot-inicial {
          animation: plago-punto-in 300ms ease-out forwards,
                     plago-punto-out 220ms ease-in 300ms forwards;
        }
        .plago-logo {
          opacity: 0;
          animation: plago-logo-in 600ms cubic-bezier(0.16, 1, 0.3, 1) 800ms forwards;
        }
      `}</style>

      {/* Fase 2: cielo de partículas (la explosión del punto) */}
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Fase 1: el punto original */}
      <div
        className="plago-dot-inicial absolute rounded-full pointer-events-none"
        style={{
          width: 12,
          height: 12,
          backgroundColor: ROJO,
          boxShadow: `0 0 8px 2px ${ROJO}66, 0 0 24px 6px ${ROJO}33`,
        }}
      />

      {/* Fase 3: el logotipo real. La "o" de Plago ya es un anillo rojo, así que
          el punto de la fase 1 se lee como ese mismo anillo al que se vuelve. */}
      <div className="plago-logo relative">
        <img
          src="/images/plago-logo.png"
          alt="Plago Corporation"
          draggable={false}
          className="block w-[clamp(300px,68vw,860px)] h-auto select-none"
        />
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          saltar();
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[11px] uppercase tracking-[0.25em] text-neutral-600 hover:text-neutral-300 transition-colors duration-200"
      >
        Saltar
      </button>
    </div>
  );
};

export default PlagoIntro;
