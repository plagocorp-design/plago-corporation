import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, CreditCard, Server, Sparkles } from 'lucide-react';
import { COMBOS, MANTENIMIENTO } from '../data/combos';
import { getServicio } from '../data/servicios';
import Seo from '../seo/Seo';
import { META_ESTATICAS } from '../seo/meta';
import { SITE } from '../seo/site';
import { breadcrumbs, faq, graph, organization } from '../seo/schema';

// Página comercial de combos y mantenimiento. Es la herramienta de venta puerta
// a puerta: un solo enlace con precios, cuotas y qué incluye cada paquete.
const Combos: React.FC = () => {
  const faqItems = [
    {
      q: '¿Puedo pagar por cuotas?',
      a: 'Sí. Todos los combos se pueden dividir: 40% al iniciar, 30% al aprobar el diseño y 30% contra entrega, o en cuotas mensuales junto con el plan de mantenimiento. Sin intereses ni entidades de por medio.',
    },
    {
      q: '¿El dominio queda a mi nombre?',
      a: 'Sí, siempre. Registramos el dominio con tus datos como titular y nosotros lo administramos. Si algún día decides irte, te llevas todo sin pedirnos permiso.',
    },
    {
      q: '¿Qué pasa después del primer año con el hosting?',
      a: 'El primer año va incluido en el combo. A partir del mes 13 continúas con un plan de mantenimiento desde $80.000 al mes, que cubre hosting, dominio, certificado de seguridad y copias de respaldo. Sin ese plan la página deja de estar en línea.',
    },
    {
      q: '¿Y si ya tengo logo?',
      a: 'Lo revisamos: si está en buen estado y tienes los archivos vectoriales, descontamos esa parte del combo. Si solo tienes una imagen pixelada de WhatsApp, conviene rehacerlo — y por eso va incluido.',
    },
    {
      q: '¿Cuánto se demora?',
      a: 'El Arranque Local está listo en 2 semanas. Marca Nueva entre 3 y 4 semanas. Renovación entre 5 y 8 semanas. Los tiempos corren desde que apruebas el diseño, no desde la firma.',
    },
  ];

  const jsonLd = graph(
    organization(),
    breadcrumbs([
      { name: 'Inicio', path: '/' },
      { name: 'Combos', path: '/combos' },
    ]),
    faq(faqItems),
    {
      '@type': 'ItemList',
      itemListElement: COMBOS.map((c, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: c.nombre,
        url: `${SITE.url}/combos#${c.slug}`,
      })),
    }
  );

  const wa = (texto: string) =>
    `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(texto)}`;

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo
        title={META_ESTATICAS['/combos'].title}
        description={META_ESTATICAS['/combos'].description}
        path="/combos"
        keywords="combo página web y logo, paquete marca y web Colombia, página web económica Bogotá, logo y sitio web precio"
        jsonLd={jsonLd}
      />

      <div className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-white/10 py-4">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft size={16} />
            <span className="text-sm font-bold uppercase tracking-wide">Volver al sitio</span>
          </Link>
          <Link to="/" className="text-xl font-black tracking-tighter uppercase">
            Plago <span className="text-neon-red">Corp.</span>
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="pt-32 pb-16 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle at 50% 0%, #ff0033 0%, transparent 55%)' }}
        />
        <div className="container mx-auto px-6 relative z-10 text-center">
          <span className="inline-flex items-center gap-2 text-neon-red font-mono text-xs tracking-[0.3em] border border-neon-red/30 bg-neon-red/5 px-4 py-1.5 rounded-full mb-6">
            <Sparkles size={12} /> COMBOS
          </span>
          <h1 className="text-5xl md:text-7xl font-black uppercase leading-none mb-6">
            Todo junto, <br />
            <span className="text-neon-red">más barato.</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Tu negocio no necesita "una página". Necesita existir en internet: marca, web y
            aparecer en Google. Lo armamos completo y lo pagas por cuotas.
          </p>
        </div>
      </section>

      {/* Combos */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {COMBOS.map((c) => (
              <div
                key={c.slug}
                id={c.slug}
                className={`rounded-3xl p-7 flex flex-col scroll-mt-24 ${
                  c.destacado
                    ? 'bg-neon-red/10 border-2 border-neon-red shadow-neon'
                    : 'bg-neutral-900/40 border border-white/10'
                }`}
              >
                {c.destacado && (
                  <span className="self-start text-[9px] font-black uppercase tracking-widest bg-neon-red text-white px-2.5 py-1 rounded-full mb-4">
                    El más pedido
                  </span>
                )}

                <h2 className="text-2xl font-black uppercase leading-tight">{c.nombre}</h2>
                <p className="text-neon-red text-sm mt-1 mb-4">{c.gancho}</p>

                <div className="mb-1">
                  <span className="text-gray-600 line-through text-sm">{c.precioSuelto}</span>
                  <span className="ml-2 text-[10px] font-black uppercase tracking-widest bg-white/10 px-2 py-0.5 rounded-full text-gray-300">
                    -{c.ahorro}
                  </span>
                </div>
                <p className="text-4xl font-black text-neon-red">{c.precioCombo}</p>
                <p className="text-[11px] font-mono text-gray-500 mb-4 flex items-center gap-1.5">
                  <CreditCard size={11} /> o {c.cuotas}
                </p>

                <p className="text-gray-400 text-sm leading-relaxed mb-5">{c.descripcion}</p>

                <ul className="space-y-2 flex-1">
                  {c.incluye.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                      <Check size={14} className="text-neon-red mt-0.5 shrink-0" /> {i}
                    </li>
                  ))}
                </ul>

                <p className="text-gray-600 text-xs mt-5 pt-4 border-t border-white/10">
                  <span className="text-gray-500 font-bold">Ideal para: </span>
                  {c.paraQuien}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-4">
                  {c.servicios.map((s) => {
                    const serv = getServicio(s);
                    return serv ? (
                      <Link
                        key={s}
                        to={`/servicios/${s}`}
                        className="text-[10px] font-bold uppercase tracking-wider px-2 py-1 bg-white/5 border border-white/10 rounded text-gray-500 hover:text-neon-red hover:border-neon-red/40 transition-colors"
                      >
                        {serv.nombre}
                      </Link>
                    ) : null;
                  })}
                </div>

                <a
                  href={wa(`Hola Plago Corp, me interesa el combo ${c.nombre} (${c.precioCombo}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 py-3.5 rounded-full text-center font-bold uppercase text-xs tracking-widest transition-all ${
                    c.destacado
                      ? 'bg-neon-red text-white hover:shadow-neon-strong'
                      : 'border border-white/20 hover:bg-white hover:text-black'
                  }`}
                >
                  Lo quiero
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mantenimiento */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-5xl">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 text-neon-red font-mono text-xs tracking-[0.25em] border border-neon-red/30 bg-neon-red/5 px-4 py-1.5 rounded-full mb-5">
              <Server size={12} /> DESPUÉS DEL PRIMER AÑO
            </span>
            <h2 className="text-3xl md:text-4xl font-black uppercase mb-4">
              Tu página, siempre en línea
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              El primer año de hosting y dominio va incluido en el combo. A partir del mes 13
              eliges un plan que cubre todo lo técnico para que tú solo te ocupes de tu negocio.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MANTENIMIENTO.map((p) => (
              <div
                key={p.nombre}
                className={`rounded-2xl p-6 flex flex-col ${
                  p.destacado
                    ? 'bg-neon-red/10 border-2 border-neon-red'
                    : 'bg-neutral-900/40 border border-white/10'
                }`}
              >
                <h3 className="font-black uppercase text-lg">{p.nombre}</h3>
                <p className="text-3xl font-black text-neon-red mt-1">{p.precio}</p>
                <p className="text-[11px] font-mono text-gray-500 mb-4">COP / mes</p>
                <p className="text-gray-400 text-sm mb-4">{p.para}</p>
                <ul className="space-y-2 flex-1">
                  {p.incluye.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-gray-300 text-sm">
                      <Check size={13} className="text-neon-red mt-0.5 shrink-0" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-center text-gray-600 text-xs mt-8 max-w-2xl mx-auto">
            El dominio queda registrado a tu nombre, no al nuestro. Si algún día quieres
            trabajar con otro proveedor, te llevas todo sin trámites ni permisos.
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-14 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-2xl md:text-3xl font-black uppercase mb-8">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {faqItems.map((f) => (
              <details
                key={f.q}
                className="group bg-neutral-900/40 border border-white/10 rounded-2xl p-6 hover:border-neon-red/40 transition-colors"
              >
                <summary className="font-bold cursor-pointer list-none flex justify-between items-start gap-4">
                  {f.q}
                  <span className="text-neon-red shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-gray-400 text-sm leading-relaxed mt-4">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 border-t border-white/5">
        <div className="container mx-auto px-6 max-w-3xl text-center">
          <h2 className="text-2xl md:text-4xl font-black uppercase mb-4">
            ¿Tu caso no encaja en ningún combo?
          </h2>
          <p className="text-gray-400 mb-8">
            Cuéntanos qué tienes y qué te falta. Armamos el paquete a tu medida y a tu presupuesto.
          </p>
          <a
            href={wa('Hola Plago Corp, quiero armar un combo a la medida de mi negocio.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-neon-red text-white font-bold uppercase tracking-widest text-sm rounded-full hover:shadow-neon-strong transition-all"
          >
            Armar mi combo <ArrowRight size={16} />
          </a>
        </div>
      </section>
    </div>
  );
};

export default Combos;
