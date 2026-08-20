import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Bell, CreditCard, Star, ArrowRight, MessageCircle, CheckCircle2, XCircle } from 'lucide-react';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';

const WhatsAppUrl = (msg: string) =>
  `https://wa.me/573216886568?text=${encodeURIComponent(msg)}`;

const Problemas: React.FC = () => {
  const items = [
    { icon: XCircle, text: 'Sillas vacías que nadie llena', color: 'text-red-400' },
    { icon: XCircle, text: 'Mensajes de WhatsApp que se contestan al otro día', color: 'text-red-400' },
    { icon: XCircle, text: 'Confirmaciones que no llegan, clientas que no vuelven', color: 'text-red-400' },
    { icon: XCircle, text: 'Cuaderno y WhatsApp como "sistema" de gestión', color: 'text-red-400' },
  ];
  return (
    <section className="py-16 bg-black">
      <div className="container mx-auto px-6 max-w-2xl text-center">
        <h2 className="text-2xl md:text-3xl font-black uppercase mb-8">
          Si esto te suena <span className="text-red-400">familiar</span>…
        </h2>
        <div className="space-y-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center gap-3 bg-red-500/5 border border-red-500/20 rounded-xl px-5 py-3"
            >
              <item.icon size={20} className={item.color} />
              <span className="text-sm text-gray-300">{item.text}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Solucion: React.FC = () => {
  const features = [
    { icon: Calendar, title: 'Detecta huecos y los llena solo', desc: 'Manda ofertas por WhatsApp con link de reserva. Tu clienta agenda con un clic mientras tú estás atendiendo.' },
    { icon: Bell, title: 'Recuerda las citas por ti', desc: '24 horas antes y 2 horas antes. Las que no llegaban… empiezan a llegar.' },
    { icon: Clock, title: 'Reservas 24/7, 40 segundos', desc: 'Tu clienta reserva sola, un domingo a las 11 de la noche, mientras tú duermes.' },
    { icon: CreditCard, title: 'Caja que cuadra solo', desc: 'Al cerrar el día, sabes exactamente cuánto vendiste. Sin cuadernos, sin errores.' },
    { icon: Star, title: 'Fidelización automática', desc: 'Tarjeta de fidelización que hace que vuelvan sin que se lo pidas.' },
  ];

  return (
    <section className="py-16 bg-black" id="solucion">
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="text-center mb-10">
          <p className="text-neon-red font-mono text-[10px] tracking-[0.2em] mb-2">LA SOLUCIÓN</p>
          <h2 className="text-3xl md:text-4xl font-black uppercase">
            Esto es <span className="text-neon-red">P-Book</span>
          </h2>
        </div>

        <div className="space-y-4">
          {features.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 bg-neutral-900/50 border border-white/10 rounded-xl p-5"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-neon-red/10 flex items-center justify-center">
                <f.icon size={20} className="text-neon-red" />
              </div>
              <div>
                <h3 className="font-bold text-sm mb-1">{f.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{f.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonial: React.FC = () => (
  <section className="py-12 bg-black">
    <div className="container mx-auto px-6 max-w-2xl">
      <div className="bg-neutral-900/50 border border-white/10 rounded-2xl p-6 text-center">
        <div className="flex justify-center gap-1 mb-3">
          {[1,2,3,4,5].map(i => <Star key={i} size={16} className="text-amber-400 fill-amber-400" />)}
        </div>
        <p className="text-sm text-gray-300 italic mb-3">
          "Antes perdía como 8 horas al mes en sillas vacías. Con P-Book se llenaron solas las primeras dos semanas."
        </p>
        <p className="text-xs text-gray-500">
          <span className="text-white font-bold">Laura Valentina</span> — Colibrí Nails Spa, Fontibón
        </p>
      </div>
    </div>
  </section>
);

const FunnelPBook: React.FC = () => {
  const whatsappMsg = 'Hola Plago, vi el video de P-Book y quiero verlo funcionando con mi negocio.';

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title="P-Book — Sistema de Reservas para Spas y Barberías | Plago Corp"
        description="P-Book detecta los huecos de tu agenda y los llena solo. Reservas 24/7, recordatorios automáticos, caja que cuadra solo. Hecho para spas, barberías y salones."
        path="/pbook"
        keywords="sistema reservas spa, software barbería, agenda digital salón, P-Book, reservas automáticas"
      />

      {/* Hero */}
      <section className="min-h-[80vh] flex items-center justify-center px-6 py-20">
        <div className="max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mb-6"
          >
            <span className="inline-block bg-neon-red/10 border border-neon-red/30 text-neon-red px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest">
              Para spas, barberías y salones
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black uppercase leading-tight mb-6"
          >
            Martes, 2 de la tarde.{' '}
            <span className="text-neon-red">Silla vacía.</span>
            <br />Esa hora no vuelve.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-sm leading-relaxed mb-8 max-w-lg mx-auto"
          >
            No es solo esa. Es la clienta que te escribió a las 9 de la noche y le contestaste al otro día.
            La que confirmó y no llegó. La que vino tres veces y nunca volvió, y tú ni te enteraste.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 justify-center"
          >
            <a
              href={WhatsAppUrl(whatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-neon-red px-8 py-4 rounded-full font-bold text-sm hover:bg-neon-red/80 transition-colors"
            >
              <MessageCircle size={18} /> Ver P-Book funcionando
            </a>
            <a
              href="#solucion"
              className="inline-flex items-center justify-center gap-2 border border-white/20 px-8 py-4 rounded-full font-bold text-sm hover:border-white/40 transition-colors"
            >
              Cómo funciona <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      <Problemas />
      <Solucion />
      <Testimonial />

      {/* CTA Final */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
            Escríbeme y te lo muestro{' '}
            <span className="text-neon-red">con tu negocio adentro</span>
          </h2>
          <p className="text-gray-400 text-sm mb-8">Sin compromiso. En 5 minutos te digo si P-Book es para ti.</p>

          <a
            href={WhatsAppUrl(whatsappMsg)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-neon-red px-10 py-5 rounded-full font-bold text-lg hover:bg-neon-red/80 transition-colors shadow-[0_0_30px_rgba(255,0,51,0.3)]"
          >
            <MessageCircle size={22} /> Hablar por WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
};

export default FunnelPBook;
