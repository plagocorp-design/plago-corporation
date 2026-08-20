import React, { useState } from 'react';
import { Bot, MessageCircle, RotateCcw, Send, ShieldCheck, Zap } from 'lucide-react';
import FadeIn from './ui/FadeIn';

// Sección "#asistente" — reconstruida desde el DOM de plago.co.
// Textos copiados literalmente del sitio publicado.
//
// La lógica de IA del original no se recuperó. Esta implementación llama a Gemini
// si hay API key; si no la hay, NO inventa una respuesta: lo dice y deriva a
// WhatsApp. Un asistente que responde con texto enlatado es peor que no tenerlo.

const WHATSAPP_NUMBER = '573216886568';
const FREE_ANSWERS = 2;

const API_KEY = process.env.API_KEY;
const HAY_IA = Boolean(API_KEY);

const CONTEXTO = `Eres el asistente virtual de Plago Corporation, agencia creativa colombiana
con sede en Bogotá, fundada en 2020 por David Jaimes. Más de 30 proyectos entregados.

SERVICIOS: marketing digital, desarrollo web, apps móviles, branding, tiendas online,
software a medida, Google Ads y Meta Ads, SEO local, creación de contenido,
administración de redes sociales, producción audiovisual y automatización de WhatsApp.

PRODUCTOS PROPIOS: P-Urban (propiedad horizontal), P-Foodie (delivery), P-Call (call
center con IA), P-Creator (apps no-code), P-Suite (gestión de servicios), GDC
(certificados digitales), WhatsApp Sender, P-Quote y TuApoyoSuma+.

PLAGO ACADEMY: cursos gratuitos de IA aplicada para emprendedores y oficinistas.

REGLAS:
- Responde en español colombiano, breve (máximo 70 palabras) y concreto.
- Orienta sobre qué servicio encaja con lo que pide el usuario.
- Si preguntan precios, da rangos aproximados y aclara que el valor final depende del alcance.
- Si la consulta es compleja o quieren cerrar, invita a seguir por WhatsApp.
- No inventes casos de éxito, cifras ni clientes que no estén en este contexto.`;

const CHIPS = ['🌐 WEB', '📱 APP', '🤖 IA', '📈 MARKETING', '🎨 BRANDING', '🛒 E-COMMERCE', '🏢 SAAS', '🎓 ACADEMY'];

const BENEFICIOS = [
  { icon: <Zap size={18} />, title: '2 RESPUESTAS GRATIS', desc: 'Te orientamos sobre servicios, precios y tiempos.' },
  { icon: <MessageCircle size={18} />, title: 'DESPUÉS TE PASAMOS A WHATSAPP', desc: 'Si necesitás algo más profundo, te conectamos con el equipo y llevamos el contexto.' },
  { icon: <ShieldCheck size={18} />, title: 'SIN COMPROMISO', desc: 'Probá, preguntá todo lo que necesites. No hay letra chica.' },
];

const SALUDO =
  '¡Hola! 👋 Soy el asistente virtual de Plago Corp.\n\nTe ayudo a entender qué necesitás para tu negocio. Tengo 2 respuestas gratis por sesión. Si tu consulta es más compleja, te paso directo con el equipo por WhatsApp.\n\n¿Qué necesitás?';

type Msg = { rol: 'bot' | 'user'; texto: string };

const AsistenteSection: React.FC = () => {
  const [mensajes, setMensajes] = useState<Msg[]>([{ rol: 'bot', texto: SALUDO }]);
  const [input, setInput] = useState('');
  const [usadas, setUsadas] = useState(0);
  const [pensando, setPensando] = useState(false);

  const restantes = Math.max(0, FREE_ANSWERS - usadas);
  const agotado = restantes === 0;

  const reiniciar = () => {
    setMensajes([{ rol: 'bot', texto: SALUDO }]);
    setUsadas(0);
    setInput('');
    setPensando(false);
  };

  const responder = async (pregunta: string): Promise<string> => {
    if (!HAY_IA) {
      // Sin API key no fingimos una respuesta.
      return (
        'Ahora mismo no tengo el asistente conectado. Para no hacerte perder tiempo, ' +
        'escríbenos por WhatsApp y te responde alguien del equipo en minutos.'
      );
    }
    const { GoogleGenAI } = await import('@google/genai');
    const ai = new GoogleGenAI({ apiKey: API_KEY as string });
    const res = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `${CONTEXTO}\n\nConsulta del usuario: ${pregunta}`,
    });
    return res.text || 'No pude procesar esa consulta. ¿La reformulamos, o seguimos por WhatsApp?';
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    const texto = input.trim();
    if (!texto || agotado || pensando) return;

    setMensajes((m) => [...m, { rol: 'user', texto }]);
    setInput('');
    setPensando(true);

    let respuesta: string;
    try {
      respuesta = await responder(texto);
    } catch (err) {
      console.error('[plago] fallo del asistente', err);
      respuesta =
        'Tuve un problema para responder. Escríbenos por WhatsApp y te atendemos de una vez.';
    }

    setMensajes((m) => [...m, { rol: 'bot', texto: respuesta }]);
    setUsadas((n) => n + 1);
    setPensando(false);
  };

  const irAWhatsApp = () => {
    const contexto = mensajes.filter((m) => m.rol === 'user').map((m) => m.texto).join(' / ');
    const msg = contexto
      ? `Hola Plago Corp, vengo del asistente de la web. Consulté por: ${contexto}`
      : 'Hola Plago Corp, quiero información sobre sus servicios.';
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  };

  return (
    <section id="asistente" className="py-24 bg-black relative overflow-hidden border-t border-white/5">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Columna izquierda */}
          <FadeIn direction="right">
            <div className="space-y-6">
              <span className="inline-flex items-center gap-2 text-neon-red font-mono text-xs tracking-[0.2em] border border-neon-red/30 bg-neon-red/5 px-3 py-1 rounded-full">
                <Bot size={12} />
                ASISTENTE VIRTUAL
              </span>

              <h2 className="text-4xl md:text-6xl font-black uppercase leading-none">
                ¿Qué necesitás <br />
                <span className="text-neon-red">para tu negocio?</span>
              </h2>

              <p className="text-gray-400 text-lg max-w-md">
                Hablá con nuestro asistente y descubrí en segundos qué servicio de Plago Corp
                encaja con tu proyecto. Respondemos tus dudas al instante.
              </p>

              <div className="space-y-5 pt-2">
                {BENEFICIOS.map((b) => (
                  <div key={b.title} className="flex gap-4">
                    <div className="mt-1 w-9 h-9 shrink-0 rounded-full border border-neon-red/40 bg-neon-red/5 flex items-center justify-center text-neon-red">
                      {b.icon}
                    </div>
                    <div>
                      <h3 className="font-bold uppercase tracking-wide text-sm">{b.title}</h3>
                      <p className="text-gray-500 text-sm mt-1">{b.desc}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-4">
                {CHIPS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setInput(c.replace(/^\S+\s/, ''))}
                    className="px-3 py-1.5 text-xs font-bold tracking-wide bg-white/5 border border-white/10 rounded-full hover:border-neon-red/50 hover:text-neon-red transition-colors"
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </FadeIn>

          {/* Columna derecha: panel de chat */}
          <FadeIn direction="left">
            <div className="bg-neutral-900/40 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-sm">
              <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-neon-red/10 border border-neon-red/40 flex items-center justify-center">
                    <Bot size={16} className="text-neon-red" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Asistente Plago</p>
                    <p className="text-[10px] font-mono text-green-400 tracking-widest">
                      EN LÍNEA · {restantes} RESPUESTA{restantes === 1 ? '' : 'S'} GRATIS
                    </p>
                  </div>
                </div>
                <button
                  onClick={reiniciar}
                  className="flex items-center gap-1.5 text-[10px] font-mono text-gray-500 hover:text-white transition-colors"
                >
                  <RotateCcw size={12} /> REINICIAR
                </button>
              </div>

              <div className="p-5 space-y-4 min-h-[280px] max-h-[380px] overflow-y-auto">
                {mensajes.map((m, i) => (
                  <div key={i} className={m.rol === 'user' ? 'flex justify-end' : 'flex justify-start'}>
                    <div
                      className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm whitespace-pre-line leading-relaxed ${
                        m.rol === 'user'
                          ? 'bg-neon-red text-white rounded-br-sm'
                          : 'bg-white/5 border border-white/10 text-gray-300 rounded-bl-sm'
                      }`}
                    >
                      {m.texto}
                    </div>
                  </div>
                ))}

                {pensando && (
                  <div className="flex justify-start">
                    <div className="bg-white/5 border border-white/10 rounded-2xl rounded-bl-sm px-4 py-3 flex gap-1.5">
                      {[0, 1, 2].map((i) => (
                        <span
                          key={i}
                          className="w-1.5 h-1.5 bg-neon-red rounded-full animate-bounce"
                          style={{ animationDelay: `${i * 0.15}s` }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="px-5 pb-5 space-y-3">
                <form onSubmit={enviar} className="flex gap-2">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    disabled={agotado || pensando}
                    placeholder={agotado ? 'Seguimos por WhatsApp…' : 'Escribí tu consulta…'}
                    className="flex-1 bg-black/40 border border-white/10 rounded-full px-4 py-3 text-sm focus:outline-none focus:border-neon-red transition-colors disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={agotado || pensando || !input.trim()}
                    aria-label="Enviar consulta"
                    className="w-12 h-12 shrink-0 rounded-full bg-neon-red flex items-center justify-center disabled:opacity-40 hover:shadow-neon transition-all"
                  >
                    <Send size={16} />
                  </button>
                </form>

                {agotado ? (
                  <button
                    onClick={irAWhatsApp}
                    className="w-full py-3 rounded-full bg-[#25D366] text-white font-bold uppercase text-xs tracking-widest hover:brightness-110 transition-all"
                  >
                    Continuar por WhatsApp
                  </button>
                ) : (
                  <p className="text-center text-[10px] font-mono text-gray-600 tracking-widest">
                    TE QUEDAN {restantes} RESPUESTA{restantes === 1 ? '' : 'S'} GRATIS
                  </p>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default AsistenteSection;
