import React, { useState } from 'react';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { AlertTriangle, CheckCircle, Loader, Send, Terminal } from 'lucide-react';
import FadeIn from './ui/FadeIn';
import { db, isFirebaseConfigured } from '../firebase';
import { SITE } from '../seo/site';

// El formulario original era un setTimeout que fingía el envío: el visitante veía
// "Mensaje Recibido" y el mensaje no llegaba a ninguna parte.
//
// Ahora: se guarda en Firestore (colección `contact_leads`). Si Firestore falla o
// no está configurado, se deriva a WhatsApp con el mensaje ya redactado, de modo
// que un lead nunca se pierda en silencio.

const MISIONES = [
  'Desarrollo Web / App',
  'Branding & Estrategia',
  'Marketing Digital',
  'Creación de contenido',
  'Producción audiovisual',
  'Software a medida',
  'Consultoría General',
];

type Estado = 'idle' | 'enviando' | 'ok' | 'whatsapp';

const ContactForm: React.FC = () => {
  const [estado, setEstado] = useState<Estado>('idle');
  const [datos, setDatos] = useState({
    nombre: '',
    email: '',
    telefono: '',
    mision: MISIONES[0],
    mensaje: '',
  });

  const set =
    (k: keyof typeof datos) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setDatos((d) => ({ ...d, [k]: e.target.value }));

  const textoWhatsApp = () =>
    `Hola Plago Corp, soy ${datos.nombre}.\n` +
    `Tipo de proyecto: ${datos.mision}\n` +
    `Correo: ${datos.email}\n` +
    (datos.telefono ? `Teléfono: ${datos.telefono}\n` : '') +
    `\n${datos.mensaje}`;

  const abrirWhatsApp = () => {
    window.open(
      `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(textoWhatsApp())}`,
      '_blank',
      'noopener'
    );
  };

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (estado === 'enviando') return;
    setEstado('enviando');

    try {
      if (!isFirebaseConfigured) throw new Error('Firebase no configurado');
      await addDoc(collection(db, 'contact_leads'), {
        ...datos,
        origen: typeof window !== 'undefined' ? window.location.pathname : '/',
        creadoEn: serverTimestamp(),
      });
      setEstado('ok');
      setDatos({ nombre: '', email: '', telefono: '', mision: MISIONES[0], mensaje: '' });
      window.setTimeout(() => setEstado('idle'), 8000);
    } catch (err) {
      // No perdemos el lead: lo derivamos a WhatsApp con todo el contexto.
      console.error('[plago] fallo al guardar el lead, derivando a WhatsApp', err);
      setEstado('whatsapp');
    }
  };

  return (
    <section id="contact" className="py-24 bg-black relative border-t border-white/10">
      <div className="absolute left-0 top-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/diagmonds-light.png')] opacity-5 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <FadeIn direction="right">
            <div className="space-y-6">
              <div className="inline-flex items-center space-x-2 text-neon-red font-mono text-xs border border-neon-red/30 px-3 py-1 rounded-full bg-neon-red/5">
                <Terminal size={12} />
                <span>INITIATE_PROTOCOL</span>
              </div>
              <h2 className="text-4xl md:text-6xl font-black uppercase leading-none">
                Iniciar <br /> <span className="text-neon-red">Transmisión</span>
              </h2>
              <p className="text-gray-400 text-lg max-w-md">
                Cuéntanos sobre tu proyecto. Analizaremos los datos y responderemos con un plan de
                acción estratégico en menos de 24h.
              </p>

              <div className="mt-8 p-6 bg-neutral-900 border border-white/10 rounded-xl font-mono text-sm text-gray-500">
                <p>{'> System ready...'}</p>
                <p>{'> Waiting for user input...'}</p>
                {estado === 'enviando' && <p className="text-yellow-500">{'> Encrypting data packet...'}</p>}
                {estado === 'ok' && <p className="text-green-500">{'> Transmission successful.'}</p>}
                {estado === 'whatsapp' && <p className="text-yellow-500">{'> Rerouting to WhatsApp...'}</p>}
                <p className="text-neon-red animate-pulse">{'> _'}</p>
              </div>

              <div className="pt-2 space-y-1 text-sm text-gray-500">
                <p>
                  ¿Prefieres escribir directo?{' '}
                  <a
                    href={`https://wa.me/${SITE.phoneRaw}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-neon-red hover:text-white transition-colors font-bold"
                  >
                    WhatsApp {SITE.phone}
                  </a>
                </p>
                <p>
                  O al correo{' '}
                  <a href={`mailto:${SITE.email}`} className="text-neon-red hover:text-white transition-colors font-bold">
                    {SITE.email}
                  </a>
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left">
            <form
              onSubmit={enviar}
              className="space-y-8 bg-neutral-900/30 p-8 rounded-3xl border border-white/5 backdrop-blur-sm"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="group">
                  <label htmlFor="c-nombre" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-neon-red transition-colors">
                    Nombre / Codename
                  </label>
                  <input
                    id="c-nombre"
                    name="nombre"
                    required
                    type="text"
                    autoComplete="name"
                    value={datos.nombre}
                    onChange={set('nombre')}
                    className="w-full bg-transparent border-b border-gray-700 py-3 text-white focus:outline-none focus:border-neon-red transition-colors font-mono"
                    placeholder="John Doe"
                  />
                </div>
                <div className="group">
                  <label htmlFor="c-email" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-neon-red transition-colors">
                    Email Corporativo
                  </label>
                  <input
                    id="c-email"
                    name="email"
                    required
                    type="email"
                    autoComplete="email"
                    value={datos.email}
                    onChange={set('email')}
                    className="w-full bg-transparent border-b border-gray-700 py-3 text-white focus:outline-none focus:border-neon-red transition-colors font-mono"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div className="group">
                <label htmlFor="c-tel" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-neon-red transition-colors">
                  WhatsApp <span className="text-gray-700">(opcional)</span>
                </label>
                <input
                  id="c-tel"
                  name="telefono"
                  type="tel"
                  autoComplete="tel"
                  value={datos.telefono}
                  onChange={set('telefono')}
                  className="w-full bg-transparent border-b border-gray-700 py-3 text-white focus:outline-none focus:border-neon-red transition-colors font-mono"
                  placeholder="+57 300 000 0000"
                />
              </div>

              <div className="group">
                <label htmlFor="c-mision" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-neon-red transition-colors">
                  Tipo de Misión
                </label>
                <select
                  id="c-mision"
                  name="mision"
                  value={datos.mision}
                  onChange={set('mision')}
                  className="w-full bg-transparent border-b border-gray-700 py-3 text-white focus:outline-none focus:border-neon-red transition-colors font-mono appearance-none"
                >
                  {MISIONES.map((m) => (
                    <option key={m} className="bg-neutral-900">
                      {m}
                    </option>
                  ))}
                </select>
              </div>

              <div className="group">
                <label htmlFor="c-mensaje" className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2 group-focus-within:text-neon-red transition-colors">
                  Informe de Proyecto
                </label>
                <textarea
                  id="c-mensaje"
                  name="mensaje"
                  required
                  rows={4}
                  value={datos.mensaje}
                  onChange={set('mensaje')}
                  className="w-full bg-transparent border-b border-gray-700 py-3 text-white focus:outline-none focus:border-neon-red transition-colors font-mono resize-none"
                  placeholder="Describe tus objetivos..."
                />
              </div>

              {estado === 'whatsapp' ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                    <AlertTriangle size={18} className="text-yellow-500 shrink-0 mt-0.5" />
                    <p className="text-yellow-200/90 text-sm">
                      No pudimos guardar el mensaje desde la web. Te llevamos a WhatsApp con todo
                      ya escrito para que no pierdas el contacto.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={abrirWhatsApp}
                    className="w-full py-5 bg-[#25D366] text-white font-black uppercase tracking-widest rounded-lg flex items-center justify-center gap-2 hover:brightness-110 transition-all"
                  >
                    Continuar por WhatsApp <Send size={18} />
                  </button>
                </div>
              ) : (
                <button
                  type="submit"
                  disabled={estado === 'enviando'}
                  className={`group w-full py-5 font-black uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 rounded-lg ${
                    estado === 'ok'
                      ? 'bg-green-500 text-white'
                      : 'bg-white text-black hover:bg-neon-red hover:text-white'
                  }`}
                >
                  {estado === 'idle' && (
                    <>
                      <span>Enviar Datos</span>
                      <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                  {estado === 'enviando' && (
                    <>
                      <span>Procesando...</span>
                      <Loader size={18} className="animate-spin" />
                    </>
                  )}
                  {estado === 'ok' && (
                    <>
                      <span>Mensaje Recibido</span>
                      <CheckCircle size={18} />
                    </>
                  )}
                </button>
              )}
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
