import React from 'react';
import { motion } from 'framer-motion';
import { Globe, TrendingUp, Rocket, ArrowRight, MessageCircle, XCircle, CheckCircle2 } from 'lucide-react';
import Seo from '../seo/Seo';

const WhatsAppUrl = (msg: string) =>
  `https://wa.me/573216886568?text=${encodeURIComponent(msg)}`;

const AntesDespues: React.FC = () => {
  const antes = [
    'Página bonita que no genera clientes',
    'Visitas que entran y se van',
    'Dominio que renuevas por costumbre',
    'Sin camino hacia la venta',
  ];
  const despues = [
    'Página que convierte visitas en leads',
    'Embudo claro: descubrimiento → contacto → venta',
    'CTAs estratégicos en cada sección',
    'Métricas que se pueden medir',
  ];

  return (
    <section className="py-16 bg-black">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6">
            <h3 className="font-bold text-red-400 uppercase text-sm mb-4 flex items-center gap-2">
              <XCircle size={18} /> Tu página actual
            </h3>
            <div className="space-y-3">
              {antes.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <XCircle size={14} className="text-red-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-400">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-green-500/5 border border-green-500/20 rounded-2xl p-6">
            <h3 className="font-bold text-green-400 uppercase text-sm mb-4 flex items-center gap-2">
              <CheckCircle2 size={18} /> Con Plago Corp
            </h3>
            <div className="space-y-3">
              {despues.map((item, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2 size={14} className="text-green-400 mt-0.5 flex-shrink-0" />
                  <span className="text-sm text-gray-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Servicios: React.FC = () => {
  const items = [
    { icon: Globe, title: 'Recuperamos tu web', desc: 'Si ya tienes una página que no funciona, la tomamos y la convertimos en una máquina de vender. Sin empezar de cero.' },
    { icon: TrendingUp, title: 'Construimos desde cero', desc: 'Pensada para convertir desde el primer día. Diseño, copy y embudo integrados. No solo se ve bien — vende.' },
    { icon: Rocket, title: 'Embudos de venta', desc: 'Un camino claro desde que alguien te descubre hasta que te paga. Cada click tiene un propósito.' },
  ];

  return (
    <section className="py-16 bg-black" id="servicios">
      <div className="container mx-auto px-6 max-w-2xl">
        <div className="text-center mb-10">
          <p className="text-neon-red font-mono text-[10px] tracking-[0.2em] mb-2">LO QUE HACEMOS</p>
          <h2 className="text-3xl md:text-4xl font-black uppercase">
            Tres cosas que <span className="text-neon-red">sí funcionan</span>
          </h2>
        </div>

        <div className="space-y-4">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex gap-4 bg-neutral-900/50 border border-white/10 rounded-xl p-5"
            >
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-neon-red/10 flex items-center justify-center">
                <item.icon size={20} className="text-neon-red" />
              </div>
              <div>
                <h3 className="font-bold text-sm mb-1">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FunnelPaginasWeb: React.FC = () => {
  const whatsappMsg = 'Hola Plago, vi el video de páginas web y quiero que revisen la mía.';

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title="Tu Página Web No Vende | Plago Corp"
        description="Recuperamos webs que no funcionan, construimos las que sí venden y montamos embudos que convierten visitas en clientes. Estrategia, diseño y tecnología."
        path="/paginas-web"
        keywords="página web que no vende, desarrollo web Colombia, embudos de venta, páginas web Bogotá, agencia web"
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
              Estrategia · Diseño · Tecnología
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-black uppercase leading-tight mb-6"
          >
            ¿Llevas dos años pagando{' '}
            <span className="text-neon-red">una web que no vende?</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 text-sm leading-relaxed mb-8 max-w-lg mx-auto"
          >
            Entonces no tienes una página web. Tienes un gasto fijo. Una tarjeta de presentación digital
            que nadie visita, que no convierte y que renuevas cada año por costumbre.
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
              <MessageCircle size={18} /> Revisar mi página gratis
            </a>
            <a
              href="#servicios"
              className="inline-flex items-center justify-center gap-2 border border-white/20 px-8 py-4 rounded-full font-bold text-sm hover:border-white/40 transition-colors"
            >
              Cómo funciona <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </section>

      <AntesDespues />
      <Servicios />

      {/* CTA Final */}
      <section className="py-20 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
            Si vas a pagar por una web,{' '}
            <span className="text-neon-red">que al menos se pague sola</span>
          </h2>
          <p className="text-gray-400 text-sm mb-8">Escríbeme y te digo en 5 minutos por qué la tuya no vende.</p>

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

export default FunnelPaginasWeb;
