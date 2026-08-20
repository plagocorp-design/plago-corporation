import React from 'react';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';

/*
  P-Urban · Landing dedicada (no plantilla).
  Concepto: "el libro de portería / registro oficial".
  Tapas de papel, tinta, sellos y timbres — nada de dashboard genérico.
  Cada afirmación sobre el producto corresponde a lo que hoy está construido
  y operando (paquetes con aviso y confirmación, parqueadero con cobro,
  reservas de zonas con asistencia, noticias, roles y trazabilidad).
  Lo que NO existe (asambleas, contabilidad, visitas peatonales) se dice
  con franqueza: eso es lo que le da credibilidad a la página.
*/

const MONO = "font-['JetBrains_Mono',monospace]";
const SERIF = "font-['Fraunces',serif]";

const wa = (msg: string) =>
  `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(msg)}`;

const WA_DEMO =
  'Hola, quiero agendar una demo de P-Urban para mi conjunto. El conjunto tiene ___ unidades y hoy operamos con Excel + cuaderno de portería.';

const Stamp: React.FC<{ label: string; className?: string }> = ({ label, className = '' }) => (
  <span
    aria-hidden
    className={`inline-block rotate-[-7deg] select-none text-[11px] font-black tracking-[0.22em] ${MONO} text-[#C63D2F]`}
    style={{ WebkitTextStroke: '0.6px rgba(198,61,47,0.7)' }}
  >
    {label}
  </span>
);

const Strings: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <div
    className={`flex flex-wrap items-baseline gap-x-[0.24em] leading-[0.98] ${className}`}
  >
    {children}
  </div>
);

const Word: React.FC<{ children: React.ReactNode; className?: string }> = ({
  children,
  className = '',
}) => (
  <span className={`inline-block whitespace-nowrap ${className}`}>{children}</span>
);

const Pink: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <Word className={`${SERIF} italic text-[#B5492F]`}>{children}</Word>
);

const PainRow: React.FC<{ n: string; text: string }> = ({ n, text }) => (
  <div className="flex items-start gap-4 py-4 border-b border-[#D8CFBC]">
    <span className={`text-xs tracking-widest ${MONO} text-[#8A7F6B] pt-0.5`}>{n}</span>
    <p className="text-[#1B1610] font-medium text-base sm:text-lg leading-snug flex-1">
      {text}
    </p>
  </div>
);

const Area: React.FC<{
  code: string;
  name: string;
  desc: string;
  proof: string;
}> = ({ code, name, desc, proof }) => (
  <div className="border border-[#C9BEAA] bg-[#FBF7EF] p-5 sm:p-6 rounded-none shadow-[5px_5px_0_#1B1610]">
    <div className="flex items-center justify-between gap-4 mb-3">
      <span className={`text-[11px] tracking-[0.2em] ${MONO} text-[#C63D2F]`}>{code}</span>
      <span className="text-lg leading-none text-[#1B1610]">→</span>
    </div>
    <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#1B1610] mb-2">{name}</h3>
    <p className="text-[#4C4436] text-[15px] leading-relaxed mb-4">{desc}</p>
    <p className={`text-[12px] leading-relaxed ${MONO} text-[#6E6453] border-t border-dashed border-[#C9BEAA] pt-3`}>
      {proof}
    </p>
  </div>
);

const LedgerRow: React.FC<{
  a: string;
  b: string;
  check?: React.ReactNode;
}> = ({ a, b, check }) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 sm:gap-8 border-b border-[#D8CFBC] py-4">
    <span className="text-sm sm:text-[15px] text-[#4C4436] leading-snug pb-2 sm:pb-0">{a}</span>
    <span className={`text-sm sm:text-[15px] font-semibold text-[#1B1610] leading-snug flex items-start gap-2`}>
      {check && <span className="text-[#C63D2F] text-base leading-none mt-0.5">{check}</span>}
      {b}
    </span>
  </div>
);

const Faq: React.FC<{ q: string; a: React.ReactNode }> = ({ q, a }) => (
  <details className="group border-b border-[#D8CFBC] py-4 open:pb-6">
    <summary className="flex items-center justify-between gap-6 cursor-pointer list-none select-none">
      <span className="text-lg sm:text-xl font-bold text-[#1B1610] leading-snug">{q}</span>
      <span className="shrink-0 text-[#8A7F6B] group-open:text-[#C63D2F] text-2xl leading-none translate-y-[-2px]">
        <span className="inline-block group-open:hidden">+</span>
        <span className="hidden group-open:inline-block">—</span>
      </span>
    </summary>
    <div className="mt-3 text-[#4C4436] leading-relaxed text-[15px] max-w-2xl">{a}</div>
  </details>
);

const PUrbanLanding: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#F4EFE6] text-[#1B1610] font-spartan overflow-x-hidden">
      <Seo
        title="P-Urban | Software de Propiedad Horizontal para administradores y consejos"
        description="P-Urban registra la operación diaria del conjunto: paquetes con aviso y confirmación, parqueadero de visitantes con cobro, reservas de zonas con asistencia, noticias y trazabilidad. Diseñado para la propiedad horizontal bajo la Ley 675. En operación inicial: tomamos los primeros conjuntos de 2026."
        path="/p-urban"
        keywords="software propiedad horizontal Colombia, Ley 675, administrador conjunto residencial, gestión portería, paquetes, parqueadero visitantes, reservas zonas comunes, P-Urban"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'SoftwareApplication',
          name: 'P-Urban',
          applicationCategory: 'BusinessApplication',
          operatingSystem: 'Web',
          description: 'Software de propiedad horizontal para Colombia: portería, paquetes, parqueadero, reservas, noticias y trazabilidad.',
          offers: {
            '@type': 'Offer',
            priceCurrency: 'COP',
            description: 'Presupuesto según número de unidades y módulos activos.',
            availability: 'https://schema.org/PreOrder',
          },
          author: { '@type': 'Organization', name: SITE.name, url: SITE.url },
        }}
      />

      {/* ───────────────────────── MASTHEAD ───────────────────────── */}
      <header className="sticky top-0 z-40 bg-[#F4EFE6]/95 backdrop-blur border-b border-[#1B1610]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          <a href="/" className="flex items-baseline gap-3 no-underline">
            <span className="text-xl font-black tracking-tight text-[#1B1610]">
              P-URBAN<span className="text-[#C63D2F]">.</span>
            </span>
            <span className={`hidden md:inline text-[11px] tracking-[0.18em] uppercase ${MONO} text-[#8A7F6B]`}>
              propiedad horizontal
            </span>
          </a>
          <nav className="flex items-center gap-2 sm:gap-4">
            <a href="#operacion" className={`hidden sm:inline text-[13px] tracking-wide uppercase font-semibold text-[#1B1610] hover:text-[#C63D2F] ${MONO}`}>
              Cómo opera
            </a>
            <a href="#areas" className={`hidden sm:inline text-[13px] tracking-wide uppercase font-semibold text-[#1B1610] hover:text-[#C63D2F] ${MONO}`}>
              Áreas
            </a>
            <a href="#faq" className={`hidden sm:inline text-[13px] tracking-wide uppercase font-semibold text-[#1B1610] hover:text-[#C63D2F] ${MONO}`}>
              Preguntas
            </a>
            <a
              href={wa(WA_DEMO)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#1B1610] text-[#F4EFE6] text-sm font-bold px-4 py-2 tracking-wide inline-flex items-center gap-2 hover:bg-[#C63D2F] transition-colors"
            >
              Demo de 30 min
            </a>
          </nav>
        </div>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pb-3 flex items-center justify-between gap-3">
          <p className={`text-[10px] uppercase tracking-[0.22em] ${MONO} text-[#8A7F6B]`}>
            lanzamiento 2026 · tomando los primeros conjuntos
          </p>
          <p className={`hidden sm:block text-[10px] uppercase tracking-[0.22em] ${MONO} text-[#8A7F6B]`}>
            no es una suite · es el registro del conjunto
          </p>
        </div>
      </header>

      {/* ───────────────────────── HERO ───────────────────────── */}
      <section className="relative border-b border-[#1B1610]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-16 sm:pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-0">
            {/* left */}
            <div className="lg:col-span-7 lg:pr-12">
              <p className={`text-[11px] tracking-[0.24em] uppercase ${MONO} text-[#C63D2F] mb-5`}>
                Ley 675 de 2001 · propiedad horizontal
              </p>

              <Strings className="text-[44px] sm:text-[64px] lg:text-[72px] font-black tracking-[-0.03em] text-[#1B1610] mb-6">
                <Word>Deja</Word>
                <Word>de</Word>
                <Word>perseguir</Word>
                <Word>el</Word>
                <Word className="text-[#C63D2F]">cuaderno</Word>
                <Word>de</Word>
                <Word>la</Word>
                <Word>portería.</Word>
              </Strings>

              <p className="text-lg sm:text-xl text-[#4C4436] leading-relaxed max-w-[52ch] mb-6">
                P-Urban pone en un solo registro lo que hoy vive en hojas sueltas y
                grupos de WhatsApp: paquetes, visitas en carro, parqueadero, reservas
                de zonas y noticias. Todo sale con fecha, responsable y su comprobante.
              </p>

              <p className={`text-sm leading-relaxed ${MONO} text-[#6E6453] max-w-[46ch] mb-8 border-l-2 border-[#C63D2F] pl-4`}>
                “Diseñado no para vender una suite de veinte módulos, sino para que un
                administrador responda la pregunta de siempre: ¿qué pasó aquí? con un
                clic y sin llamar a la portería.”
              </p>

              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-8">
                <a
                  href={wa(WA_DEMO)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#C63D2F] text-white font-black px-7 py-3.5 text-base tracking-wide uppercase inline-flex items-center gap-2 hover:bg-[#1B1610] transition-colors shadow-[5px_5px_0_#1B1610]"
                >
                  Agenda 30 minutos →
                </a>
                <a
                  href="#operacion"
                  className="text-[#1B1610] underline underline-offset-4 decoration-[#C63D2F] decoration-2 hover:decoration-4 font-semibold"
                >
                  Antes, mira cómo opera
                </a>
              </div>

              <p className={`text-xs tracking-[0.18em] uppercase ${MONO} text-[#8A7F6B]`}>
                sin contratos de permanencia · soporte directo con el equipo
              </p>
            </div>

            {/* right — comprobante */}
            <div className="lg:col-span-5 lg:pl-4 relative">
              <div className="relative bg-[#FFFCF3] border border-[#1B1610] shadow-[8px_8px_0_#1B1610] text-[#1B1610]">
                <div className="flex items-center justify-between border-b-2 border-dashed border-[#1B1610]/30 px-4 py-2">
                  <span className={`text-[11px] tracking-[0.2em] ${MONO}`}>RADICADO</span>
                  <span className={`text-[11px] ${MONO}`}>PQ — 03417</span>
                </div>

                <div className="p-5">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="text-sm leading-tight">
                      <p className="font-black text-[15px]">Paquete</p>
                      <p className={`text-[11px] ${MONO} text-[#6E6453] mt-1`}>2026-08-13 · 14:42</p>
                      <p className={`text-[11px] ${MONO} text-[#6E6453]`}>Recibe: Torre B · Apto 304</p>
                    </div>
                    <Stamp label="ENTREGADO" className="text-[13px]" />
                  </div>

                  <div className="aspect-[4/3] bg-[#E8E1D1] border border-[#C9BEAA] flex items-center justify-center mb-4">
                    <span className={`text-[11px] tracking-[0.2em] ${MONO} text-[#8A7F6B]`}>
                      FOTO ARR. — 1024×768
                    </span>
                  </div>

                  <div className="border-t border-dashed border-[#1B1610]/30 pt-3 grid grid-cols-2 gap-y-2 text-[13px]">
                    <span className={`text-[10px] tracking-[0.16em] ${MONO} text-[#8A7F6B]`}>AVISO</span>
                    <span className="text-right">correo → residente</span>
                    <span className={`text-[10px] tracking-[0.16em] ${MONO} text-[#8A7F6B]`}>CONFIRMA</span>
                    <span className="text-right">enlace desde el correo</span>
                    <span className={`text-[10px] tracking-[0.16em] ${MONO} text-[#8A7F6B]`}>QUEDA</span>
                    <span className="text-right">histórico auditado</span>
                  </div>

                  <p className={`text-[11px] tracking-widest ${MONO} text-[#C63D2F] mt-4`}>
                    FIRMA DEL RESIDENTE  __________________
                  </p>
                </div>
              </div>

              <p className="mt-4 text-right">
                <Stamp label="SIN APP · DESDE EL CORREO" />
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── STRIP ───────────────────────── */}
      <div className="border-b border-[#1B1610] bg-[#1B1610] text-[#F4EFE6]">
        <div className={`max-w-6xl mx-auto px-5 sm:px-8 py-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] uppercase tracking-[0.2em] ${MONO}`}>
          <span className="text-[#C63D2F]">●</span>
          <span>paquetes</span>
          <span className="text-[#C63D2F]">/</span>
          <span>visitas vehiculares</span>
          <span className="text-[#C63D2F]">/</span>
          <span>parqueadero</span>
          <span className="text-[#C63D2F]">/</span>
          <span>zonas comunes</span>
          <span className="text-[#C63D2F]">/</span>
          <span>noticias</span>
          <span className="text-[#C63D2F]">/</span>
          <span>acceso por rol</span>
        </div>
      </div>

      {/* ───────────────────────── 01 · EL PROBLEMA ───────────────────────── */}
      <section className="border-b border-[#1B1610]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex items-baseline gap-4 mb-6">
            <span className={`text-xs tracking-[0.24em] ${MONO} text-[#C63D2F]`}>01</span>
            <span className={`text-xs tracking-[0.24em] uppercase ${MONO} text-[#8A7F6B]`}>el caos diario</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 mb-10">
            <div className="lg:col-span-7">
              <h2 className={`text-3xl sm:text-4xl font-black tracking-[-0.02em] leading-[1.05] text-[#1B1610] mb-10`}>
                <Strings>
                  <Word>¿Le</Word>
                  <Word>suena</Word>
                  <Pink>familiar</Pink>
                  <Word>?</Word>
                </Strings>
              </h2>
              <div className={`text-xs tracking-[0.2em] uppercase ${MONO} text-[#8A7F6B] mb-4`}>
                cuadro clínico típico — marque los que padece
              </div>
              <div className="border-t border-[#D8CFBC]">
                <PainRow n="01" text="El paquete llegó hace once días y nadie sabe dónde está. Resultado: culpables repartidos entre tres guardas." />
                <PainRow n="02" text="Diez carros entran a la vez el domingo y no queda registro de quién es, a qué torre va ni cuándo salió." />
                <PainRow n="03" text="La cancha se reserva en el grupo de WhatsApp y el mismo sábado hay dos familias armando el evento." />
                <PainRow n="04" text="El consejo pide el histórico y no hay: el dato vive en la cabeza del administrador." />
                <PainRow n="05" text="El informe de fin de mes se arma en Excel la última noche y aun así queda con errores." />
              </div>
            </div>
            <div className="lg:col-span-5 lg:pt-2">
              <div className="bg-[#1B1610] text-[#F4EFE6] p-7 sm:p-9 shadow-[5px_5px_0_#C63D2F]">
                <p className={`text-[11px] tracking-[0.24em] uppercase ${MONO} text-[#C63D2F] mb-6`}>
                  diagnóstico
                </p>
                <p className="text-xl sm:text-2xl leading-snug text-[#F4EFE6]">
                  Esto no es falta de disciplina del portero ni de los residentes.
                  <br className="hidden sm:block" />
                  <br className="hidden sm:block" />
                  Es que el conjunto no tiene <Pink>un registro único</Pink>.
                  Mientras los datos vivan repartidos, nadie puede exigir rigor.
                </p>
              </div>

              <p className="mt-6 text-[15px] leading-relaxed text-[#4C4436]">
                P-Urban no promete cambiar la cultura del conjunto. Cambia el soporte:
                donde había papel y memoria, hay un registro que no se borra, con hora,
                responsable y comprobante.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── 02 · ASÍ OPERA ───────────────────────── */}
      <section id="operacion" className="border-b border-[#1B1610] bg-[#EAE3D4]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex items-baseline gap-4 mb-4">
            <span className={`text-xs tracking-[0.24em] ${MONO} text-[#C63D2F]`}>02</span>
            <span className={`text-xs tracking-[0.24em] uppercase ${MONO} text-[#8A7F6B]`}>así opera · un paquete, de arriba a abajo</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B1610] mb-3">
            No un demo: un recorrido completo
          </h2>
          <p className="text-[15px] sm:text-base text-[#4C4436] max-w-[58ch] mb-12">
            Siga un paquete desde que llega a portería hasta que queda archivado.
            Este flujo está construido y operando — es la primera vez que el conjunto
            tiene un comprobante por cada pieza de correspondencia.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-[#C9BEAA] border border-[#C9BEAA]">
            {[
              { t: 'Llega', d: 'El portero lo radica con foto del estado y datos de entrega.', x: 'RADICADO + FOTO' },
              { t: 'Se avisa', d: 'El residente recibe aviso al correo. No hay que llamar por radio.', x: 'CORREO AL RESIDENTE' },
              { t: 'Se entrega', d: 'Entrega registrada con responsable y hora exacta.', x: 'ENTREGA · QUIÉN · CUÁNDO' },
              { t: 'Se confirma', d: 'El residente confirma con un enlace desde el mismo correo.', x: 'CONFIRMACIÓN' },
              { t: 'Queda', d: 'Histórico que el consejo puede revisar cuando quiera.', x: 'HISTÓRICO AUDITADO' },
            ].map((s, i) => (
              <div key={i} className="bg-[#FBF7EF] p-5 min-h-[190px] flex flex-col">
                <span className={`text-[11px] tracking-[0.2em] ${MONO} text-[#C63D2F] mb-3`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="text-lg font-black text-[#1B1610] mb-2">{s.t}</h3>
                <p className="text-[13px] leading-relaxed text-[#4C4436] flex-1">{s.d}</p>
                <span className={`mt-4 text-[10px] tracking-[0.16em] ${MONO} text-[#6E6453] border-t border-dashed border-[#C9BEAA] pt-2`}>
                  {s.x}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── 03 · ÁREAS ───────────────────────── */}
      <section id="areas" className="border-b border-[#1B1610]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex items-baseline gap-4 mb-3">
            <span className={`text-xs tracking-[0.24em] ${MONO} text-[#C63D2F]`}>03</span>
            <span className={`text-xs tracking-[0.24em] uppercase ${MONO} text-[#8A7F6B]`}>qué hace cada área</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B1610] mb-4">
            Todo lo que un conjunto registra, en un solo lugar
          </h2>
          <p className="text-[15px] sm:text-base text-[#4C4436] max-w-[60ch] mb-12">
            Sin prometer veinte módulos que no existen. Estas son las áreas que hoy
            operan con P-Urban — y cada una entrega un comprobante.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 gap-y-8">
            <Area
              code="POR-01 · CORRESPONDENCIA"
              name="Paquetes con aviso"
              desc="Radicado con foto, aviso automático al correo del residente y confirmación de entrega registrada. El paquete no vuelve a desaparecer."
              proof="prueba: el residente confirma desde el enlace del correo · no necesita app"
            />
            <Area
              code="PAR-02 · VISITANTES EN CARRO"
              name="Parqueadero con cobro"
              desc="Entrada con placa, tipo de vehículo, visitante y torre-apartamento. Tarifa de carro/moto, cobro en portería y salida con recibo."
              proof="prueba: cada entrada/salida queda con hora y responsable"
            />
            <Area
              code="ZON-03 · ZONAS COMUNES"
              name="Reservas de zonas"
              desc="Reservas de salón, cancha o BBQ con fecha y hora, confirmación y cancelación por correo, y registro de asistencia del instructor."
              proof="prueba: sin doble reserva · confirmación llega al correo"
            />
            <Area
              code="COM-04 · ANUNCIOS"
              name="Noticias del conjunto"
              desc="El administrador publica avisos e información oficial. Los que quieran, reciben el aviso en su correo y pueden darse de baja cuando quieran."
              proof="prueba: baja de suscripción en un clic desde el mismo correo"
            />
            <Area
              code="EQU-05 · ACCESO"
              name="Roles y credenciales"
              desc="Administrador, portero, instructor, residente y administradora. Cada quien ve solo lo suyo; las cuentas se crean con contraseña temporal enviada por correo."
              proof="prueba: portero no ve cifras · residente no ve portería"
            />
            <Area
              code="TRA-06 · RASTRO"
              name="Quién, qué, cuándo"
              desc="Cada registro guarda quién lo creó y cuándo se modificó. Es el soporte documental que el administrador necesita ante el consejo o un reclamo."
              proof="prueba: histórico no se borra · no se edita en silencio"
            />
          </div>

          <div className="mt-12 border-t-2 border-[#1B1610] pt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-4 text-[14px]">
            <p className={`${MONO} text-[12px] tracking-widest uppercase text-[#8A7F6B]`}>
              ¿administra varios conjuntos?
            </p>
            <p className="text-[#1B1610] font-semibold leading-snug">
              La cuenta de administradora maneja varios conjuntos desde un mismo panel,
              cada uno con sus porteros, zonas y registros separados.
            </p>
          </div>
        </div>
      </section>

      {/* ───────────────────────── 04 · HONESTIDAD ───────────────────────── */}
      <section className="border-b border-[#1B1610] bg-[#1B1610] text-[#F4EFE6]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className={`text-[11px] tracking-[0.24em] uppercase ${MONO} text-[#C63D2F] mb-4`}>
              04 · nada de promesas vacías
            </p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] leading-[1.05] mb-6">
              Qué hay — y qué no hay todavía. Sin letra pequeña.
            </h2>
            <p className="text-[15px] sm:text-base text-[#D8CFBC] leading-relaxed max-w-[50ch]">
              P-Urban está en operación inicial. Tomamos los primeros conjuntos de 2026
              y su retroalimentación define el siguiente módulo que construimos, y el
              orden en que lo construimos.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="border border-[#C63D2F] p-6">
              <p className={`text-[11px] tracking-[0.2em] uppercase ${MONO} text-[#C63D2F] mb-4`}>
                ✓ hoy funciona
              </p>
              <ul className="space-y-3 text-[15px] text-[#F4EFE6]">
                <li>Paquetes con foto, aviso y confirmación</li>
                <li>Parqueadero visitante con cobro</li>
                <li>Reservas de zonas con confirmación y asistencia</li>
                <li>Noticias del conjunto con baja de suscripción</li>
                <li>Roles, contraseñas temporales y multi-conjunto</li>
                <li>Registro con responsable, hora y comprobante</li>
              </ul>
            </div>
            <div className="border border-[#6E6453] p-6 opacity-90">
              <p className={`text-[11px] tracking-[0.2em] uppercase ${MONO} text-[#8A7F6B] mb-4`}>
                ✗ está en el roadmap
              </p>
              <ul className="space-y-3 text-[15px] text-[#D8CFBC]">
                <li>Asambleas con quórum y votación</li>
                <li>Contabilidad, cartera y cobros</li>
                <li>Registro peatonal de visitas por QR</li>
                <li>App nativa</li>
              </ul>
              <p className="mt-5 text-[13px] text-[#8A7F6B] leading-relaxed">
                Si alguna de estas es tu prioridad, la conversación es otra: te decimos
                cuánto y en qué plazo la construimos.
              </p>
            </div>
            <p className={`sm:col-span-2 text-[13px] ${MONO} text-[#8A7F6B]`}>
              no editamos testimonios que no tenemos · cuando haya conjuntos operando,
              hablarán ellos
            </p>
          </div>
        </div>
      </section>

      {/* ───────────────────────── 05 · COMPARATIVA ───────────────────────── */}
      <section className="border-b border-[#1B1610]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex items-baseline gap-4 mb-3">
            <span className={`text-xs tracking-[0.24em] ${MONO} text-[#C63D2F]`}>05</span>
            <span className={`text-xs tracking-[0.24em] uppercase ${MONO} text-[#8A7F6B]`}>el combo de siempre vs. p-urban</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B1610] mb-4">
            Nuestro competidor no es otro software: es el papel
          </h2>
          <p className="text-[15px] sm:text-base text-[#4C4436] max-w-[60ch] mb-12">
            En la mayoría de conjuntos la operación vive en Excel, el cuaderno de
            portería y un grupo de WhatsApp. Así se ve la diferencia.
          </p>

          <div className="border-2 border-[#1B1610] bg-[#FBF7EF] shadow-[6px_6px_0_#1B1610]">
            <div className="grid grid-cols-1 sm:grid-cols-2 border-b-2 border-[#1B1610]">
              <div className="p-4 sm:p-5">
                <span className={`text-[11px] tracking-[0.2em] ${MONO} text-[#8A7F6B]`}>×</span>
                <span className="ml-2 text-sm font-bold uppercase tracking-wide text-[#8A7F6B]">el combo actual</span>
              </div>
              <div className="p-4 sm:p-5 border-t-2 sm:border-t-0 sm:border-l-2 border-dashed border-[#1B1610]/40 bg-[#1B1610]">
                <span className={`text-[11px] tracking-[0.2em] ${MONO} text-[#C63D2F]`}>✓</span>
                <span className="ml-2 text-sm font-bold uppercase tracking-wide text-[#F4EFE6]">P-Urban</span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2">
              <div className="p-4 sm:p-5">
                <LedgerRow a="El paquete" b="a dónde quedó lo sabe “el guarda”" />
                <LedgerRow a="La visita" b="entró y no quedó constancia" />
                <LedgerRow a="La reserva" b="se logra vociferando más fuerte" />
                <LedgerRow a="El informe" b="se arma a mano el último día" />
                <LedgerRow a="El historial" b="depende de la memoria del administrador" />
              </div>
              <div className="p-4 sm:p-5 border-t-2 sm:border-t-0 sm:border-l-2 border-dashed border-[#1B1610]/40">
                <LedgerRow a="El paquete" b="radicado, avisado, confirmado y archivado" check="✓" />
                <LedgerRow a="La visita en carro" b="placa, torre y apartamento, con cobro si aplica" check="✓" />
                <LedgerRow a="La reserva" b="confirmada con hora exacta y asistencia" check="✓" />
                <LedgerRow a="El informe" b="sale del registro, no de la memoria" check="✓" />
                <LedgerRow a="El historial" b="queda, sin ediciones en silencio" check="✓" />
              </div>
            </div>
          </div>

          <p className="mt-6 text-[13px] text-[#6E6453] leading-relaxed">
            Hay otros softwares de propiedad horizontal. La diferencia de P-Urban es
            que no compite en el catálogo: compite en lo que de verdad está construido,
            desplegado y operando hoy en conjuntos reales.
          </p>
        </div>
      </section>

      {/* ───────────────────────── 06 · INVERSIÓN ───────────────────────── */}
      <section className="border-b border-[#1B1610] bg-[#EAE3D4]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex items-baseline gap-4 mb-3">
            <span className={`text-xs tracking-[0.24em] ${MONO} text-[#C63D2F]`}>06</span>
            <span className={`text-xs tracking-[0.24em] uppercase ${MONO} text-[#8A7F6B]`}>inversión</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            <div>
              <h2 className="text-3xl sm:text-4xl font-black tracking-[-0.02em] text-[#1B1610] mb-4">
                El precio depende del conjunto — no de un catálogo
              </h2>
              <p className="text-[15px] sm:text-base text-[#4C4436] leading-relaxed mb-8">
                Copiar y pegar una tarifa genérica no le sirve a un conjunto de 40
                apartamentos ni a una urbanización de 800. Por eso el presupuesto se
                arma con dos datos: cuántas unidades y qué áreas activamos.
              </p>
            </div>
            <div>
              <div className="border border-[#1B1610] bg-[#FBF7EF] shadow-[5px_5px_0_#1B1610] p-6 sm:p-8">
                <p className={`text-[11px] tracking-[0.2em] uppercase ${MONO} text-[#8A7F6B] mb-3`}>
                  lo que influye en el valor
                </p>
                <div className="space-y-3 text-[15px] text-[#1B1610]">
                  <p className="flex justify-between gap-6 border-b border-dashed border-[#C9BEAA] pb-2">
                    <span>Número de unidades</span><span className={MONO}>40 … 800+</span>
                  </p>
                  <p className="flex justify-between gap-6 border-b border-dashed border-[#C9BEAA] pb-2">
                    <span>Áreas activas</span><span className={MONO}>portería · parqueo · zonas · noticias</span>
                  </p>
                  <p className="flex justify-between gap-6 border-b border-dashed border-[#C9BEAA] pb-2">
                    <span>Implementación</span><span className={MONO}>carga de residentes y porteros, capacitación</span>
                  </p>
                  <p className="flex justify-between gap-6 border-b border-dashed border-[#C9BEAA] pb-2">
                    <span>Modalidad</span><span className={MONO}>mensual por unidad o única</span>
                  </p>
                  <p className="flex justify-between gap-6 pb-1">
                    <span>Primer conjunto de cada zona</span><span className={MONO}>(lo hablamos)</span>
                  </p>
                </div>
                <a
                  href={wa(WA_DEMO)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 block w-full bg-[#C63D2F] text-white font-black text-center py-3.5 uppercase tracking-wide hover:bg-[#1B1610] transition-colors"
                >
                  Cuéntanos tu conjunto →
                </a>
                <p className={`mt-3 text-center text-[11px] ${MONO} text-[#6E6453]`}>
                  respondemos en horario hábil · sin compromiso
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ───────────────────────── 07 · FAQ ───────────────────────── */}
      <section id="faq" className="border-b border-[#1B1610]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="flex items-baseline gap-4 mb-8">
            <span className={`text-xs tracking-[0.24em] ${MONO} text-[#C63D2F]`}>07</span>
            <span className={`text-xs tracking-[0.24em] uppercase ${MONO} text-[#8A7F6B]`}>preguntas sin rodeos</span>
          </div>

          <Faq
            q="¿Está listo o es humo?"
            a={
              <>
                Está operando en conjuntos de prueba reales. Esta página le dice
                exactamente qué está hecho y qué no. El roadmap está a la vista, en la
                sección 04, porque la credibilidad se gana con lo que se puede verificar.
              </>
            }
          />
          <Faq
            q="¿Cómo entra el residente? ¿Instala una app?"
            a={
              <>
                Entra por el navegador del celular con un enlace personalizado del
                conjunto. La cuenta se activa con una contraseña temporal que llega por
                correo. Para confirmar un paquete ni siquiera necesita entrar: lo hace
                desde el enlace del aviso.
              </>
            }
          />
          <Faq
            q="¿La portería va a saber usar esto?"
            a={
              <>
                El portero hace tres acciones: radicar un paquete, registrar la entrada
                de un carro y cobrar si aplica. Esas tres pantallas fueron diseñadas
                para una persona que hoy trabaja con un cuaderno. La implementación
                incluye la capacitación del portero en sitio o por pantalla compartida.
              </>
            }
          />
          <Faq
            q="¿Y las visitas que llegan a pie, sin carro?"
            a={
              <>
                Hoy registramos la visita vehicular (placa, torre y apartamento). El
                registro peatonal con QR está en el roadmap y trabajamos en él con
                retroalimentación de los primeros conjuntos.
              </>
            }
          />
          <Faq
            q="¿Asambleas y contabilidad están incluidas?"
            a={
              <>
                No en esta versión. P-Urban hoy cubre la operación diaria documental:
                portería, parqueadero, reservas, noticias y trazabilidad. Si su conjunto
                necesita asambleas o contabilidad desde el día uno, hablemos del
                roadmap y del alcance, porque sí lo construimos.
              </>
            }
          />
          <Faq
            q="¿Qué pasa si se cae internet?"
            a={
              <>
                El sistema funciona en la nube y requiere conexión. La regla de oro
                para el cierre de mes sin memoria: si el registro no entró, no se
                inventa — se radica cuando vuelva la conexión.
              </>
            }
          />
          <Faq
            q="¿Qué hacemos con los datos de residentes y placas?"
            a={
              <>
                Los datos viven en Firebase (Google Cloud), con acceso por rol y
                registro de quién modifica qué. En la implementación firmamos un anexo
                de tratamiento de datos (Ley 1581) y cada conjunto tiene su propio
                espacio: no se mezclan.
              </>
            }
          />
        </div>
      </section>

      {/* ───────────────────────── 08 · CIERRE ───────────────────────── */}
      <section className="relative border-b border-[#1B1610]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 text-center relative">
          <p className={`text-[11px] tracking-[0.24em] uppercase ${MONO} text-[#C63D2F] mb-6`}>
            08 · acción
          </p>
          <h2 className="text-4xl sm:text-6xl font-black tracking-[-0.03em] leading-[0.98] text-[#1B1610] mb-6">
            <Strings className="justify-center">
              <Word>¿Cansado</Word>
              <Word>de</Word>
              <Word>apagar</Word>
              <Word>incendios&ensp;todos</Word>
              <Word>los</Word>
              <Word className="text-[#C63D2F]">días?</Word>
            </Strings>
          </h2>
          <p className="text-lg text-[#4C4436] max-w-[52ch] mx-auto mb-10">
            Agende 30 minutos y lo mostramos con datos del porte de tu conjunto: cómo
            queda el flujo de paquetes, el parqueadero y las reservas el día uno.
          </p>
          <a
            href={wa(WA_DEMO)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#1B1610] text-[#F4EFE6] font-black text-lg px-10 py-4 uppercase tracking-wide hover:bg-[#C63D2F] transition-colors shadow-[6px_6px_0_#C63D2F]"
          >
            Agendar la demo →
          </a>
          <p className={`mt-8 text-[11px] tracking-[0.2em] uppercase ${MONO} text-[#8A7F6B]`}>
            los primeros conjuntos de 2026 tienen precio de lanzamiento · ni la competencia lo sabe todavía
          </p>
        </div>
      </section>

      {/* ───────────────────────── PIE ───────────────────────── */}
      <footer className="bg-[#1B1610] text-[#F4EFE6]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-10">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <p className="font-black text-lg tracking-tight">
                P-URBAN<span className="text-[#C63D2F]">.</span>
              </p>
              <p className={`text-[11px] uppercase tracking-[0.2em] ${MONO} text-[#8A7F6B] mt-1`}>
                propiedad horizontal · hecho en colombia
              </p>
            </div>
            <div className={`flex flex-col gap-1 text-[13px] ${MONO} text-[#D8CFBC]`}>
              <a href={SITE.url} className="hover:text-[#C63D2F]">plago.co — quien lo construye</a>
              <a href={`mailto:${SITE.email}`} className="hover:text-[#C63D2F]">{SITE.email}</a>
              <a href={wa(WA_DEMO)} target="_blank" rel="noopener noreferrer" className="hover:text-[#C63D2F]">WhatsApp directo</a>
            </div>
          </div>
          <p className={`mt-8 pt-4 border-t border-[#3A342A] text-[11px] leading-relaxed ${MONO} text-[#8A7F6B]`}>
            Marco legal: Ley 675 de 2001 (régimen de propiedad horizontal) y Ley 1581 de
            2012 (protección de datos personales). El software apoya la operación diaria
            documental del conjunto; el cumplimiento normativo pleno es responsabilidad
            del administrador y del consejo según el reglamento.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default PUrbanLanding;