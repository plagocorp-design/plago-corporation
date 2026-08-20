export interface Contrato {
  id: string;
  numeroContrato: string;
  fechaCreacion: string;
  estado: 'borrador' | 'pendiente_firma' | 'firmado' | 'en_progreso' | 'completado' | 'cancelado';

  prestador: {
    nombre: string;
    cedula: string;
    nit: string;
    empresa: string;
    whatsapp: string;
    email: string;
  };

  cliente: {
    nombre: string;
    nitCedula: string;
    direccion: string;
    telefono: string;
    email: string;
  };

  servicio: {
    slug: string;
    tipo: string;
    plan: string;
    descripcion: string;
    incluye: string[];
    precioTotal: number;
    moneda: string;
  };

  bonosValor: string[];
  versionContrato: 'ligera' | 'blindada';

  pago: {
    formaPago: string;
    cuotas: { monto: number; fecha: string; estado: 'pendiente' | 'pagado'; ultimaNotificacionMora?: string }[];
    metodoPago: string;
    descuentoAplicado: number;
  };

  fechaInicio: string;
  fechaEntregaEstimada: string;
  fechaEntregaReal?: string;

  firma: {
    urlFirma?: string;
    fechaFirma?: string;
    ipFirma?: string;
    qrCode?: string;
    nombreFirmante?: string;
    cedulaFirmante?: string;
    emailFirmante?: string;
  };

  tareas: Tarea[];
  notasInternas: string;
}

export interface Tarea {
  id: string;
  contratoId: string;
  titulo: string;
  descripcion: string;
  estado: 'pendiente' | 'en_progreso' | 'completada' | 'entregada';
  fechaLimite: string;
  fechaCompletada?: string;
  evidencias: Evidencia[];
  entregable: boolean;
  fechaEntrega?: string;
  envioCorreo: boolean;
}

export interface Evidencia {
  id: string;
  tareaId: string;
  fecha: string;
  descripcion: string;
  tipo: 'foto' | 'video' | 'enlace' | 'archivo';
  url?: string;
  archivo?: string;
  enviadaCliente: boolean;
}

export interface Contacto {
  id: string;
  nombre: string;
  email: string;
  telefono?: string;
  empresa?: string;
  servicio?: string;
  mensaje: string;
  fecha: string;
  leido: boolean;
  respondido: boolean;
}

export const SERVICIOS: {
  id: string;
  nombre: string;
  planes: { nombre: string; precio: number; periodo: string; incluye: string[] }[];
}[] = [
  {
    id: 'branding',
    nombre: 'Branding e Identidad',
    planes: [
      { nombre: 'Identidad esencial', precio: 1800000, periodo: 'COP único', incluye: ['Logotipo y versiones', 'Paleta y tipografías', 'Plantillas de redes', 'Mini manual'] },
      { nombre: 'Marca completa', precio: 3800000, periodo: 'COP único', incluye: ['Todo lo anterior', 'Sistema gráfico completo', 'Papelería y aplicaciones', 'Manual de marca extenso'] },
      { nombre: 'Rebranding', precio: 6000000, periodo: 'COP único', incluye: ['Auditoría de marca actual', 'Estrategia de transición', 'Sistema completo', 'Plan de implementación'] },
    ],
  },
  {
    id: 'estrategia-digital',
    nombre: 'Estrategia Digital',
    planes: [
      { nombre: 'Arranque', precio: 1200000, periodo: 'COP/mes', incluye: ['Auditoría inicial', 'Estrategia trimestral', '1 plataforma de pauta', 'Reporte mensual'] },
      { nombre: 'Crecimiento', precio: 2500000, periodo: 'COP/mes', incluye: ['Google + Meta', 'Optimización semanal', 'Landing de campaña', 'Reporte quincenal'] },
      { nombre: 'Full', precio: 4500000, periodo: 'COP/mes', incluye: ['Todo lo de Crecimiento', 'Automatización WhatsApp', 'Embudo completo', 'Equipo dedicado', 'Reporte semanal'] },
    ],
  },
  {
    id: 'contenido-y-produccion',
    nombre: 'Contenido y Producción',
    planes: [
      { nombre: 'Esencial', precio: 900000, periodo: 'COP/mes', incluye: ['12 piezas gráficas', 'Copywriting incluido', 'Línea gráfica base', '1 ronda de ajustes'] },
      { nombre: 'Contenido pro', precio: 1900000, periodo: 'COP/mes', incluye: ['20 piezas gráficas', '4 videos cortos', 'Copywriting completo', 'Sesión de fotos mensual', '2 rondas de ajustes'] },
      { nombre: 'Estudio', precio: 3500000, periodo: 'COP/mes', incluye: ['Piezas ilimitadas', '8 videos al mes', 'Fotografía profesional', 'Motion graphics', 'Equipo dedicado'] },
    ],
  },
  {
    id: 'seo-local',
    nombre: 'SEO Local',
    planes: [
      { nombre: 'Auditoría', precio: 1500000, periodo: 'COP único', incluye: ['Auditoría técnica completa', 'Mapa de keywords', 'Plan de acción priorizado', 'Sesión de explicación'] },
      { nombre: 'SEO local', precio: 1800000, periodo: 'COP/mes', incluye: ['Correcciones técnicas', 'Google Business optimizado', '2 contenidos al mes', 'Gestión de reseñas', 'Reporte de posiciones'] },
      { nombre: 'SEO completo', precio: 3500000, periodo: 'COP/mes', incluye: ['Todo lo de SEO local', '4 contenidos al mes', 'Link building', 'SEO técnico avanzado', 'Analista dedicado'] },
    ],
  },
  {
    id: 'publicidad-google-ads',
    nombre: 'Publicidad (Google/Meta Ads)',
    planes: [
      { nombre: 'Gestión básica', precio: 900000, periodo: 'COP/mes', incluye: ['1 plataforma', 'Hasta 3 campañas', 'Medición verificada', 'Reporte mensual'] },
      { nombre: 'Gestión completa', precio: 1800000, periodo: 'COP/mes', incluye: ['Google + Meta', 'Campañas ilimitadas', 'Creatividades incluidas', 'Landing de campaña', 'Reporte quincenal'] },
      { nombre: 'Performance', precio: 3500000, periodo: 'COP/mes', incluye: ['Todo lo anterior', 'Remarketing avanzado', 'Embudos completos', 'Analista dedicado', 'Reporte semanal'] },
    ],
  },
  {
    id: 'desarrollo-web',
    nombre: 'Desarrollo Web',
    planes: [
      { nombre: 'Landing', precio: 2500000, periodo: 'COP único', incluye: ['1 página larga', 'Diseño propio', 'Formulario y WhatsApp', 'SEO básico'] },
      { nombre: 'Sitio corporativo', precio: 5500000, periodo: 'COP único', incluye: ['Hasta 8 secciones', 'Blog integrado', 'SEO técnico completo', 'Panel de contenidos', 'Analítica configurada'] },
      { nombre: 'Web a medida', precio: 12000000, periodo: 'COP único', incluye: ['Secciones ilimitadas', 'Integraciones a medida', 'Multi-idioma', 'Roles de usuario', 'Soporte 3 meses'] },
    ],
  },
  {
    id: 'desarrollo-de-apps',
    nombre: 'Desarrollo de Apps',
    planes: [
      { nombre: 'App básica', precio: 8000000, periodo: 'COP único', incluye: ['Prototipo navegable', 'Desarrollo Android/iOS', 'Publicación en tiendas', 'Soporte 1 mes'] },
      { nombre: 'App completa', precio: 15000000, periodo: 'COP único', incluye: ['Todo lo anterior', 'Backend y base de datos', 'Autenticación y roles', 'Notificaciones push', 'Soporte 3 meses'] },
    ],
  },
  {
    id: 'ecommerce',
    nombre: 'E-commerce / Tienda Online',
    planes: [
      { nombre: 'Tienda básica', precio: 6000000, periodo: 'COP único', incluye: ['Catálogo hasta 50 productos', 'Pasarela de pagos', 'Panel admin', 'Cálculo de envío'] },
      { nombre: 'Tienda pro', precio: 11000000, periodo: 'COP único', incluye: ['Catálogo ilimitado', 'Roles y permisos', 'Cupones y promociones', 'CRM básico', 'SEO de producto'] },
    ],
  },
  {
    id: 'software-a-medida',
    nombre: 'Software a Medida',
    planes: [
      { nombre: 'MVP', precio: 10000000, periodo: 'COP único', incluye: ['Levantamiento funcional', 'Prototipo', 'Desarrollo core', 'Despliegue', 'Soporte 1 mes'] },
      { nombre: 'Sistema completo', precio: 25000000, periodo: 'COP único', incluye: ['Todo lo anterior', 'Múltiples módulos', 'Integraciones', 'Documentación', 'Soporte 3 meses'] },
    ],
  },
  {
    id: 'automatizacion-whatsapp',
    nombre: 'Automatización WhatsApp',
    planes: [
      { nombre: 'Business', precio: 1200000, periodo: 'COP único', incluye: ['WhatsApp Business configurado', 'Respuestas rápidas y catálogo', 'Mensajes de ausencia', 'Capacitación'] },
      { nombre: 'Automatizado', precio: 3500000, periodo: 'COP único', incluye: ['API oficial gestionada', 'Flujos conversacionales', 'Derivación multi-agente', 'Integración con CRM', 'Plantillas aprobadas'] },
      { nombre: 'Campañas', precio: 700000, periodo: 'COP/mes', incluye: ['Gestión de envíos', 'Segmentación de listas', 'Plantillas nuevas al mes', 'Reporte de entrega y respuesta'] },
    ],
  },
  // === PRODUCTOS DE PORTAFOLIO ===
  {
    id: 'p-book',
    nombre: 'P-Book (Salón/Barbería/Spa)',
    planes: [
      { nombre: 'Básico', precio: 2500000, periodo: 'COP único', incluye: ['Deploy Firebase', 'Hasta 5 servicios', '1 trabajador', 'Reservas online', 'Tarjeta de fidelidad', 'WhatsApp inbox', 'Capacitación 1h'] },
      { nombre: 'Profesional', precio: 5000000, periodo: 'COP único', incluye: ['Servicios ilimitados', 'Empleados ilimitados', 'Campañas promocionales', 'Sistema de sorteos', 'Landing page', 'Reportes', 'Soporte 3 meses'] },
      { nombre: 'Enterprise', precio: 9000000, periodo: 'COP único', incluye: ['Multi-sucursal', 'White-label', 'App móvil PWA', 'Pagos online', 'API', 'Soporte 6 meses'] },
    ],
  },
  {
    id: 'p-urban',
    nombre: 'P-Urban (Gestión Residencial)',
    planes: [
      { nombre: 'Comunidad', precio: 6000000, periodo: 'COP único', incluye: ['Hasta 50 unidades', '3 roles', 'Control de acceso', 'Notificaciones', 'Dashboard', 'Capacitación 2h'] },
      { nombre: 'Edificio', precio: 12000000, periodo: 'COP único', incluye: ['Hasta 200 unidades', '5 roles', 'Asambleas virtuales', 'Facturación', 'QR visitantes', 'Reportes', 'Soporte 3 meses'] },
      { nombre: 'Corporativo', precio: 20000000, periodo: 'COP único', incluye: ['Multi-edificio', 'Roles personalizados', 'Contabilidad', 'App PWA', 'API', 'Soporte 6 meses'] },
    ],
  },
  {
    id: 'p-foodie',
    nombre: 'P-Foodie (Delivery/Restaurantes)',
    planes: [
      { nombre: 'Básico', precio: 3000000, periodo: 'COP único', incluye: ['Menú digital', 'Sistema de pedidos', '1 sede', 'Panel admin', 'Notificaciones', 'Capacitación 1h'] },
      { nombre: 'Profesional', precio: 6000000, periodo: 'COP único', incluye: ['Multi-sede', 'GPS en vivo', 'Pagos contraentrega/online', 'Repartidores', 'Reportes', 'Soporte 3 meses'] },
      { nombre: 'Enterprise', precio: 12000000, periodo: 'COP único', incluye: ['Marketplace multi-restaurante', 'App móvil', 'Reseñas', 'Fidelización', 'Pagos integrados', 'Soporte 6 meses'] },
    ],
  },
  {
    id: 'pquote',
    nombre: 'PQuote (Facturación/Cotizaciones)',
    planes: [
      { nombre: 'Personal', precio: 500000, periodo: 'COP único', incluye: ['1 usuario', 'Todas las funciones', 'Actualizaciones 1 año', 'Soporte email'] },
      { nombre: 'Business', precio: 1500000, periodo: 'COP único', incluye: ['5 usuarios', 'White-label', 'Soporte prioritario 3 meses', 'Actualizaciones 1 año'] },
      { nombre: 'Enterprise', precio: 3500000, periodo: 'COP único', incluye: ['Ilimitado', 'Personalización', 'Código fuente', 'Soporte 1 año'] },
    ],
  },
  {
    id: 'p-call',
    nombre: 'P-Call (Call Center VoIP + IA)',
    planes: [
      { nombre: 'Básico', precio: 4000000, periodo: 'COP único', incluye: ['500 min/mes', '1 agente', 'IA Gemini', 'CSV', 'Dashboard'] },
      { nombre: 'Profesional', precio: 8000000, periodo: 'COP único', incluye: ['2000 min/mes', '5 agentes', 'IA avanzada', 'Múltiples campañas', 'Reportes', 'Soporte 3 meses'] },
      { nombre: 'Enterprise', precio: 15000000, periodo: 'COP único', incluye: ['Minutos ilimitados', 'Agentes ilimitados', 'IA personalizada', 'CRM', 'Reportes', 'Soporte 6 meses'] },
    ],
  },
  {
    id: 'whatsender',
    nombre: 'WhatsApp Sender (Marketing Masivo)',
    planes: [
      { nombre: 'Básico', precio: 300000, periodo: 'COP único', incluye: ['1PC', '500 contactos/mes', 'Texto', 'CSV'] },
      { nombre: 'Pro', precio: 700000, periodo: 'COP único', incluye: ['3PCs', 'Ilimitado', 'Multimedia', 'Programación', 'Soporte 3 meses'] },
      { nombre: 'White-label', precio: 1500000, periodo: 'COP único', incluye: ['Rebranding', 'Código fuente', 'Distribución', 'Soporte 6 meses'] },
    ],
  },
  {
    id: 'spider',
    nombre: 'Spider (Scraping/Leads)',
    planes: [
      { nombre: 'Licencia', precio: 400000, periodo: 'COP único', incluye: ['Script Python', 'Guía', 'Soporte email'] },
      { nombre: 'Servicio', precio: 800000, periodo: 'COP único', incluye: ['1000 negocios', 'Emails + teléfonos', 'CSV/JSON', 'Limpieza'] },
      { nombre: 'Mensual', precio: 300000, periodo: 'COP/mes', incluye: ['5000 negocios/mes', 'Reporte', 'Deduplicación', 'CSV + JSON'] },
    ],
  },
  {
    id: 'gdc',
    nombre: 'GDC (Certificados Masivos)',
    planes: [
      { nombre: 'Licencia', precio: 2000000, periodo: 'COP único', incluye: ['App web', 'Plantillas', 'Envío masivo email', 'QR', 'Soporte 1 mes'] },
      { nombre: 'Servicio', precio: 500000, periodo: 'COP único', incluye: ['Hasta 500 certificados', 'Diseño personalizado', 'Envío email', 'QR'] },
    ],
  },
];

export const FORMAS_PAGO = [
  'Contado (10% descuento)',
  '2 cuotas: 50/50',
  '3 cuotas mensuales',
  '6 cuotas mensuales',
];

export const METODOS_PAGO = [
  'Nequi',
  'Daviplata',
  'Bancolombia',
  'Transferencia bancaria',
  'Datáfono (presencial)',
];

export const ESTADOS_CONTRATO: Record<string, { label: string; color: string }> = {
  borrador: { label: 'Borrador', color: 'bg-gray-500' },
  pendiente_firma: { label: 'Pendiente Firma', color: 'bg-yellow-500' },
  firmado: { label: 'Firmado', color: 'bg-blue-500' },
  en_progreso: { label: 'En Progreso', color: 'bg-purple-500' },
  completado: { label: 'Completado', color: 'bg-green-500' },
  cancelado: { label: 'Cancelado', color: 'bg-red-500' },
};

export const ESTADOS_TAREA: Record<string, { label: string; color: string }> = {
  pendiente: { label: 'Pendiente', color: 'bg-gray-500' },
  en_progreso: { label: 'En Progreso', color: 'bg-yellow-500' },
  completada: { label: 'Completada', color: 'bg-blue-500' },
  entregada: { label: 'Entregada', color: 'bg-green-500' },
};