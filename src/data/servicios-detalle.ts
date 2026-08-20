// Capa comercial de cada servicio: diferenciadores, metodología, proceso y planes.
// Complementa a servicios.ts (que tiene el "qué es") con el "por qué nosotros" y el "cuánto".
//
// ⚠️ PRECIOS: los valores de `planes` son RANGOS DE REFERENCIA del mercado colombiano,
// NO tus tarifas. Revísalos y ajústalos antes de publicar. Si prefieres no mostrar
// precios, pon `mostrarPrecios: false` en el servicio y saldrá "Cotización a medida".

export interface Plan {
  nombre: string;
  precio: string;
  periodo: string;
  destacado?: boolean;
  para: string;
  incluye: string[];
}

export interface DetalleServicio {
  mostrarPrecios: boolean;
  diferenciadores: { titulo: string; texto: string }[];
  metodologia: { titulo: string; texto: string }[];
  proceso: { paso: string; titulo: string; texto: string }[];
  planes: Plan[];
}

const PROCESO_BASE = (pasos: [string, string][]) =>
  pasos.map(([titulo, texto], i) => ({ paso: String(i + 1).padStart(2, '0'), titulo, texto }));

export const DETALLE: Record<string, DetalleServicio> = {
  branding: {
    mostrarPrecios: true,
    diferenciadores: [
      { titulo: 'Tres rutas, no tres versiones', texto: 'Presentamos tres conceptos distintos de verdad, no tres variaciones del mismo dibujo.' },
      { titulo: 'Diseñado para todos los tamaños', texto: 'Que funcione igual en un aviso de dos metros que en un avatar de Instagram de 40 píxeles.' },
      { titulo: 'Los archivos son tuyos', texto: 'Vectores, manual y plantillas editables. Cualquier proveedor futuro puede seguir la línea.' },
    ],
    metodologia: [
      { titulo: 'Territorio antes que estética', texto: 'Estudiamos qué espacio visual ocupa tu competencia para no aterrizar donde ya hay ruido.' },
      { titulo: 'Sistema, no logo suelto', texto: 'Color, tipografía, iconografía y fotografía trabajan juntos o la marca no se sostiene.' },
      { titulo: 'Manual accionable', texto: 'Reglas claras de uso para que la marca no se deforme en manos de terceros.' },
    ],
    proceso: PROCESO_BASE([
      ['Diagnóstico', 'Posicionamiento actual, competencia visual y territorio disponible.'],
      ['Concepto', 'Tres rutas creativas con racional estratégico detrás de cada una.'],
      ['Desarrollo', 'Refinamiento de la ruta elegida hasta el logotipo definitivo.'],
      ['Sistema gráfico', 'Paleta, tipografías, iconografía y estilo fotográfico.'],
      ['Aplicaciones', 'Papelería, redes, señalética y piezas comerciales.'],
      ['Manual de marca', 'Documento de uso y entrega de todos los archivos fuente.'],
    ]),
    planes: [
      { nombre: 'Identidad esencial', precio: '$1.800.000', periodo: 'COP único', para: 'Negocios que arrancan y necesitan una base sólida.', incluye: ['Logotipo y versiones', 'Paleta y tipografías', 'Plantillas de redes', 'Mini manual'] },
      { nombre: 'Marca completa', precio: '$3.800.000', periodo: 'COP único', destacado: true, para: 'Marcas que compiten con jugadores visualmente fuertes.', incluye: ['Todo lo anterior', 'Sistema gráfico completo', 'Papelería y aplicaciones', 'Manual de marca extenso'] },
      { nombre: 'Rebranding', precio: 'Desde $6.000.000', periodo: 'COP único', para: 'Empresas con marca existente que necesitan renovarse sin perder equity.', incluye: ['Auditoría de marca actual', 'Estrategia de transición', 'Sistema completo', 'Plan de implementación'] },
    ],
  },

  'estrategia-digital': {
    mostrarPrecios: true,
    diferenciadores: [
      { titulo: 'Estrategia, no plantilla', texto: 'Cada plan sale de auditar tu mercado, tus tres competidores directos y tus márgenes reales. No reciclamos calendarios.' },
      { titulo: 'Medimos ventas, no likes', texto: 'Configuramos conversiones reales: formularios, WhatsApp, llamadas y compras. El reporte habla de costo por cliente, no de alcance.' },
      { titulo: 'Equipo que también programa', texto: 'Si la campaña necesita una landing, un embudo o una automatización, lo construimos nosotros. No dependes de un tercero.' },
    ],
    metodologia: [
      { titulo: 'Primero el diagnóstico', texto: 'Antes de publicar nada revisamos qué busca tu cliente, qué está haciendo tu competencia y dónde estás perdiendo oportunidades hoy.' },
      { titulo: 'Contenido con intención comercial', texto: 'Cada pieza tiene un trabajo: atraer, generar confianza o cerrar. Nada se publica "por llenar el calendario".' },
      { titulo: 'Optimización continua', texto: 'Revisión semanal de campañas y ajuste mensual de estrategia según lo que los datos digan, no según lo que suponíamos en el mes uno.' },
    ],
    proceso: PROCESO_BASE([
      ['Auditoría inicial', 'Revisamos tu presencia digital, la de tu competencia y el volumen de búsqueda de tu categoría.'],
      ['Estrategia y KPIs', 'Definimos objetivos medibles, presupuesto por canal y hoja de ruta por canal.'],
      ['Pauta', 'Configuración y lanzamiento de campañas en Google Ads y/o Meta Ads.'],
      ['Medición', 'Verificación de píxel, eventos de conversión y Tag Manager.'],
      ['Optimización', 'Ajuste semanal de audiencias, creatividades y presupuesto según rendimiento real.'],
      ['Reporte y siguiente ciclo', 'Informe mensual con costo por lead, costo por venta y plan del mes siguiente.'],
    ]),
    planes: [
      { nombre: 'Arranque', precio: '$1.200.000', periodo: 'COP / mes', para: 'Negocios que empiezan y necesitan presencia constante.', incluye: ['Auditoría inicial', 'Estrategia trimestral', '1 plataforma de pauta', 'Reporte mensual'] },
      { nombre: 'Crecimiento', precio: '$2.500.000', periodo: 'COP / mes', destacado: true, para: 'Negocios con producto validado que quieren volumen de clientes.', incluye: ['Google + Meta', 'Optimización semanal', 'Landing de campaña', 'Reporte quincenal'] },
      { nombre: 'Full', precio: '$4.500.000', periodo: 'COP / mes', para: 'Empresas que necesitan estrategia, pauta y tecnología coordinados.', incluye: ['Todo lo de Crecimiento', 'Automatización de WhatsApp', 'Embudo completo', 'Equipo dedicado', 'Reporte semanal'] },
    ],
  },

  'contenido-y-produccion': {
    mostrarPrecios: true,
    diferenciadores: [
      { titulo: 'Línea gráfica propia', texto: 'Nada de plantillas de banco que usan otras mil marcas. Definimos tu sistema visual y todo el contenido sale de ahí.' },
      { titulo: 'Del gráfico al video', texto: 'Piezas gráficas, video corto, video profesional, fotografía y motion graphics en el mismo equipo. No coordinas a cuatro proveedores.' },
      { titulo: 'Formato por red', texto: 'Cada pieza se adapta al formato nativo de su red. No estiramos un post cuadrado y lo llamamos Reel.' },
    ],
    metodologia: [
      { titulo: 'Primero el sistema', texto: 'Definimos plantillas y estilo antes de producir volumen, para que todo sea coherente desde la pieza uno.' },
      { titulo: 'Cada pieza tiene un trabajo', texto: 'Atraer, generar confianza o vender. Nada se produce solo para llenar el calendario.' },
      { titulo: 'Iteramos con datos', texto: 'Revisamos qué formatos rindieron y ajustamos la mezcla del mes siguiente.' },
    ],
    proceso: PROCESO_BASE([
      ['Inmersión de marca', 'Entendemos tu voz, tu producto y a quién le hablas.'],
      ['Línea gráfica', 'Plantillas, paleta, tipografías y estilo fotográfico aprobados por ti.'],
      ['Plan de contenido', 'Mezcla de formatos y temas del mes, con calendario.'],
      ['Producción', 'Diseño de piezas, grabación y edición de video, redacción de textos.'],
      ['Revisión', 'Una ronda de ajustes antes de entregar el paquete final.'],
      ['Entrega y medición', 'Archivos listos para publicar más lectura de qué funcionó.'],
    ]),
    planes: [
      { nombre: 'Esencial', precio: '$900.000', periodo: 'COP / mes', para: 'Marcas que necesitan publicar con constancia.', incluye: ['12 piezas gráficas', 'Copywriting incluido', 'Línea gráfica base', '1 ronda de ajustes'] },
      { nombre: 'Contenido pro', precio: '$1.900.000', periodo: 'COP / mes', destacado: true, para: 'Marcas que compiten en redes y necesitan video.', incluye: ['20 piezas gráficas', '4 videos cortos editados', 'Copywriting completo', 'Sesión de fotos mensual', '2 rondas de ajustes'] },
      { nombre: 'Estudio', precio: '$3.500.000', periodo: 'COP / mes', para: 'Volumen alto y producción audiovisual continua.', incluye: ['Piezas ilimitadas dentro del plan', '8 videos al mes', 'Fotografía profesional', 'Motion graphics', 'Equipo dedicado'] },
    ],
  },

  'seo-local': {
    mostrarPrecios: true,
    diferenciadores: [
      { titulo: 'No prometemos primeras posiciones', texto: 'El algoritmo no se compra. Prometemos trabajo técnico medible y reporte de posiciones para que veas la evolución real.' },
      { titulo: 'Técnico + contenido + ficha', texto: 'El SEO local se gana en tres frentes a la vez. Trabajar solo uno es tirar el presupuesto.' },
      { titulo: 'Lo hacemos en nuestra casa', texto: 'Esta misma web tiene datos estructurados, sitemap dinámico y más de 100 páginas optimizadas. Predicamos con el ejemplo.' },
    ],
    metodologia: [
      { titulo: 'Arreglar antes de crear', texto: 'De nada sirve publicar contenido si el sitio no indexa bien o carga lento. Primero lo técnico.' },
      { titulo: 'Contenido por intención', texto: 'Atacamos búsquedas concretas con intención comercial, no palabras genéricas de mucho volumen y cero conversión.' },
      { titulo: 'Reseñas como activo', texto: 'En búsqueda local las reseñas pesan tanto como el sitio. Montamos el proceso para conseguirlas de forma constante.' },
    ],
    proceso: PROCESO_BASE([
      ['Auditoría técnica', 'Indexación, velocidad, Core Web Vitals, errores de rastreo y canónicas.'],
      ['Investigación de keywords', 'Mapa de términos por intención y dificultad realista.'],
      ['Corrección técnica', 'Implementación de mejoras y datos estructurados.'],
      ['Google Business Profile', 'Ficha optimizada, categorías, fotos y proceso de reseñas.'],
      ['Contenido', 'Artículos y landings que atacan búsquedas con intención comercial.'],
      ['Autoridad y reporte', 'Menciones locales y reporte mensual de posiciones.'],
    ]),
    planes: [
      { nombre: 'Auditoría', precio: '$1.500.000', periodo: 'COP único', para: 'Saber exactamente qué está frenando tu sitio.', incluye: ['Auditoría técnica completa', 'Mapa de keywords', 'Plan de acción priorizado', 'Sesión de explicación'] },
      { nombre: 'SEO local', precio: '$1.800.000', periodo: 'COP / mes', destacado: true, para: 'Negocios que dependen de que los encuentren en su ciudad.', incluye: ['Correcciones técnicas', 'Google Business optimizado', '2 contenidos al mes', 'Gestión de reseñas', 'Reporte de posiciones'] },
      { nombre: 'SEO completo', precio: '$3.500.000', periodo: 'COP / mes', para: 'Competir a nivel nacional en categorías disputadas.', incluye: ['Todo lo de SEO local', '4 contenidos al mes', 'Link building', 'SEO técnico avanzado', 'Analista dedicado'] },
    ],
  },

  'publicidad-google-ads': {
    mostrarPrecios: true,
    diferenciadores: [
      { titulo: 'Las cuentas quedan a tu nombre', texto: 'Tú eres el propietario; nosotros entramos como gestores. Si algún día terminamos, te quedas con todo el histórico.' },
      { titulo: 'Medición verificada', texto: 'Píxel, eventos y Tag Manager comprobados antes de gastar el primer peso. La mayoría de cuentas que auditamos miden mal.' },
      { titulo: 'Reporte de rentabilidad', texto: 'Costo por lead y costo por venta, no impresiones. Si la campaña no es rentable, lo decimos.' },
    ],
    metodologia: [
      { titulo: 'Intención sobre volumen', texto: 'Preferimos 100 clics de gente que quiere comprar que 10.000 de curiosos.' },
      { titulo: 'Estructura limpia', texto: 'Campañas separadas por intención y presupuesto asignado por objetivo, para saber qué funciona.' },
      { titulo: 'Iteración semanal', texto: 'Negativos, pujas, audiencias y creatividades se revisan cada semana, no cada trimestre.' },
    ],
    proceso: PROCESO_BASE([
      ['Auditoría de cuenta', 'Si ya inviertes, revisamos qué está mal antes de tocar presupuesto.'],
      ['Investigación de keywords', 'Volumen, competencia e intención de compra por término.'],
      ['Medición', 'Instalación y verificación de píxel, eventos y conversiones.'],
      ['Estructura y creatividades', 'Campañas, anuncios y extensiones listas para publicar.'],
      ['Lanzamiento controlado', 'Presupuesto escalonado mientras se recogen los primeros datos.'],
      ['Optimización y reporte', 'Ajuste semanal e informe mensual de rentabilidad.'],
    ]),
    planes: [
      { nombre: 'Gestión básica', precio: '$900.000', periodo: 'COP / mes', para: 'Una plataforma, presupuesto de pauta moderado.', incluye: ['1 plataforma (Google o Meta)', 'Hasta 3 campañas', 'Medición verificada', 'Reporte mensual'] },
      { nombre: 'Gestión completa', precio: '$1.800.000', periodo: 'COP / mes', destacado: true, para: 'Negocios que necesitan captar demanda de forma sostenida.', incluye: ['Google + Meta', 'Campañas ilimitadas', 'Creatividades incluidas', 'Landing de campaña', 'Reporte quincenal'] },
      { nombre: 'Performance', precio: 'Desde $3.500.000', periodo: 'COP / mes', para: 'Inversiones publicitarias altas que exigen equipo dedicado.', incluye: ['Todo lo anterior', 'Remarketing avanzado', 'Embudos completos', 'Analista dedicado', 'Reporte semanal'] },
    ],
  },

  'desarrollo-web': {
    mostrarPrecios: true,
    diferenciadores: [
      { titulo: 'Código propio, no plantilla', texto: 'Desarrollamos en React. Nada de WordPress cargado de plugins que tarda seis segundos en abrir.' },
      { titulo: 'SEO técnico incluido', texto: 'Metadatos por página, datos estructurados, sitemap y Core Web Vitals en verde desde el día uno. No es un extra que se cobra aparte.' },
      { titulo: 'Te entregamos todo', texto: 'Dominio, repositorio y accesos a tu nombre. Sin secuestro tecnológico.' },
    ],
    metodologia: [
      { titulo: 'Diseño antes que código', texto: 'Validamos wireframes y diseño visual contigo antes de escribir la primera línea, para no rehacer trabajo.' },
      { titulo: 'Rendimiento como requisito', texto: 'La velocidad no se optimiza al final: condiciona las decisiones técnicas desde el principio.' },
      { titulo: 'Entregas parciales', texto: 'Ves el sitio funcionando por secciones, no un mes de silencio y una sorpresa al final.' },
    ],
    proceso: PROCESO_BASE([
      ['Descubrimiento', 'Entendemos tu negocio, tu cliente y qué acción quieres que ejecute en el sitio.'],
      ['Arquitectura', 'Mapa de secciones, jerarquía de contenidos y estructura de URLs pensada para SEO.'],
      ['Diseño UI/UX', 'Wireframes y diseño visual propio, alineado a tu identidad de marca.'],
      ['Desarrollo', 'Construcción en React con enfoque en velocidad, accesibilidad y semántica.'],
      ['SEO y analítica', 'Datos estructurados, sitemap, Search Console y Analytics verificados.'],
      ['Despliegue y capacitación', 'Publicación con dominio y SSL, más formación para que administres el contenido.'],
    ]),
    planes: [
      { nombre: 'Landing', precio: '$2.500.000', periodo: 'COP único', para: 'Una página de aterrizaje para campañas.', incluye: ['1 página larga', 'Diseño propio', 'Formulario y WhatsApp', 'SEO básico'] },
      { nombre: 'Sitio corporativo', precio: '$5.500.000', periodo: 'COP único', destacado: true, para: 'Empresas que necesitan presencia sólida y posicionable.', incluye: ['Hasta 8 secciones', 'Blog integrado', 'SEO técnico completo', 'Panel de contenidos', 'Analítica configurada'] },
      { nombre: 'Web a medida', precio: 'Desde $12.000.000', periodo: 'COP único', para: 'Proyectos con lógica particular o integraciones.', incluye: ['Secciones ilimitadas', 'Integraciones a medida', 'Multi-idioma', 'Roles de usuario', 'Soporte 3 meses'] },
    ],
  },

  'desarrollo-de-apps': {
    mostrarPrecios: false,
    diferenciadores: [
      { titulo: 'Productos en producción', texto: 'P-Urban, P-Foodie y P-Call son nuestros, están funcionando y tienen usuarios reales. No es portafolio de demos.' },
      { titulo: 'Una base, dos plataformas', texto: 'Android e iOS desde el mismo código, o PWA instalable si el caso lo permite. Menos costo, menos mantenimiento.' },
      { titulo: 'Publicación gestionada', texto: 'Nos encargamos del proceso completo en Google Play y App Store, incluidas fichas y políticas.' },
    ],
    metodologia: [
      { titulo: 'Funcional antes que visual', texto: 'Definimos roles, permisos y flujos críticos antes de diseñar pantallas.' },
      { titulo: 'Entregas por módulo', texto: 'Validas funcionalidades sobre la marcha en vez de esperar al final.' },
      { titulo: 'Seguridad por rol', texto: 'Reglas de acceso a nivel de base de datos, no solo en la interfaz.' },
    ],
    proceso: PROCESO_BASE([
      ['Definición funcional', 'Mapa de pantallas, roles de usuario y flujos críticos del negocio.'],
      ['Prototipo navegable', 'Validas la experiencia completa antes de que exista una línea de código.'],
      ['Backend y datos', 'Infraestructura, modelo de datos y reglas de seguridad por rol.'],
      ['Desarrollo', 'Construcción por módulos con entregas parciales funcionales.'],
      ['Pruebas en dispositivo', 'Testeo real en Android e iOS, no solo en emulador.'],
      ['Publicación', 'Gestión de tiendas, fichas, capturas y política de privacidad.'],
    ]),
    planes: [],
  },

  ecommerce: {
    mostrarPrecios: true,
    diferenciadores: [
      { titulo: 'Pagos colombianos de verdad', texto: 'Wompi y MercadoPago integrados: PSE, Nequi, Bancolombia, Daviplata. No solo tarjeta internacional.' },
      { titulo: 'Panel que tu equipo entiende', texto: 'Roles diferenciados para admin, bodega y soporte. Cada quien ve lo que necesita.' },
      { titulo: 'Producto indexable', texto: 'Datos estructurados de producto y oferta para aparecer en resultados enriquecidos de Google.'},
    ],
    metodologia: [
      { titulo: 'El catálogo manda', texto: 'La estructura de variantes e inventario se define antes que el diseño, porque condiciona todo lo demás.' },
      { titulo: 'Checkout sin fricción', texto: 'Cada campo extra en el checkout cuesta ventas. Pedimos lo mínimo indispensable.' },
      { titulo: 'Operación real', texto: 'Diseñamos pensando en quién despacha, no solo en quién compra.' },
    ],
    proceso: PROCESO_BASE([
      ['Modelo de catálogo', 'Definición de categorías, variantes e inventario.'],
      ['Diseño de tienda', 'Fichas de producto, navegación y checkout optimizado.'],
      ['Desarrollo', 'Construcción de tienda, carrito y panel administrativo.'],
      ['Pasarela de pagos', 'Integración y certificación con Wompi o MercadoPago.'],
      ['Logística', 'Cálculo de envíos, guías y rastreo de pedidos.'],
      ['Capacitación', 'Formación al equipo y acompañamiento en las primeras ventas.'],
    ]),
    planes: [
      { nombre: 'Tienda básica', precio: '$6.000.000', periodo: 'COP único', para: 'Catálogos de hasta 50 productos.', incluye: ['Catálogo con variantes', 'Pasarela de pagos', 'Panel admin', 'Cálculo de envío'] },
      { nombre: 'Tienda pro', precio: '$11.000.000', periodo: 'COP único', destacado: true, para: 'Marcas con operación activa y equipo.', incluye: ['Catálogo ilimitado', 'Roles y permisos', 'Cupones y promociones', 'CRM básico', 'SEO de producto'] },
      { nombre: 'Comercio a medida', precio: 'Cotización', periodo: 'según alcance', para: 'Integración con ERP, multi-bodega o B2B.', incluye: ['Integraciones a medida', 'Multi-bodega', 'Precios por cliente', 'Facturación electrónica'] },
    ],
  },

  'software-a-medida': {
    mostrarPrecios: false,
    diferenciadores: [
      { titulo: 'Ecosistema propio funcionando', texto: 'P-Urban, P-Suite, GDC y P-Call son sistemas nuestros en producción. Sabemos lo que cuesta sostener software, no solo entregarlo.' },
      { titulo: 'El código es tuyo', texto: 'Repositorio y documentación se entregan. Sin licencias por usuario ni dependencia perpetua.' },
      { titulo: 'Tecnología estándar', texto: 'React, TypeScript, Node.js y Firebase. Cualquier equipo puede continuar el trabajo mañana.' },
    ],
    metodologia: [
      { titulo: 'Primero tu proceso', texto: 'Mapeamos cómo opera tu negocio hoy antes de proponer sistema. Automatizar un proceso roto solo lo rompe más rápido.' },
      { titulo: 'Módulos, no big bang', texto: 'Entregamos por partes funcionales para que el equipo adopte progresivamente.' },
      { titulo: 'Documentación viva', texto: 'Documentación técnica y funcional actualizada, no un PDF de la versión uno.' },
    ],
    proceso: PROCESO_BASE([
      ['Levantamiento', 'Entrevistas con las áreas y mapa de procesos actuales.'],
      ['Arquitectura', 'Modelo de datos, roles, permisos y flujos de aprobación.'],
      ['Prototipo', 'Validación de las pantallas críticas antes de desarrollar.'],
      ['Desarrollo por módulos', 'Entregas parciales funcionales cada pocas semanas.'],
      ['Integraciones', 'Conexión con facturación, WhatsApp, Sheets o tu ERP actual.'],
      ['Capacitación y soporte', 'Formación al equipo y acompañamiento en el arranque.'],
    ]),
    planes: [],
  },

  'automatizacion-whatsapp': {
    mostrarPrecios: true,
    diferenciadores: [
      { titulo: 'Construimos estas herramientas', texto: 'WhatsApp Sender es un producto nuestro, en producción. Conocemos los límites de la plataforma por experiencia, no por leerlos.' },
      { titulo: 'Sin riesgo de bloqueo', texto: 'Plantillas aprobadas, control de frecuencia y listas con consentimiento. No hacemos spam porque es la vía rápida a perder el número.' },
      { titulo: 'Todo queda registrado', texto: 'Cada conversación entra a tu CRM como oportunidad, no se pierde en el celular de un vendedor.' },
    ],
    metodologia: [
      { titulo: 'Automatizar lo repetitivo', texto: 'Horarios, precios y ubicación los resuelve el bot; las ventas las cierra tu equipo.' },
      { titulo: 'Salida a humano siempre', texto: 'Todo flujo tiene una vía de escape a persona real. Nada de laberintos sin salida.' },
      { titulo: 'Cumplir las reglas', texto: 'Trabajamos dentro de las políticas de Meta para que la cuenta sea sostenible a años, no a meses.' },
    ],
    proceso: PROCESO_BASE([
      ['Mapa de conversaciones', 'Analizamos qué te preguntan realmente tus clientes hoy.'],
      ['Diseño de flujos', 'Menús y respuestas automáticas para el 80% de consultas frecuentes.'],
      ['Configuración', 'WhatsApp Business o API oficial, perfil, catálogo y etiquetas.'],
      ['Integración', 'Conexión con CRM, Sheets o tu sistema para registrar cada contacto.'],
      ['Pruebas', 'Recorremos todos los flujos antes de abrirlo a clientes reales.'],
      ['Capacitación', 'Formamos a tu equipo en el manejo y la derivación.'],
    ]),
    planes: [
      { nombre: 'Business', precio: '$1.200.000', periodo: 'COP único', para: 'Negocios pequeños que venden por WhatsApp.', incluye: ['WhatsApp Business configurado', 'Respuestas rápidas y catálogo', 'Mensajes de ausencia', 'Capacitación'] },
      { nombre: 'Automatizado', precio: '$3.500.000', periodo: 'COP único', destacado: true, para: 'Operaciones con volumen de mensajes y varios agentes.', incluye: ['API oficial gestionada', 'Flujos conversacionales', 'Derivación multi-agente', 'Integración con CRM', 'Plantillas aprobadas'] },
      { nombre: 'Campañas', precio: '$700.000', periodo: 'COP / mes', para: 'Envíos masivos recurrentes y seguimiento.', incluye: ['Gestión de envíos', 'Segmentación de listas', 'Plantillas nuevas al mes', 'Reporte de entrega y respuesta'] },
    ],
  },
};

export const getDetalle = (slug: string) => DETALLE[slug];
