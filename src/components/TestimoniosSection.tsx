import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIOS, Testimonio } from '../data/testimonios';
import { gsap } from '../lib/gsap';
import ScrollReveal from './ui/ScrollReveal';
import TextReveal from './ui/TextReveal';

const TestimoniosSection: React.FC = () => {
  const [actual, setActual] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setActual(prev => (prev + 1) % TESTIMONIOS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  // Animate card on testimonial change
  useEffect(() => {
    if (!cardRef.current) return;
    gsap.fromTo(
      cardRef.current,
      { opacity: 0, x: 40, scale: 0.98 },
      { opacity: 1, x: 0, scale: 1, duration: 0.4, ease: 'power2.out' }
    );
  }, [actual]);

  const anterior = () => {
    setAutoPlay(false);
    setActual(prev => (prev - 1 + TESTIMONIOS.length) % TESTIMONIOS.length);
  };

  const siguiente = () => {
    setAutoPlay(false);
    setActual(prev => (prev + 1) % TESTIMONIOS.length);
  };

  const t: Testimonio = TESTIMONIOS[actual];

  return (
    <section className="py-20 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-red/5 to-transparent" />
      <div className="container mx-auto relative z-10">
        <div className="text-center mb-12">
          <span className="text-neon-red font-mono text-sm tracking-widest uppercase">Testimonios</span>
          <TextReveal
            text="Lo que dicen nuestros clientes"
            as="h2"
            className="text-3xl md:text-4xl font-bold mt-4"
          />
        </div>

        <div className="max-w-3xl mx-auto">
          <div
            ref={cardRef}
            className="bg-neutral-900/50 border border-white/10 rounded-2xl p-8 md:p-10 text-center"
          >
            <Quote size={40} className="text-neon-red/30 mx-auto mb-4" />
            <p className="text-gray-300 text-lg leading-relaxed mb-6 italic">
              "{t.texto}"
            </p>
            <div className="flex items-center justify-center gap-1 mb-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} className={i < t.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-600'} />
              ))}
            </div>
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="text-3xl">{t.avatar}</span>
              <div className="text-left">
                <p className="font-bold text-white">{t.nombre}</p>
                <p className="text-sm text-gray-500">{t.rol} — {t.empresa}</p>
              </div>
            </div>
            <span className="inline-block bg-neon-red/10 text-neon-red text-sm font-bold px-3 py-1 rounded-full">
              {t.servicio}
            </span>
            <p className="mt-3 text-green-400 font-bold text-sm">{t.resultado}</p>
          </div>

          <ScrollReveal animation="fadeUp" delay={0.2}>
            <div className="flex items-center justify-center gap-4 mt-6">
              <button onClick={anterior} className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                {TESTIMONIOS.map((_, i) => (
                  <button key={i} onClick={() => { setActual(i); setAutoPlay(false); }}
                    className={`w-2 h-2 rounded-full transition-all ${i === actual ? 'bg-neon-red w-6' : 'bg-white/30'}`} />
                ))}
              </div>
              <button onClick={siguiente} className="p-2 rounded-full border border-white/20 hover:bg-white/10 transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default TestimoniosSection;
