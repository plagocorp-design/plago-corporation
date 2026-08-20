import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Mail, Send, Search, CheckSquare, Square, Eye, Loader2, Users,
  History, Inbox, RefreshCw, Filter, Tag, TrendingUp, FileText,
  Zap, Target, ArrowUpRight, Star, ChevronDown, ChevronRight,
  CheckCircle, Clock,
} from 'lucide-react';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { httpsCallable } from 'firebase/functions';
import { db, functions } from '../firebase';
import Seo from '../seo/Seo';
import { SITE } from '../seo/site';
import {
  TEMPLATE_CATALOG, renderTemplate, PROGRAMAS,
  TEMPLATE_GROUPS, type TemplateGroup, type CatalogEntry,
} from '../lib/email/index';
import {
  VERTICALES, TIPOS_CONTACTO,
  getScoreColor, PrioridadColors, DataQualityColors,
  type Vertical, type TipoContacto, type Prioridad, type DataQuality,
} from '../lib/contactClassifier';
import { SERVICIOS_DISPONIBLES } from '../data/servicios-disponibles';

/* ══════════════════════════════════════════════════════════════
   INTERFACES
   ══════════════════════════════════════════════════════════════ */

interface Contact {
  id: string;
  nombre: string;
  email: string;
  whatsapp?: string;
  telefono?: string;
  empresa?: string;
  servicio?: string;
  estado?: string;
  esLead?: boolean;
  tipo_contacto?: string;
  vertical?: string;
  servicio_potencial?: string;
  data_quality?: string;
  lead_score?: number;
  prioridad?: string;
  tags?: string[];
  ultimoEnvioAt?: any;
  ultimaCampania?: string;
  vecesContactado?: number;
}

interface EmailLogEntry {
  id: string;
  email: string;
  nombre?: string;
  subject?: string;
  campaign?: string;
  status?: string;
  channel?: string;
  createdAt?: any;
}

interface ResendEmail {
  id: string;
  to: string[];
  subject: string;
  created_at: string;
  last_event: string;
}

type PlantillaId = `programa:${string}` | string;

/* ══════════════════════════════════════════════════════════════
   CONSTANTES
   ══════════════════════════════════════════════════════════════ */

const GRUPO_EMOJI: Record<TemplateGroup, string> = {
  'Captación': '🧲',
  'Comercial': '💼',
  'Operación': '⚙️',
  'Interno': '🔒',
};

const GRUPO_CLASE: Record<TemplateGroup, { active: string; inactive: string }> = {
  'Captación': { active: 'bg-blue-500/15 border-blue-500/40', inactive: 'bg-neutral-800/50 border-white/5 hover:border-white/10' },
  'Comercial': { active: 'bg-neon-red/15 border-neon-red/40', inactive: 'bg-neutral-800/50 border-white/5 hover:border-white/10' },
  'Operación': { active: 'bg-green-500/15 border-green-500/40', inactive: 'bg-neutral-800/50 border-white/5 hover:border-white/10' },
  'Interno': { active: 'bg-yellow-500/15 border-yellow-500/40', inactive: 'bg-neutral-800/50 border-white/5 hover:border-white/10' },
};

const CATALOG_POR_GRUPO = TEMPLATE_GROUPS.reduce((acc, g) => {
  acc[g] = TEMPLATE_CATALOG.filter(e => e.grupo === g && !e.id.startsWith('programa:'));
  return acc;
}, {} as Record<TemplateGroup, CatalogEntry[]>);

const ESTADO_RESEND: Record<string, { label: string; color: string }> = {
  sent: { label: 'Enviado', color: 'bg-gray-500/20 text-gray-300' },
  delivered: { label: 'Entregado', color: 'bg-blue-500/20 text-blue-400' },
  opened: { label: 'Abierto', color: 'bg-green-500/20 text-green-400' },
  clicked: { label: 'Clickeado', color: 'bg-yellow-500/20 text-yellow-400' },
  bounced: { label: 'Rebotado', color: 'bg-red-500/20 text-red-400' },
  complained: { label: 'Queja', color: 'bg-red-500/20 text-red-400' },
  pending: { label: 'Pendiente', color: 'bg-white/10 text-gray-400' },
};

const PRIORIDAD_CLASE: Record<string, string> = {
  'Alta': 'bg-red-500/20 text-red-400 border border-red-500/30',
  'Media': 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30',
  'Baja': 'bg-white/10 text-gray-400 border border-white/10',
};

const DQ_CLASE: Record<string, string> = {
  'Alto': 'bg-green-500/20 text-green-400',
  'Medio': 'bg-yellow-500/20 text-yellow-400',
  'Bajo': 'bg-red-500/20 text-red-400',
};

/** Plantillas sugeridas por vertical */
const PLANTILLAS_POR_VERTICAL: Record<string, { id: string; razon: string }[]> = {
  'Alimentos & Bebidas': [
    { id: 'programa:p-foodie', razon: 'Tu solución P-Foodie para restaurantes' },
    { id: 'bienvenida', razon: 'Primer contacto con nuevos leads del sector' },
    { id: 'caso-exito', razon: 'Case study de un restaurante similar' },
  ],
  'Belleza & Estética': [
    { id: 'programa:p-book', razon: 'Tu solución P-Book para salones' },
    { id: 'bienvenida', razon: 'Primer contacto con nuevos leads' },
    { id: 'oferta', razon: 'Promoción para atraer clientas' },
  ],
  'Inmobiliario / Construcción': [
    { id: 'programa:p-urban', razon: 'Tu solución P-Urban para conjuntos' },
    { id: 'bienvenida', razon: 'Primer contacto con administradores' },
    { id: 'seguimiento', razon: 'Seguimiento a interesados' },
  ],
  'Tecnología / Software': [
    { id: 'programa:paginas-web', razon: 'Páginas web para empresas tech' },
    { id: 'propuesta', razon: 'Cotización formal de desarrollo' },
    { id: 'auditoria', razon: 'Diagnóstico web para tech companies' },
  ],
  'Marketing / Publicidad': [
    { id: 'programa:marketing', razon: 'Marketing Digital complementario' },
    { id: 'bienvenida', razon: 'Primer contacto con agencias' },
    { id: 'propuesta', razon: 'Propuesta de colaboración' },
  ],
  'Consultoría / Servicios Profesionales': [
    { id: 'programa:paginas-web', razon: 'Página web profesional que vende' },
    { id: 'bienvenida', razon: 'Primer contacto con consultores' },
    { id: 'caso-exito', razon: 'Case study de profesional similar' },
  ],
  'Salud & Bienestar': [
    { id: 'programa:paginas-web', razon: 'Web para clínicas y profesionales' },
    { id: 'bienvenida', razon: 'Primer contacto con profesionales de salud' },
    { id: 'seguimiento', razon: 'Seguimiento post-consulta' },
  ],
  'Turismo & Eventos': [
    { id: 'programa:paginas-web', razon: 'Web para turismo y eventos' },
    { id: 'bienvenida', razon: 'Primer contacto' },
    { id: 'oferta', razon: 'Promoción temporada alta' },
  ],
  'Retail / Comercio': [
    { id: 'programa:tienda-online', razon: 'Tienda Online para tu negocio' },
    { id: 'bienvenida', razon: 'Primer contacto con tiendas' },
    { id: 'oferta', razon: 'Promoción de apertura online' },
  ],
  'Educación': [
    { id: 'programa:academy', razon: 'Plago Academy para cursos' },
    { id: 'bienvenida', razon: 'Primer contacto con instituciones' },
    { id: 'programa:paginas-web', razon: 'Web institucional' },
  ],
  'Logística & Transporte': [
    { id: 'programa:paginas-web', razon: 'Web y sistema a medida' },
    { id: 'bienvenida', razon: 'Primer contacto' },
    { id: 'propuesta', razon: 'Propuesta de desarrollo' },
  ],
  'Manufactura / Industrial': [
    { id: 'programa:paginas-web', razon: 'Web corporativa industrial' },
    { id: 'bienvenida', razon: 'Primer contacto' },
    { id: 'propuesta', razon: 'Propuesta técnica' },
  ],
  'Finanzas / Seguros': [
    { id: 'programa:paginas-web', razon: 'Web para servicios financieros' },
    { id: 'bienvenida', razon: 'Primer contacto' },
    { id: 'auditoria', razon: 'Diagnóstico de presencia digital' },
  ],
  'Gobierno / Sin ánimo de lucro': [
    { id: 'programa:paginas-web', razon: 'Web institucional' },
    { id: 'bienvenida', razon: 'Primer contacto' },
    { id: 'propuesta', razon: 'Propuesta institucional' },
  ],
};

/** Segmentos predefinidos */
/** Valores por defecto de configuración por cada plantilla */
const DEFAULTS_POR_PLANTILLA: Record<string, { asunto: string; precio: string; mensaje: string; servicio: string }> = {
  // ─── Captación ───
  bienvenida: {
    asunto: '¡Bienvenido a Plago Corp! 🚀',
    precio: '',
    mensaje: 'Gracias por tu interés. Estamos listos para ayudarte a hacer crecer tu negocio con tecnología que sí funciona.',
    servicio: 'Plago Corporation',
  },
  gracias: {
    asunto: 'Recibimos tu mensaje — Plago Corp',
    precio: '',
    mensaje: 'Tu mensaje llegó correctamente. Nos pondremos en contacto contigo en menos de 24 horas.',
    servicio: 'Plago Corporation',
  },
  academy: {
    asunto: '🎓 Tu inscripción a Plago Academy está confirmada',
    precio: '100% GRATIS',
    mensaje: 'Tienes acceso inmediato a 18 horas de contenido práctico. Sin costo, sin tarjeta, sin letra pequeña.',
    servicio: 'Plago Academy',
  },
  // ─── Comercial ───
  seguimiento: {
    asunto: '¿Te sirve lo que te propusimos? — Plago Corp',
    precio: '',
    mensaje: 'Hola, queríamos saber si tuviste机会 de revisar nuestra propuesta. Estamos disponibles para cualquier duda.',
    servicio: 'Páginas Web',
  },
  reactivacion: {
    asunto: 'Diagnóstico web gratis para tu negocio 🔍',
    precio: '',
    mensaje: 'Hace tiempo nos contactaste y queríamos ofrecerte una auditoría web gratuita. Sin compromiso, solo datos reales.',
    servicio: 'Páginas Web',
  },
  propuesta: {
    asunto: 'Propuesta Plago Corp — Página web que vende',
    precio: 'Desde $1.200.000',
    mensaje: 'Adjuntamos la propuesta técnica y económica para tu proyecto. Válida por 10 días calendario.',
    servicio: 'Páginas Web',
  },
  oferta: {
    asunto: '🔥 Oferta especial: tu web nueva antes de fin de mes',
    precio: 'Desde $1.200.000',
    mensaje: 'Cupos limitados. Incluye diseño, hosting, dominio y capacitación. Solo hasta agotar stock.',
    servicio: 'Páginas Web',
  },
  auditoria: {
    asunto: 'Tu auditoría web está lista — Plago Corp',
    precio: '',
    mensaje: 'Analizamos tu sitio: velocidad, SEO, conversión y experiencia. Aquí están los resultados.',
    servicio: 'Páginas Web',
  },
  'caso-exito': {
    asunto: 'Cómo Colibrí Nail Spa resolvió su agenda con Plago Corp',
    precio: '',
    mensaje: 'Casos reales, métricas reales. Así fue como ayudamos a un negocio como el tuyo a multiplicar sus resultados.',
    servicio: 'Plago Corporation',
  },
  // ─── Operación ───
  'contrato-firma': {
    asunto: '📄 Firme su contrato — Plago Corp',
    precio: '',
    mensaje: 'Su contrato está listo para firma digital. El proceso toma menos de 3 minutos.',
    servicio: 'Plago Corporation',
  },
  'contrato-firmado': {
    asunto: '✅ Contrato firmado — Próximos pasos',
    precio: '',
    mensaje: 'Recibimos su contrato firmado. Adjuntamos el comprobante y los siguientes pasos del proyecto.',
    servicio: 'Plago Corporation',
  },
  'pago-recibido': {
    asunto: '💰 Pago recibido — Gracias',
    precio: '',
    mensaje: 'Confirmamos recibido su pago. Adjuntamos el recibo con el detalle de saldo y próxima cuota.',
    servicio: 'Plago Corporation',
  },
  'pago-recordatorio': {
    asunto: '⏰ Recordatorio de pago pendiente',
    precio: '',
    mensaje: 'Le recordamos que tiene un pago próximo a vencer. Evite intereses pagando a tiempo.',
    servicio: 'Plago Corporation',
  },
  'proyecto-inicio': {
    asunto: '🚀 Arrancamos su proyecto — Plago Corp',
    precio: '',
    mensaje: 'Su proyecto ya comenzó. Aquí está el cronograma y la lista de pendientes que necesitamos de su parte.',
    servicio: 'Plago Corporation',
  },
  'proyecto-entrega': {
    asunto: '🎉 ¡Su proyecto está listo! — Plago Corp',
    precio: '',
    mensaje: 'Su proyecto fue entregado. Adjuntamos los accesos, manuales y el calendario de soporte.',
    servicio: 'Plago Corporation',
  },
  'soporte-ticket': {
    asunto: '🔧 Ticket de soporte recibido',
    precio: '',
    mensaje: 'Recibimos su solicitud de soporte. Nuestro equipo la revisará en máximo 24 horas hábiles.',
    servicio: 'Plago Corporation',
  },
  // ─── Interno ───
  'lead-interno': {
    asunto: '🔔 Nuevo lead registrado — Plago CRM',
    precio: '',
    mensaje: 'Se registró un nuevo lead en el sistema. Revisa los datos y asígnalo al equipo de ventas.',
    servicio: 'Plago Corporation',
  },
};

/** Valores por defecto por programa P-System */
const DEFAULTS_POR_PROGRAMA: Record<string, { asunto: string; precio: string; mensaje: string }> = {
  'p-book': {
    asunto: '💈 P-Book — Tu negocio de belleza, siempre abierto',
    precio: 'Desde $2.500.000',
    mensaje: 'Cada cita que no confirmas es una silla vacía. P-Book agenda, confirma y recuerda sin que nadie tenga que estar pendiente del teléfono.',
  },
  'p-urban': {
    asunto: '🏢 P-Urban — Tus conjuntos, siempre conectados',
    precio: 'Plan especial para administradores',
    mensaje: 'Administrar un conjunto no debería significar perseguir firmas y armar cuentas a mano. P-Urban cumple la Ley 675 y te devuelve el fin de semana.',
  },
  'p-foodie': {
    asunto: '🍔 P-Foodie — Tu restaurante, vendiendo sin comisiones',
    precio: 'Desde $2.500.000',
    mensaje: 'Cada domicilio por plataforma te deja entre el 20% y el 30% menos. P-Foodie te devuelve el pedido, el cliente y el margen.',
  },
  'p-call': {
    asunto: '📞 P-Call — Nunca más una llamada perdida',
    precio: 'Planes desde $1.800.000',
    mensaje: 'El cliente que no logra comunicarse no vuelve a intentarlo: llama al siguiente de la lista. P-Call contesta siempre.',
  },
  'p-quote': {
    asunto: '📋 P-Quote — Cotiza en segundos, cierra más',
    precio: 'Desde $1.500.000',
    mensaje: 'En ventas gana el que responde primero, no el más barato. P-Quote manda la cotización mientras el cliente todavía está interesado.',
  },
  'p-spider': {
    asunto: '🕷️ P-Spider — Tu base de datos de clientes crece sola',
    precio: 'Proyecto a la medida',
    mensaje: 'Extraemos y organizamos los datos públicos de tu mercado objetivo para que dejes de improvisar a quién le vendes.',
  },
  'paginas-web': {
    asunto: '🌐 Páginas Web que Venden — Tu web debería ser tu mejor vendedor',
    precio: 'Desde $1.200.000',
    mensaje: 'Dos años pagando dominio y hosting de un sitio que no te ha traído a nadie. Una web que no convierte es un recibo mensual, no un activo.',
  },
  'tienda-online': {
    asunto: '🛒 Tienda Online — Vende por internet, cobra por PSE',
    precio: 'Desde $2.900.000',
    mensaje: 'Mientras respondes "¿cuánto vale?" por DM, el cliente ya se aburrió. Una tienda cobra sola, a cualquier hora.',
  },
  seo: {
    asunto: '📈 SEO Local — Aparece en Google cuando te buscan',
    precio: 'Desde $900.000/mes',
    mensaje: 'Hay gente buscando exactamente lo que vendes, en tu ciudad, ahora mismo. El problema es que apareces en la página tres.',
  },
  'whatsapp-business': {
    asunto: '💬 WhatsApp Business API — Atención automatizada que sí vende',
    precio: 'Desde $1.800.000',
    mensaje: 'Y lo peor no es perderlos: es que nunca vas a saber cuáles fueron. El mensaje que llega a las 9 de la noche y se contesta al otro día ya no compra.',
  },
  academy: {
    asunto: '🎓 Plago Academy — Aprende a usar IA en tu negocio, gratis',
    precio: '100% GRATIS',
    mensaje: '18 horas de contenido aplicado a negocios reales de Colombia. Sin costo, sin letra pequeña y con certificado.',
  },
};

/** Segmentos predefinidos */
const SEGMENTOS_PREDEFINIDOS = [
  { id: 'alta-prioridad', label: 'Alta prioridad', icon: Star, filtro: (c: Contact) => c.prioridad === 'Alta' },
  { id: 'leads-web', label: 'Leads web', icon: ArrowUpRight, filtro: (c: Contact) => !!c.esLead },
  { id: 'empresas', label: 'Solo Empresas', icon: Users, filtro: (c: Contact) => c.tipo_contacto === 'Empresa' },
  { id: 'sin-servicio', label: 'Sin servicio', icon: Target, filtro: (c: Contact) => !c.servicio_potencial || c.servicio_potencial === 'Sin servicio claro' },
  { id: 'top-score', label: 'Top 20 score', icon: Zap, filtro: () => false },
  { id: 'no-enviados', label: 'Sin correo enviado', icon: Mail, filtro: (c: Contact) => !c.ultimoEnvioAt },
  { id: 'ya-enviados', label: 'Ya enviados', icon: CheckCircle, filtro: (c: Contact) => !!c.ultimoEnvioAt },
];

/* ══════════════════════════════════════════════════════════════
   COMPONENTE
   ══════════════════════════════════════════════════════════════ */

const AdminEmails: React.FC = () => {
  const [contactos, setContactos] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [busqueda, setBusqueda] = useState('');
  const [filtroVertical, setFiltroVertical] = useState('todos');
  const [filtroTipo, setFiltroTipo] = useState('todos');
  const [filtroPrioridad, setFiltroPrioridad] = useState('todos');
  const [filtroDQ, setFiltroDQ] = useState('todos');
  const [filtroServicio, setFiltroServicio] = useState(() => {
    const q = new URLSearchParams(window.location.search).get('servicio');
    return q || 'todos';
  });
  const [segmentoActivo, setSegmentoActivo] = useState<string | null>(null);
  const [seleccionados, setSeleccionados] = useState<Set<string>>(new Set());
  const [plantilla, setPlantilla] = useState<PlantillaId>('welcome');
  const [asunto, setAsunto] = useState('');
  const [nombreRemitente, setNombreRemitente] = useState('Plago Corporation');
  const [emailRemitente, setEmailRemitente] = useState('contactanos@plago.co');
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<{ sent: number; failed: number } | null>(null);
  const [customServiceName, setCustomServiceName] = useState('');
  const [customServicePrice, setCustomServicePrice] = useState('');
  const [customMessage, setCustomMessage] = useState('');
  const [batchSize, setBatchSize] = useState(200);
  const [usarRateLimiting, setUsarRateLimiting] = useState(true);

  const [tabActiva, setTabActiva] = useState<'enviar' | 'historial'>('enviar');
  const [emailLog, setEmailLog] = useState<EmailLogEntry[]>([]);
  const [resendEmails, setResendEmails] = useState<ResendEmail[]>([]);
  const [cargandoHistorial, setCargandoHistorial] = useState(false);
  const [errorHistorial, setErrorHistorial] = useState('');
  const [mostrarFiltros, setMostrarFiltros] = useState(true);
  const previewRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => { cargarContactos(); }, []);

  const cargarContactos = async () => {
    try {
      const q = query(collection(db, 'crm_contacts'), orderBy('creadoEn', 'desc'));
      const snapshot = await getDocs(q);
      setContactos(snapshot.docs.map(d => ({ id: d.id, ...d.data() } as Contact)));
    } catch (err) {
      console.error('Error cargando contactos:', err);
    } finally {
      setLoading(false);
    }
  };

  /* ─── HISTORIAL ─── */
  const cargarHistorial = async () => {
    setCargandoHistorial(true);
    setErrorHistorial('');
    try {
      const [logSnap, resendCall] = await Promise.all([
        getDocs(query(collection(db, 'emailLog'), orderBy('createdAt', 'desc'), limit(200))),
        httpsCallable(functions, 'fetchResendEmailLog')({ limit: 200 }),
      ]);
      setEmailLog(logSnap.docs.map(d => ({ id: d.id, ...d.data() } as EmailLogEntry)));
      const res = resendCall.data as { emails: ResendEmail[]; error: string | null };
      if (res.error) setErrorHistorial(res.error);
      else setResendEmails(res.emails);
    } catch (err) {
      console.error('Error cargando historial:', err);
      setErrorHistorial('No se pudo cargar el historial');
    } finally {
      setCargandoHistorial(false);
    }
  };

  const irHistorial = () => { setTabActiva('historial'); cargarHistorial(); };

  /* ─── FILTROS ─── */
  const contactosFiltrados = useMemo(() => {
    return contactos.filter(c => {
      const q = busqueda.toLowerCase();
      const coincideBusqueda = !q || [c.nombre, c.email, c.empresa, c.telefono, c.whatsapp]
        .some(v => v?.toLowerCase().includes(q));
      const coincideVertical = filtroVertical === 'todos' || c.vertical === filtroVertical;
      const coincideTipo = filtroTipo === 'todos' || c.tipo_contacto === filtroTipo;
      const coincidePrioridad = filtroPrioridad === 'todos' || c.prioridad === filtroPrioridad;
      const coincideDQ = filtroDQ === 'todos' || c.data_quality === filtroDQ;
      const coincideServicio = filtroServicio === 'todos'
        || (filtroServicio === 'sin_asignar' && !c.servicio)
        || (c.servicio || '') === filtroServicio;
      const conEmail = !!c.email;

      // Segmento predefinido
      if (segmentoActivo) {
        const seg = SEGMENTOS_PREDEFINIDOS.find(s => s.id === segmentoActivo);
        if (seg) {
          if (segmentoActivo === 'top-score') {
            return coincideBusqueda && conEmail && (c.lead_score || 0) >= 60;
          }
          return seg.filtro(c) && coincideBusqueda && conEmail;
        }
      }

      return coincideBusqueda && coincideVertical && coincideTipo && coincidePrioridad
        && coincideDQ && coincideServicio && conEmail;
    });
  }, [contactos, busqueda, filtroVertical, filtroTipo, filtroPrioridad, filtroDQ, filtroServicio, segmentoActivo]);

  /* ─── KPIs DEL SEGMENTO ─── */
  const kpis = useMemo(() => {
    const conEmail = contactosFiltrados.filter(c => c.email);
    const altaCount = conEmail.filter(c => c.prioridad === 'Alta').length;
    const mediaCount = conEmail.filter(c => c.prioridad === 'Media').length;
    const scorePromedio = conEmail.length > 0
      ? Math.round(conEmail.reduce((s, c) => s + (c.lead_score || 0), 0) / conEmail.length)
      : 0;

    // Vertical con más contactos
    const verticalCounts: Record<string, number> = {};
    conEmail.forEach(c => {
      const v = c.vertical || 'Otro';
      verticalCounts[v] = (verticalCounts[v] || 0) + 1;
    });
    const topVertical = Object.entries(verticalCounts).sort((a, b) => b[1] - a[1])[0];

    const enviados = conEmail.filter(c => !!c.ultimoEnvioAt).length;
    const pendientes = conEmail.length - enviados;

    return { total: conEmail.length, altaCount, mediaCount, scorePromedio, topVertical, enviados, pendientes };
  }, [contactosFiltrados]);

  /* ─── SUGERENCIAS DE PLANTILLA ─── */
  const sugerencias = useMemo(() => {
    if (contactosFiltrados.length === 0) return [];
    // Tomar la vertical más frecuente del segmento
    const verticalCounts: Record<string, number> = {};
    contactosFiltrados.forEach(c => {
      const v = c.vertical || 'Otro';
      verticalCounts[v] = (verticalCounts[v] || 0) + 1;
    });
    const topVertical = Object.entries(verticalCounts).sort((a, b) => b[1] - a[1])[0]?.[0];
    if (!topVertical || topVertical === 'Otro') return [];
    return PLANTILLAS_POR_VERTICAL[topVertical] || [];
  }, [contactosFiltrados]);

  /* ─── SELECCIÓN ─── */
  const toggleSeleccion = (id: string) => {
    setSeleccionados(prev => {
      const nuevo = new Set(prev);
      if (nuevo.has(id)) nuevo.delete(id); else nuevo.add(id);
      return nuevo;
    });
  };

  const toggleAll = () => {
    setSeleccionados(prev => {
      const ids = contactosFiltrados.map(c => c.id);
      const todosSeleccionados = ids.every(id => prev.has(id));
      const nuevo = new Set(prev);
      if (todosSeleccionados) ids.forEach(id => nuevo.delete(id));
      else ids.forEach(id => nuevo.add(id));
      return nuevo;
    });
  };

  const seleccionarSegmento = (segId: string) => {
    setSegmentoActivo(prev => prev === segId ? null : segId);
    setSeleccionados(new Set());
  };

  /* ─── PLANTILLA ACTUAL ─── */
  const catalogEntry = plantilla.startsWith('programa:') ? null
    : TEMPLATE_CATALOG.find(e => e.id === plantilla) || null;

  const programaActivo = plantilla.startsWith('programa:')
    ? PROGRAMAS.find(p => p.id === plantilla.replace('programa:', '')) || PROGRAMAS[0]
    : null;

  const asuntoSugerido = catalogEntry
    ? `${catalogEntry.label} — Plago Corp`
    : programaActivo
    ? `${programaActivo.emoji} ${programaActivo.nombre} — ${programaActivo.tagline}`
    : 'Plago Corporation — Plantilla';

  const generarPreview = () => {
    const input = {
      nombre: '[Nombre del cliente]',
      empresa: '[Empresa]',
      servicio: customServiceName || (programaActivo?.nombre || catalogEntry?.label || 'Desarrollo Web'),
      precio: customServicePrice || (programaActivo?.precio || ''),
      mensaje: customMessage,
      ctaLink: customMessage || programaActivo?.ctaLink || 'https://plago.co/servicios',
      ctaTexto: programaActivo?.cta || 'Cotizar ahora',
    };
    if (catalogEntry) return renderTemplate(catalogEntry.id, input).html;
    if (programaActivo) return renderTemplate(`programa:${programaActivo.id}`, input).html;
    return renderTemplate('bienvenida', input).html;
  };

  useEffect(() => {
    if (previewRef.current) previewRef.current.srcdoc = generarPreview();
  }, [plantilla, customMessage, customServiceName, customServicePrice]);

  // Auto-rellenar config al cambiar plantilla
  const prevPlantillaRef = useRef<PlantillaId>(plantilla);
  useEffect(() => {
    if (prevPlantillaRef.current === plantilla) return;
    prevPlantillaRef.current = plantilla;

    const esPrograma = plantilla.startsWith('programa:');
    const key = esPrograma ? plantilla.replace('programa:', '') : plantilla;
    const defaults = esPrograma ? DEFAULTS_POR_PROGRAMA[key] : DEFAULTS_POR_PLANTILLA[key];

    if (defaults) {
      setAsunto(defaults.asunto);
      setCustomServicePrice(defaults.precio);
      setCustomMessage(defaults.mensaje);
    } else {
      // Sin defaults conocidos: generar asunto genérico
      setAsunto(asuntoSugerido);
      setCustomServicePrice('');
      setCustomMessage('');
    }
  }, [plantilla]);

  /* ─── ENVÍO ─── */
  const enviarCorreos = async () => {
    if (seleccionados.size === 0) { alert('Selecciona al menos un contacto'); return; }
    setEnviando(true);
    setResultado(null);
    try {
      const contactsToSend = contactos.filter(c => seleccionados.has(c.id) && c.email);
      if (contactsToSend.length === 0) { alert('No hay contactos con email seleccionados'); setEnviando(false); return; }
      const html = generarPreview();
      const subject = asunto.trim() || asuntoSugerido;
      
      // Generar texto plano básico
      const text = `${asuntoSugerido}\n\n${customMessage || programaActivo?.mensaje || ''}\n\nPlago Corporation\nhttps://plago.co`;

      if (usarRateLimiting && contactsToSend.length > 50) {
        // Usar función con rate limiting para grandes listas
        const sendBulkCampaign = httpsCallable(functions, 'sendBulkCampaign');
        const res = await sendBulkCampaign({
          recipients: contactsToSend.map(c => ({ email: c.email, nombre: c.nombre, contactId: c.id })),
          subject, html, text,
          from: `${nombreRemitente} <${emailRemitente}>`,
          campaign: catalogEntry?.label || programaActivo?.nombre || 'General',
          batchSize,
        });
        const data = res.data as { total: number; sent: number; failed: number; sessionId: string };
        setResultado({ sent: data.sent, failed: data.failed });
        alert(`Campaña iniciada. Session ID: ${data.sessionId}\nTotal: ${data.total} | Enviados: ${data.sent} | Fallidos: ${data.failed}`);
      } else {
        // Envío normal para listas pequeñas
        const sendBulkEmail = httpsCallable(functions, 'sendBulkEmail');
        const res = await sendBulkEmail({
          recipients: contactsToSend.map(c => ({ email: c.email, nombre: c.nombre, contactId: c.id })),
          subject, html,
          from: `${nombreRemitente} <${emailRemitente}>`,
          campaign: catalogEntry?.label || programaActivo?.nombre || 'General',
        });
        const data = res.data as { sent: number; failed: number };
        setResultado(data);
      }
      setSeleccionados(new Set());
    } catch (err) {
      console.error('Error enviando correos:', err);
      alert('Error al enviar correos');
    } finally { setEnviando(false); }
  };

  /* ─── UTILIDADES ─── */
  const contar = (servicio: string) => contactos.filter(c => (c.servicio || '') === servicio).length;
  const sinServicio = contactos.filter(c => !c.servicio).length;

  const formatearFechaHistorial = (fecha: any) => {
    if (!fecha) return '—';
    if (fecha?.toDate) return fecha.toDate().toLocaleDateString('es-CO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' });
    return String(fecha);
  };

  const tiempoDesde = (fecha: any): string => {
    if (!fecha) return '';
    const date = fecha?.toDate ? fecha.toDate() : new Date(fecha);
    const diff = Date.now() - date.getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'ahora';
    if (mins < 60) return `${mins}m`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h`;
    const days = Math.floor(hrs / 24);
    if (days < 7) return `${days}d`;
    return date.toLocaleDateString('es-CO', { day: '2-digit', month: 'short' });
  };

  const totalResend = resendEmails.length;
  const abiertosResend = resendEmails.filter(e => ['opened', 'clicked'].includes(e.last_event)).length;
  const clickeadosResend = resendEmails.filter(e => e.last_event === 'clicked').length;
  const rebotadosResend = resendEmails.filter(e => e.last_event === 'bounced').length;
  const enviadosLocales = emailLog.length;

  const eventosFrecuencia = resendEmails.reduce((acc, e) => {
    acc[e.last_event] = (acc[e.last_event] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const tieneFiltrosActivos = filtroVertical !== 'todos' || filtroTipo !== 'todos' || filtroPrioridad !== 'todos' || filtroDQ !== 'todos' || filtroServicio !== 'todos' || segmentoActivo !== null;

  const limpiarFiltros = () => {
    setFiltroVertical('todos');
    setFiltroTipo('todos');
    setFiltroPrioridad('todos');
    setFiltroDQ('todos');
    setFiltroServicio('todos');
    setSegmentoActivo(null);
    setSeleccionados(new Set());
  };

  return (
    <div className="bg-black min-h-screen text-white font-spartan">
      <Seo title={`Envío de Correos | ${SITE.shortName}`} description="Email marketing y seguimiento" path="/admin/emails" />

      {/* Header */}
      <div className="bg-neutral-900 border-b border-white/10 py-4">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-black uppercase flex items-center gap-2">
                <Mail className="text-blue-500" /> Envío de Correos
              </h1>
              <p className="text-gray-500 text-sm">
                {contactos.length} contactos · {contactosFiltrados.length} en segmento · {seleccionados.size} seleccionados
              </p>
            </div>
            <div className="flex gap-1 bg-neutral-950 p-1 rounded-xl">
              <button onClick={() => setTabActiva('enviar')}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${tabActiva === 'enviar' ? 'bg-blue-600' : 'text-gray-400 hover:text-white'}`}>
                <Send size={14} /> Enviar
              </button>
              <button onClick={irHistorial}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-bold transition-colors ${tabActiva === 'historial' ? 'bg-blue-600' : 'text-gray-400 hover:text-white'}`}>
                <History size={14} /> Historial
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        {/* ═══════════ TAB: ENVIAR ═══════════ */}
        {tabActiva === 'enviar' && (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

            {/* ─── COLUMNA IZQUIERDA: Contactos ─── */}
            <div className="lg:col-span-2 space-y-4">

              {/* KPIs del segmento */}
              <div className="grid grid-cols-3 gap-2">
                <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
                  <div className="text-2xl font-black text-blue-400">{kpis.total}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">En segmento</div>
                </div>
                <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
                  <div className="text-2xl font-black text-green-400">{kpis.enviados}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">Ya enviados</div>
                </div>
                <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
                  <div className="text-2xl font-black text-yellow-400">{kpis.pendientes}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">Pendientes</div>
                </div>
                <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
                  <div className={`text-2xl font-black ${getScoreColor(kpis.scorePromedio)}`}>{kpis.scorePromedio}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">Score promedio</div>
                </div>
                <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
                  <div className="text-2xl font-black text-red-400">{kpis.altaCount}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">Prioridad Alta</div>
                </div>
                <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-3 text-center">
                  <div className="text-2xl font-black text-yellow-400">{kpis.mediaCount}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-wider">Prioridad Media</div>
                </div>
              </div>

              {/* Top vertical */}
              {kpis.topVertical && (
                <div className="bg-neutral-900/50 border border-white/10 rounded-xl px-4 py-2 flex items-center justify-between">
                  <span className="text-xs text-gray-500">Vertical principal:</span>
                  <span className="text-xs font-bold text-neon-red">{kpis.topVertical[0]} ({kpis.topVertical[1]})</span>
                </div>
              )}

              {/* Segmentos predefinidos */}
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                <h3 className="font-bold text-sm mb-2 flex items-center gap-2"><Zap size={14} className="text-yellow-400" /> Segmentos rápidos</h3>
                <div className="flex flex-wrap gap-1.5">
                  {SEGMENTOS_PREDEFINIDOS.map(seg => {
                    const Icon = seg.icon;
                    const activo = segmentoActivo === seg.id;
                    const count = contactos.filter(c => seg.filtro(c) && !!c.email).length;
                    return (
                      <button key={seg.id} onClick={() => seleccionarSegmento(seg.id)}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors border ${
                          activo ? 'bg-neon-red/15 border-neon-red/40 text-white' : 'bg-neutral-800/50 border-white/5 text-gray-400 hover:border-white/10 hover:text-white'
                        }`}>
                        <Icon size={12} /> {seg.label} <span className="text-[9px] opacity-60">({count})</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Filtros avanzados */}
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-sm flex items-center gap-2">
                    <Filter size={14} className="text-gray-500" /> Tipificación
                  </h3>
                  <div className="flex items-center gap-2">
                    {tieneFiltrosActivos && (
                      <button onClick={limpiarFiltros} className="text-[10px] text-gray-500 hover:text-white">Limpiar</button>
                    )}
                    <button onClick={() => setMostrarFiltros(!mostrarFiltros)} className="text-gray-500 hover:text-white">
                      {mostrarFiltros ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </button>
                  </div>
                </div>

                {mostrarFiltros && (
                  <div className="space-y-2">
                    {/* Vertical */}
                    <div>
                      <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1 block">Vertical</label>
                      <select value={filtroVertical} onChange={e => { setFiltroVertical(e.target.value); setSeleccionados(new Set()); }}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs">
                        <option value="todos">Todas las verticales</option>
                        {VERTICALES.map(v => {
                          const count = contactos.filter(c => c.email && c.vertical === v).length;
                          return count > 0 ? <option key={v} value={v}>{v} ({count})</option> : null;
                        })}
                      </select>
                    </div>

                    {/* Tipo de contacto */}
                    <div>
                      <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1 block">Tipo de contacto</label>
                      <select value={filtroTipo} onChange={e => { setFiltroTipo(e.target.value); setSeleccionados(new Set()); }}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs">
                        <option value="todos">Todos los tipos</option>
                        {TIPOS_CONTACTO.map(t => {
                          const count = contactos.filter(c => c.email && c.tipo_contacto === t).length;
                          return count > 0 ? <option key={t} value={t}>{t} ({count})</option> : null;
                        })}
                      </select>
                    </div>

                    {/* Prioridad */}
                    <div>
                      <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1 block">Prioridad</label>
                      <select value={filtroPrioridad} onChange={e => { setFiltroPrioridad(e.target.value); setSeleccionados(new Set()); }}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs">
                        <option value="todos">Todas</option>
                        {['Alta', 'Media', 'Baja'].map(p => {
                          const count = contactos.filter(c => c.email && c.prioridad === p).length;
                          return count > 0 ? <option key={p} value={p}>{p} ({count})</option> : null;
                        })}
                      </select>
                    </div>

                    {/* Data Quality */}
                    <div>
                      <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1 block">Calidad de datos</label>
                      <select value={filtroDQ} onChange={e => { setFiltroDQ(e.target.value); setSeleccionados(new Set()); }}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs">
                        <option value="todos">Todas</option>
                        {['Alto', 'Medio', 'Bajo'].map(dq => {
                          const count = contactos.filter(c => c.email && c.data_quality === dq).length;
                          return count > 0 ? <option key={dq} value={dq}>{dq} ({count})</option> : null;
                        })}
                      </select>
                    </div>

                    {/* Programa */}
                    <div>
                      <label className="text-[10px] text-gray-500 uppercase tracking-wider mb-1 block">Programa</label>
                      <select value={filtroServicio} onChange={e => { setFiltroServicio(e.target.value); setSeleccionados(new Set()); }}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-xs">
                        <option value="todos">Todos ({contactos.filter(c => c.email).length})</option>
                        {SERVICIOS_DISPONIBLES.filter(s => contar(s) > 0).map(s =>
                          <option key={s} value={s}>{s} ({contar(s)})</option>)}
                        {sinServicio > 0 && <option value="sin_asignar">Sin programa ({sinServicio})</option>}
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {/* Lista de contactos */}
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                <div className="relative mb-3">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                  <input type="text" placeholder="Buscar nombre, empresa, email..."
                    value={busqueda} onChange={e => setBusqueda(e.target.value)}
                    className="w-full bg-black/50 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:border-blue-500/50" />
                </div>

                <button onClick={toggleAll} className="flex items-center gap-2 text-sm text-gray-400 hover:text-white mb-3">
                  {contactosFiltrados.length > 0 && seleccionados.size === contactosFiltrados.length
                    ? <CheckSquare size={16} className="text-blue-500" />
                    : <Square size={16} />}
                  Seleccionar todos ({contactosFiltrados.length})
                </button>

                <div className="max-h-[500px] overflow-y-auto space-y-1.5">
                  {loading ? (
                    <p className="text-center text-gray-500 py-4">Cargando...</p>
                  ) : contactosFiltrados.length === 0 ? (
                    <p className="text-center text-gray-500 py-4">
                      {tieneFiltrosActivos ? 'No hay contactos para estos filtros.' : 'No hay contactos con email.'}
                    </p>
                  ) : (
                    contactosFiltrados.map(c => {
                      const score = c.lead_score || 0;
                      return (
                        <div key={c.id} onClick={() => toggleSeleccion(c.id)}
                          className={`flex items-center gap-2 p-2.5 rounded-lg cursor-pointer transition-colors text-xs ${
                            seleccionados.has(c.id)
                              ? 'bg-blue-500/20 border border-blue-500/30'
                              : 'bg-neutral-800/50 border border-white/5 hover:border-white/10'
                          }`}>
                          {seleccionados.has(c.id)
                            ? <CheckSquare size={14} className="text-blue-500 shrink-0" />
                            : <Square size={14} className="text-gray-500 shrink-0" />}

                          {/* Score */}
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-[11px] font-black shrink-0 ${
                            score >= 65 ? 'bg-green-500/20 text-green-400' : score >= 45 ? 'bg-yellow-500/20 text-yellow-400' : 'bg-red-500/20 text-red-400'
                          }`}>
                            {score}
                          </div>

                          {/* Info */}
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-medium truncate">{c.nombre}</span>
                              {c.esLead && <span className="text-[9px] px-1 py-0.5 bg-blue-500/20 text-blue-400 rounded">Web</span>}
                            </div>
                            <div className="text-[10px] text-gray-500 truncate">{c.email}</div>
                          </div>

                          {/* Badges */}
                          <div className="flex flex-col items-end gap-1 shrink-0">
                            {c.ultimoEnvioAt && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-green-500/20 text-green-400 flex items-center gap-0.5">
                                <CheckCircle size={8} /> Enviado {tiempoDesde(c.ultimoEnvioAt)}
                              </span>
                            )}
                            {!c.ultimoEnvioAt && (
                              <span className="text-[9px] px-1.5 py-0.5 rounded bg-neutral-700/50 text-gray-500 flex items-center gap-0.5">
                                <Clock size={8} /> Pendiente
                              </span>
                            )}
                            {c.prioridad && (
                              <span className={`text-[9px] px-1.5 py-0.5 rounded ${PRIORIDAD_CLASE[c.prioridad] || ''}`}>
                                {c.prioridad}
                              </span>
                            )}
                            {c.vertical && c.vertical !== 'Otro' && (
                              <span className="text-[9px] text-gray-500 truncate max-w-[80px]">{c.vertical}</span>
                            )}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            </div>

            {/* ─── COLUMNA DERECHA: Plantilla + Config ─── */}
            <div className="lg:col-span-3 space-y-4">

              {/* Sugerencias inteligentes */}
              {sugerencias.length > 0 && (
                <div className="bg-gradient-to-r from-neon-red/10 to-transparent border border-neon-red/20 rounded-xl p-4">
                  <h3 className="font-bold text-sm mb-2 flex items-center gap-2">
                    <Zap size={14} className="text-neon-red" /> Plantillas sugeridas para este segmento
                  </h3>
                  <p className="text-[10px] text-gray-400 mb-3">
                    Basado en la vertical más frecuente del segmento seleccionado
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                    {sugerencias.map(sug => {
                      const entry = TEMPLATE_CATALOG.find(e => e.id === sug.id);
                      const prog = sug.id.startsWith('programa:')
                        ? PROGRAMAS.find(p => p.id === sug.id.replace('programa:', ''))
                        : null;
                      const isActive = plantilla === sug.id;
                      return (
                        <button key={sug.id} onClick={() => setPlantilla(sug.id)}
                          className={`p-3 rounded-lg text-left transition-colors border ${
                            isActive ? 'bg-neon-red/15 border-neon-red/40' : 'bg-neutral-800/50 border-white/5 hover:border-white/10'
                          }`}>
                          <p className="font-medium text-xs">
                            {prog ? `${prog.emoji} ${prog.nombre}` : entry?.label || sug.id}
                          </p>
                          <p className="text-[10px] text-gray-500 mt-0.5">{sug.razon}</p>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Plantillas */}
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                <h2 className="font-bold mb-3 flex items-center gap-2"><Tag size={18} /> Plantilla</h2>

                <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">Programas P-System</p>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
                  {PROGRAMAS.map(p => {
                    const id = `programa:${p.id}` as PlantillaId;
                    return (
                      <button key={p.id} onClick={() => setPlantilla(id)}
                        className={`p-3 rounded-lg text-left transition-colors ${plantilla === id
                          ? 'bg-neon-red/15 border border-neon-red/40'
                          : 'bg-neutral-800/50 border border-white/5 hover:border-white/10'}`}>
                        <p className="font-medium text-sm">{p.emoji} {p.nombre}</p>
                        <p className="text-[10px] text-gray-500 truncate">{p.precio}</p>
                      </button>
                    );
                  })}
                </div>

                {TEMPLATE_GROUPS.map(grupo => {
                  const entries = CATALOG_POR_GRUPO[grupo];
                  if (!entries.length) return null;
                  return (
                    <div key={grupo} className="mb-4">
                      <p className="text-xs text-gray-500 mb-2 uppercase tracking-wider">{GRUPO_EMOJI[grupo]} {grupo}</p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                        {entries.map(entry => {
                          const isActive = plantilla === entry.id;
                          const cls = GRUPO_CLASE[grupo];
                          return (
                            <button key={entry.id} onClick={() => setPlantilla(entry.id)}
                              className={`p-3 rounded-lg text-left transition-colors border ${isActive ? cls.active : cls.inactive}`}>
                              <p className="font-medium text-sm flex items-center gap-1">
                                <FileText size={12} className="shrink-0" /> {entry.label}
                              </p>
                              <p className="text-[10px] text-gray-500 truncate">{entry.desc}</p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Configuración */}
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                <h2 className="font-bold mb-3">Configuración</h2>
                <div className="space-y-3">
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Asunto</label>
                    <input type="text" value={asunto} onChange={e => setAsunto(e.target.value)}
                      placeholder={asuntoSugerido}
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500/50" />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs text-gray-500 block mb-1">Nombre remitente</label>
                      <input type="text" value={nombreRemitente} onChange={e => setNombreRemitente(e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500/50" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-500 block mb-1">Email remitente</label>
                      <input type="email" value={emailRemitente} onChange={e => setEmailRemitente(e.target.value)}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500/50" />
                    </div>
                  </div>
                  {programaActivo && (
                    <div>
                      <label className="text-xs text-gray-500 block mb-1">Precio de la oferta (opcional)</label>
                      <input type="text" value={customServicePrice} onChange={e => setCustomServicePrice(e.target.value)}
                        placeholder={programaActivo.precio}
                        className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500/50" />
                    </div>
                  )}
                  <div>
                    <label className="text-xs text-gray-500 block mb-1">Mensaje personalizado (opcional)</label>
                    <textarea value={customMessage} onChange={e => setCustomMessage(e.target.value)}
                      placeholder="Mensaje adicional que reemplaza el beneficio estándar..."
                      className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-sm h-20 resize-none focus:outline-none focus:border-blue-500/50" />
                  </div>

                  {/* Opciones avanzadas de envío */}
                  <div className="border-t border-white/10 pt-3 mt-3">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-2">
                        <Zap size={12} className="text-yellow-500" /> Opciones avanzadas
                      </h3>
                      <span className="text-[10px] text-gray-600">Para listas grandes</span>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center justify-between bg-black/30 rounded-lg p-3">
                        <div>
                          <label className="text-xs font-medium block">Rate Limiting (Resend)</label>
                          <p className="text-[10px] text-gray-500">Divide envíos en lotes para respetar límites</p>
                        </div>
                        <button
                          onClick={() => setUsarRateLimiting(!usarRateLimiting)}
                          className={`w-12 h-6 rounded-full transition-colors ${usarRateLimiting ? 'bg-blue-600' : 'bg-gray-700'}`}
                        >
                          <div className={`w-5 h-5 bg-white rounded-full transition-transform ${usarRateLimiting ? 'translate-x-6' : 'translate-x-0.5'}`} />
                        </button>
                      </div>

                      {usarRateLimiting && (
                        <div className="bg-black/30 rounded-lg p-3">
                          <label className="text-xs font-medium block mb-2">Tamaño del lote (emails)</label>
                          <div className="flex items-center gap-3">
                            <input
                              type="range"
                              min="50"
                              max="500"
                              step="50"
                              value={batchSize}
                              onChange={e => setBatchSize(Number(e.target.value))}
                              className="flex-1"
                            />
                            <span className="text-sm font-bold text-blue-400 w-16 text-right">{batchSize}</span>
                          </div>
                          <p className="text-[10px] text-gray-500 mt-1">
                            Resend Free: ~200-300 emails/día. Usa lotes pequeños para evitar bloqueos.
                          </p>
                        </div>
                      )}

                      {seleccionados.size > 50 && usarRateLimiting && (
                        <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                          <p className="text-xs text-blue-400 flex items-center gap-2">
                            <Clock size={12} />
                            Se enviarán en {Math.ceil(seleccionados.size / batchSize)} lotes de {batchSize} emails
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Vista previa */}
              <div className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                  <h2 className="font-bold flex items-center gap-2 text-sm">
                    <Eye size={16} /> Vista Previa — así le llega al cliente
                  </h2>
                  <span className="text-[10px] text-gray-500">Se actualiza al instante</span>
                </div>
                <iframe ref={previewRef} title="Vista previa del correo"
                  className="w-full h-[480px] bg-white" srcDoc={generarPreview()} sandbox="" />
              </div>

              {/* Botón enviar */}
              <button onClick={enviarCorreos}
                disabled={enviando || seleccionados.size === 0}
                className="w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2">
                {enviando
                  ? <><Loader2 size={18} className="animate-spin" /> Enviando...</>
                  : <><Send size={18} /> Enviar a {seleccionados.size} contactos</>}
              </button>

              {resultado && (
                <div className={`p-4 rounded-xl ${resultado.failed > 0 ? 'bg-yellow-500/10 border border-yellow-500/30' : 'bg-green-500/10 border border-green-500/30'}`}>
                  <p className="text-sm">✅ Enviados: {resultado.sent} | ❌ Fallidos: {resultado.failed}</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ═══════════ TAB: HISTORIAL ═══════════ */}
        {tabActiva === 'historial' && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold flex items-center gap-2"><Inbox size={18} className="text-blue-500" /> Historial de envíos</h2>
              <button onClick={cargarHistorial} className="flex items-center gap-1 text-sm text-gray-400 hover:text-white">
                <RefreshCw size={14} /> Actualizar
              </button>
            </div>

            {cargandoHistorial ? (
              <div className="text-center py-12 text-gray-500">Cargando historial...</div>
            ) : (
              <>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                    <div className="text-2xl font-black text-blue-400">{enviadosLocales}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider">Enviados desde Plago</div>
                  </div>
                  <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                    <div className="text-2xl font-black">{totalResend}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider">En plataforma (Resend)</div>
                  </div>
                  <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                    <div className="text-2xl font-black text-green-400">{abiertosResend}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider">Abiertos</div>
                  </div>
                  <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                    <div className="text-2xl font-black text-yellow-400">{clickeadosResend}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-wider">Clickeados</div>
                  </div>
                </div>

                {Object.keys(eventosFrecuencia).length > 0 && (
                  <div className="bg-neutral-900/50 border border-white/10 rounded-xl p-4">
                    <h3 className="font-bold text-sm mb-3 flex items-center gap-2"><TrendingUp size={16} /> Estado de los últimos envíos</h3>
                    <div className="flex flex-wrap gap-2">
                      {Object.entries(eventosFrecuencia).map(([evento, count]) => (
                        <span key={evento} className={`px-3 py-1.5 rounded-lg text-sm font-bold ${ESTADO_RESEND[evento]?.color || 'bg-white/10 text-gray-400'}`}>
                          {ESTADO_RESEND[evento]?.label || evento}: {count}
                        </span>
                      ))}
                    </div>
                    {!errorHistorial && <p className="text-[10px] text-gray-600 mt-3">Tip: para ver estados "Abierto" y "Clickeado", el envío debe hacerse desde un dominio verificado en Resend (ej: @plago.co).</p>}
                  </div>
                )}

                {errorHistorial && (
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 text-sm text-yellow-400">{errorHistorial}</div>
                )}

                <div className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                    <h3 className="font-bold text-sm">Últimos envíos realizados desde Plago</h3>
                    <span className="text-xs text-gray-500">{emailLog.length} registros</span>
                  </div>
                  {emailLog.length === 0 ? (
                    <div className="p-10 text-center text-gray-500">
                      <Inbox size={40} className="mx-auto mb-3 opacity-30" />
                      <p>Aún no has enviado correos desde el panel. Ve a la pestaña "Enviar".</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="text-gray-500 border-b border-white/10">
                            <th className="px-4 py-3 font-medium">Fecha</th>
                            <th className="px-4 py-3 font-medium">Para</th>
                            <th className="px-4 py-3 font-medium">Asunto</th>
                            <th className="px-4 py-3 font-medium">Campaña</th>
                          </tr>
                        </thead>
                        <tbody>
                          {emailLog.map(log => (
                            <tr key={log.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                              <td className="px-4 py-2.5 text-gray-400 whitespace-nowrap">{formatearFechaHistorial(log.createdAt)}</td>
                              <td className="px-4 py-2.5">{log.nombre || '—'}<br /><span className="text-gray-500">{log.email}</span></td>
                              <td className="px-4 py-2.5 text-gray-300 max-w-[250px] truncate">{log.subject || '—'}</td>
                              <td className="px-4 py-2.5">
                                <span className="bg-neon-red/10 text-neon-red px-2 py-0.5 rounded text-[10px] font-bold">{log.campaign || 'General'}</span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>

                <div className="bg-neutral-900/50 border border-white/10 rounded-xl overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                    <h3 className="font-bold text-sm">Tracking en la plataforma (Resend)</h3>
                    <span className="text-xs text-gray-500">{resendEmails.length} correos</span>
                  </div>
                  {resendEmails.length === 0 ? (
                    <div className="p-10 text-center text-gray-500">
                      <Mail size={40} className="mx-auto mb-3 opacity-30" />
                      <p>No hay correos en la API de Resend o no está configurada la clave.</p>
                    </div>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full text-left text-xs">
                        <thead>
                          <tr className="text-gray-500 border-b border-white/10">
                            <th className="px-4 py-3 font-medium">Fecha</th>
                            <th className="px-4 py-3 font-medium">Para</th>
                            <th className="px-4 py-3 font-medium">Asunto</th>
                            <th className="px-4 py-3 font-medium">Estado</th>
                          </tr>
                        </thead>
                        <tbody>
                          {resendEmails.slice(0, 100).map(email => (
                            <tr key={email.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                              <td className="px-4 py-2.5 text-gray-400 whitespace-nowrap">
                                {new Date(email.created_at).toLocaleDateString('es-CO', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' })}
                              </td>
                              <td className="px-4 py-2.5">{email.to?.[0] || '—'}</td>
                              <td className="px-4 py-2.5 text-gray-300 max-w-[250px] truncate">{email.subject || '—'}</td>
                              <td className="px-4 py-2.5">
                                <span className={`px-2 py-0.5 rounded-full ${ESTADO_RESEND[email.last_event]?.color || 'bg-white/10 text-gray-400'}`}>
                                  {ESTADO_RESEND[email.last_event]?.label || email.last_event}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminEmails;
