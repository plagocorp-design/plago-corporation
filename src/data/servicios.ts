// Catálogo de servicios para las landings programáticas /servicios/:servicio/:ciudad
// 9 servicios — sin superposición. Cada uno aporta contenido propio y sustancial.

export interface Servicio {
  slug: string;
  nombre: string;
  h1: string;
  claim: string;
  descripcion: string;
  incluye: { titulo: string; detalle: string }[];
  entregables: string[];
  plazo: string;
  paraQuien: string;
  faq: { q: string; a: string }[];
  relacionados: string[];
  keywords: string[];
}

export const SERVICIOS: Servicio[] = [
  {
    slug: 'branding',
    nombre: 'Branding e identidad',
    h1: 'Branding y diseño de identidad de marca',
    claim: 'Una marca que se reconoce, se recuerda y justifica su precio.',
    descripcion:
      'Construimos identidad de marca completa: naming cuando hace falta, logotipo, sistema de color, tipografías, aplicaciones y manual de uso. Todo pensado para funcionar igual en un aviso de dos metros que en un perfil de Instagram.',
    incluye: [
      { titulo: 'Diagnóstico de marca', detalle: 'Posicionamiento actual, competencia visual y territorio disponible.' },
      { titulo: 'Identidad visual', detalle: 'Logotipo principal, versiones secundarias, isotipo y usos incorrectos.' },
      { titulo: 'Sistema gráfico', detalle: 'Paleta, tipografías, iconografía y estilo fotográfico.' },
      { titulo: 'Aplicaciones', detalle: 'Papelería, redes sociales, señalética y piezas comerciales.' },
      { titulo: 'Manual de marca', detalle: 'Documento con reglas de uso para que cualquier proveedor mantenga la coherencia.' },
    ],
    entregables: ['Logotipo en todos los formatos (SVG, PNG, PDF)', 'Manual de marca en PDF', 'Plantillas editables para redes', 'Paleta y tipografías licenciadas'],
    plazo: 'Entre 3 y 6 semanas.',
    paraQuien: 'Negocios que van a lanzar, que crecieron y se les quedó chica la imagen, o que compiten con marcas visualmente más sólidas.',
    faq: [
      { q: '¿Cuántas propuestas de logo entregan?', a: 'Presentamos tres rutas conceptuales distintas, no tres variaciones del mismo dibujo. Sobre la elegida hacemos rondas de ajuste hasta cerrar.' },
      { q: '¿Entregan los archivos editables?', a: 'Sí. Entregamos vectores, versiones en todos los formatos y el manual de marca. La propiedad es tuya.' },
      { q: '¿Incluye registro de marca?', a: 'El registro ante la SIC es un trámite aparte, pero te orientamos sobre viabilidad y te acompañamos en el proceso.' },
    ],
    relacionados: ['estrategia-digital', 'contenido-y-produccion', 'desarrollo-web'],
    keywords: ['branding', 'diseño de logo', 'identidad de marca', 'manual de marca', 'branding para colegios', 'branding para consultorios', 'branding para empresas', 'branding para gimnasios', 'branding para negocios', 'branding para pymes', 'branding para salones de belleza', 'branding para tiendas', 'cotización branding', 'cuánto cuesta branding', 'agencia branding', 'crear branding', 'buscar branding', 'dónde branding', 'branding Armenia', 'branding Barranquilla', 'branding Bogotá', 'branding Bucaramanga', 'branding Cali', 'branding Cartagena', 'branding Chapinero', 'branding Engativá', 'branding Fontibón', 'branding Ibagué', 'branding Kennedy', 'branding Manizales', 'branding Medellín', 'branding Neiva', 'branding Pasto', 'branding Pereira', 'branding Popayán', 'branding Usaquén', 'branding Villavicencio'],
  },
  {
    slug: 'estrategia-digital',
    nombre: 'Estrategia digital',
    h1: 'Estrategia de marketing digital',
    claim: 'Plan, pauta y medición que se traducen en clientes, no en métricas de vanidad.',
    descripcion:
      'Diseñamos la estrategia digital de tu negocio: investigación de mercado, definición de propuesta de valor, calendario editorial, campañas de pauta y reporte de conversiones reales. No producimos contenido ni gestionamos redes — eso es otro servicio. Aquí armamos el plan y ejecutamos la pauta.',
    incluye: [
      { titulo: 'Auditoría inicial', detalle: 'Revisamos tu presencia actual, la de tus tres competidores directos y el volumen de búsqueda de tu categoría.' },
      { titulo: 'Estrategia y roadmap', detalle: 'Plan trimestral con objetivos, KPIs y hoja de ruta por canal.' },
      { titulo: 'Pauta y optimización', detalle: 'Campañas en Meta Ads y Google Ads con seguimiento de conversiones y optimización semanal.' },
      { titulo: 'Medición correcta', detalle: 'Píxel, eventos de conversión y Google Tag Manager configurados y verificados.' },
      { titulo: 'Reporte mensual', detalle: 'Informe con alcance, interacción, leads, costo por lead y recomendaciones accionables.' },
    ],
    entregables: ['Plan estratégico trimestral', 'Campañas configuradas con píxel y conversiones', 'Informe mensual de resultados', 'Dashboard de métricas'],
    plazo: 'Primeros resultados medibles entre la semana 4 y la 8.',
    paraQuien: 'Negocios con producto o servicio validado que necesitan volumen constante de clientes y hoy dependen del voz a voz.',
    faq: [
      { q: '¿Cuánto cuesta una estrategia de marketing digital?', a: 'Depende del alcance y del presupuesto de pauta. Trabajamos con planes mensuales que se ajustan al tamaño del negocio; en la primera llamada te damos un rango concreto sin compromiso.' },
      { q: '¿Necesito invertir en pauta desde el primer mes?', a: 'No es obligatorio, pero sí recomendable. El contenido orgánico construye marca a mediano plazo; la pauta genera demanda desde la primera semana. Lo ideal es combinarlos.' },
      { q: '¿En cuánto tiempo veo resultados?', a: 'Las campañas de pauta arrancan a generar contactos en días. El posicionamiento orgánico y la construcción de comunidad toman entre 3 y 6 meses de trabajo sostenido.' },
    ],
    relacionados: ['seo-local', 'contenido-y-produccion', 'publicidad-google-ads'],
    keywords: ['estrategia digital', 'marketing digital', 'pauta digital', 'campañas digitales', 'consultoría digital', 'transformación digital', 'cuánto cuesta estrategia digital', 'cuánto cuesta marketing digital', 'cuánto cuesta consultoría digital', 'cotización consultoría digital', 'cotizar consultoría digital', 'crear consultoría digital', 'buscar consultoría digital', 'dónde consultoría digital', 'agencia consultoría digital', 'agencia estrategia digital', 'agencia transformación digital', 'especialista estrategia digital', 'experto estrategia digital', 'hacer estrategia digital', 'estrategia digital Armenia', 'estrategia digital Barranquilla', 'estrategia digital Bucaramanga', 'estrategia digital Cali', 'estrategia digital Cúcuta', 'estrategia digital Engativá', 'estrategia digital Fontibón', 'estrategia digital Ibagué', 'estrategia digital Kennedy', 'estrategia digital Medellín', 'estrategia digital Pasto', 'estrategia digital Pereira', 'estrategia digital Santa Marta', 'estrategia digital Usaquén', 'estrategia digital Villavicencio'],
  },
  {
    slug: 'contenido-y-produccion',
    nombre: 'Contenido y producción',
    h1: 'Creación de contenido y producción audiovisual',
    claim: 'El material visual y audiovisual que tu marca necesita para existir en redes y pauta.',
    descripcion:
      'Producimos todo el contenido que tu marca necesita: piezas gráficas, video corto para Reels y TikTok, video profesional, fotografía de producto, copywriting y motion graphics. Trabajamos con línea gráfica definida, no con plantillas de banco. Una sola referencia para contenido de redes y producción de alto impacto.',
    incluye: [
      { titulo: 'Línea gráfica', detalle: 'Definimos plantillas, paleta y estilo para que todo tu contenido se reconozca como tuyo de un vistazo.' },
      { titulo: 'Piezas gráficas', detalle: 'Carruseles, posts, historias y anuncios adaptados al formato de cada red.' },
      { titulo: 'Video corto', detalle: 'Reels, TikToks y Shorts con guion, edición, subtítulos y música licenciada.' },
      { titulo: 'Video profesional', detalle: 'Producción completa con rodaje, iluminación, postproducción y motion graphics.' },
      { titulo: 'Fotografía de producto', detalle: 'Sesión en estudio o locación, con retoque y entrega en todos los formatos.' },
      { titulo: 'Copywriting', detalle: 'Textos con la voz de tu marca, no descripciones genéricas de producto.' },
      { titulo: 'Drone y aéreas', detalle: 'Tomas aéreas para inmuebles, eventos, hotelería y espacios comerciales.' },
    ],
    entregables: ['Línea gráfica y plantillas editables', 'Paquete mensual de piezas', 'Videos cortos editados', 'Video master en 4K', 'Banco de fotografías retocadas', 'Textos listos para publicar', 'Archivos fuente'],
    plazo: 'Primer paquete entregado en 2 semanas desde la aprobación de la línea gráfica.',
    paraQuien: 'Marcas que necesitan verse serias y profesionales, tanto en redes como en pauta y medios.',
    faq: [
      { q: '¿Cuántas piezas incluye al mes?', a: 'Depende del plan: desde 12 piezas mensuales hasta paquetes con video y fotografía incluidos. Lo ajustamos a tu ritmo de publicación real, no al que suena bien en una propuesta.' },
      { q: '¿Necesito darles fotos o material?', a: 'No es indispensable. Podemos trabajar con material que ya tengas o producir desde cero con sesión de fotografía y video. Si el producto lo permite, también usamos generación con IA.' },
      { q: '¿Puedo usar el video en pauta?', a: 'Sí, y de hecho lo entregamos ya adaptado: versión horizontal, vertical y cuadrada, con y sin subtítulos, listas para Meta Ads y Google Ads.' },
    ],
    relacionados: ['estrategia-digital', 'branding', 'seo-local'],
    keywords: ['creación de contenido', 'producción audiovisual', 'contenido para redes', 'video promocional', 'fotografía de producto', 'content marketing', 'marketing de contenidos', 'video marketing', 'influencer marketing', 'cuánto cuesta content marketing', 'cuánto cuesta video marketing', 'cuánto cuesta influencer marketing', 'cotizar content marketing', 'cotizar video marketing', 'crear content marketing', 'buscar content marketing', 'buscar video marketing', 'agencia content marketing', 'agencia marketing de contenidos', 'experto content marketing', 'hacer content marketing', 'content marketing Armenia', 'content marketing Barranquilla', 'content marketing Bucaramanga', 'content marketing Cali', 'content marketing Cúcuta', 'content marketing Engativá', 'content marketing Ibagué', 'content marketing Kennedy', 'content marketing Manizales', 'content marketing Medellín', 'content marketing Neiva', 'content marketing Pasto', 'content marketing Pereira', 'content marketing Popayán', 'content marketing Sincelejo', 'content marketing Villavicencio'],
  },
  {
    slug: 'seo-local',
    nombre: 'SEO y posicionamiento local',
    h1: 'Posicionamiento SEO y SEO local',
    claim: 'Aparecer primero cuando alguien busca lo que vendes, cerca de donde estás.',
    descripcion:
      'Trabajamos SEO técnico, de contenidos y local: optimización del sitio, datos estructurados, Google Business Profile, reseñas, coherencia de datos de contacto y creación de contenido que responde a lo que tu cliente busca realmente.',
    incluye: [
      { titulo: 'Auditoría técnica', detalle: 'Indexación, velocidad, Core Web Vitals, errores de rastreo y canónicas.' },
      { titulo: 'Investigación de palabras clave', detalle: 'Mapa de términos por intención y dificultad realista.' },
      { titulo: 'Google Business Profile', detalle: 'Ficha optimizada, categorías correctas, fotos, publicaciones y gestión de reseñas.' },
      { titulo: 'Datos estructurados', detalle: 'JSON-LD de negocio local, servicios, FAQ y migas de pan.' },
      { titulo: 'Contenido posicionable', detalle: 'Artículos y landings que atacan búsquedas concretas con intención comercial.' },
    ],
    entregables: ['Informe de auditoría', 'Mapa de palabras clave', 'Ficha de Google optimizada', 'Contenido publicado mensual', 'Reporte de posiciones'],
    plazo: 'Mejoras técnicas inmediatas; posiciones sostenidas entre el mes 3 y el 6.',
    paraQuien: 'Negocios locales que dependen de que los encuentren en Google y hoy no aparecen en el mapa ni en las primeras posiciones.',
    faq: [
      { q: '¿Cuánto tarda el SEO en dar resultados?', a: 'Las correcciones técnicas se notan en semanas. El posicionamiento por contenido toma entre 3 y 6 meses, y sigue creciendo si el trabajo es constante. Desconfía de quien te prometa primeras posiciones en 30 días.' },
      { q: '¿Garantizan la primera posición en Google?', a: 'No, y nadie serio puede hacerlo: el algoritmo no se compra. Lo que garantizamos es un trabajo técnico y de contenido medible, con reporte de posiciones para que veas la evolución real.' },
      { q: '¿Qué es el SEO local?', a: 'Es el trabajo que hace que tu negocio aparezca en el mapa de Google y en las búsquedas con intención geográfica, como "agencia de publicidad cerca de mí". Depende sobre todo de tu ficha de Google, las reseñas y la coherencia de tus datos de contacto.' },
    ],
    relacionados: ['desarrollo-web', 'estrategia-digital', 'publicidad-google-ads'],
    keywords: ['SEO', 'posicionamiento web', 'SEO local', 'aparecer en Google', 'posicionamiento en buscadores', 'cuánto cuesta SEO', 'cotización SEO', 'cotizar SEO', 'buscar SEO', 'dónde SEO', 'agencia SEO', 'agencia posicionamiento web', 'especialista SEO', 'experto SEO', 'SEO Armenia', 'SEO Barranquilla', 'SEO Barrios Unidos', 'SEO Bogotá', 'SEO Bucaramanga', 'SEO Cali', 'SEO Cartagena', 'SEO Chapinero', 'SEO Engativá', 'SEO Fontibón', 'SEO Ibagué', 'SEO Kennedy', 'SEO Manizales', 'SEO Medellín', 'SEO Neiva', 'SEO Pasto', 'SEO Pereira', 'SEO Popayán', 'SEO Santa Marta', 'SEO Sincelejo', 'SEO Suba', 'SEO Usaquén', 'SEO Villavicencio'],
  },
  {
    slug: 'publicidad-google-ads',
    nombre: 'Publicidad en Google y Meta',
    h1: 'Gestión de campañas en Google Ads y Meta Ads',
    claim: 'Pauta con seguimiento de conversiones, no con métricas de vanidad.',
    descripcion:
      'Configuramos y optimizamos campañas de búsqueda, display, shopping y remarketing en Google Ads, y campañas de tráfico, conversión y mensajes en Meta. Con píxel bien instalado, conversiones verificadas y reporte de costo por cliente real.',
    incluye: [
      { titulo: 'Investigación de palabras clave', detalle: 'Volumen, competencia e intención de compra por término.' },
      { titulo: 'Estructura de campañas', detalle: 'Separación por intención y presupuesto asignado por objetivo.' },
      { titulo: 'Medición correcta', detalle: 'Píxel, eventos de conversión y Google Tag Manager verificados.' },
      { titulo: 'Optimización semanal', detalle: 'Ajuste de pujas, negativos, creatividades y audiencias.' },
      { titulo: 'Reporte de rentabilidad', detalle: 'Costo por lead, costo por venta y retorno sobre la inversión publicitaria.' },
    ],
    entregables: ['Cuentas configuradas a tu nombre', 'Medición verificada', 'Creatividades y copies', 'Informe mensual de rentabilidad'],
    plazo: 'Campañas activas en 7 a 10 días desde el arranque.',
    paraQuien: 'Negocios que ya invierten en pauta sin saber qué campaña les trae clientes, o que quieren empezar sin quemar presupuesto.',
    faq: [
      { q: '¿Cuál es el presupuesto mínimo de pauta?', a: 'Depende de la competencia de tu categoría. En servicios locales se puede arrancar con presupuestos modestos; en categorías muy disputadas hace falta más volumen para obtener datos útiles.' },
      { q: '¿Las cuentas quedan a mi nombre?', a: 'Sí, siempre. Configuramos las cuentas con tu correo como propietario y nosotros entramos como gestores. Si algún día terminamos, te quedas con el histórico.' },
      { q: '¿Google Ads o Meta Ads?', a: 'Google captura demanda existente (alguien ya te está buscando). Meta genera demanda nueva. Si vendes algo que la gente busca, empieza por Google; si tienes que explicar el producto, por Meta.' },
    ],
    relacionados: ['estrategia-digital', 'seo-local', 'ecommerce'],
    keywords: ['Google Ads', 'Meta Ads', 'publicidad en internet', 'campañas digitales', 'Facebook Ads', 'Instagram Ads', 'cuánto cuesta Google Ads', 'cuánto cuesta Meta Ads', 'cuánto cuesta publicidad digital', 'cotización Google Ads', 'cotización Meta Ads', 'cotizar Meta Ads', 'agencia Google Ads', 'agencia Facebook Ads', 'agencia publicidad digital', 'crear Google Ads', 'crear Instagram Ads', 'hacer Facebook Ads', 'hacer Meta Ads', 'especialista Facebook Ads', 'experto Meta Ads', 'Google Ads Armenia', 'Google Ads Barranquilla', 'Google Ads Bogotá', 'Google Ads Bucaramanga', 'Google Ads Cali', 'Google Ads Cartagena', 'Google Ads Chapinero', 'Google Ads Engativá', 'Google Ads Fontibón', 'Google Ads Ibagué', 'Google Ads Kennedy', 'Google Ads Manizales', 'Google Ads Medellín', 'Google Ads Neiva', 'Google Ads Pasto', 'Google Ads Pereira', 'Google Ads Popayán', 'Google Ads Santa Marta', 'Google Ads Sincelejo', 'Google Ads Suba', 'Google Ads Usaquén', 'Google Ads Villavicencio', 'Meta Ads Armenia', 'Meta Ads Barranquilla', 'Meta Ads Bogotá', 'Meta Ads Bucaramanga', 'Meta Ads Cali', 'Meta Ads Cartagena', 'Meta Ads Chapinero', 'Meta Ads Engativá', 'Meta Ads Fontibón', 'Meta Ads Ibagué', 'Meta Ads Kennedy', 'Meta Ads Manizales', 'Meta Ads Medellín', 'Meta Ads Neiva', 'Meta Ads Pasto', 'Meta Ads Pereira', 'Meta Ads Popayán', 'Meta Ads Santa Marta', 'Meta Ads Sincelejo', 'Meta Ads Suba', 'Meta Ads Usaquén', 'Meta Ads Villavicencio', 'Facebook Ads para barberías', 'Facebook Ads para clínicas', 'Facebook Ads para colegios', 'Facebook Ads para emprendedores', 'Facebook Ads para empresas', 'Facebook Ads para gimnasios', 'Facebook Ads para startups', 'Facebook Ads para tiendas', 'Instagram Ads para barberías', 'Instagram Ads para clínicas', 'Instagram Ads para colegios', 'Instagram Ads para emprendedores', 'Instagram Ads para empresas', 'Instagram Ads para gimnasios', 'Instagram Ads para startups', 'Instagram Ads para tiendas', 'Meta Ads para barberías', 'Meta Ads para clínicas', 'Meta Ads para colegios', 'Meta Ads para emprendedores', 'Meta Ads para empresas', 'Meta Ads para gimnasios', 'Meta Ads para startups', 'Meta Ads para tiendas'],
  },
  {
    slug: 'desarrollo-web',
    nombre: 'Desarrollo web',
    h1: 'Desarrollo de páginas web',
    claim: 'Sitios rápidos, indexables y pensados para convertir.',
    descripcion:
      'Construimos sitios web a medida con React y arquitecturas modernas: carga rápida, HTML semántico, datos estructurados y métricas de Core Web Vitals en verde. Nada de plantillas genéricas que tardan seis segundos en abrir y que Google entierra.',
    incluye: [
      { titulo: 'Diseño UI/UX propio', detalle: 'Wireframes y diseño visual alineado a tu identidad, no una plantilla comprada.' },
      { titulo: 'Desarrollo a medida', detalle: 'Código propio en React con enfoque en rendimiento y accesibilidad.' },
      { titulo: 'SEO técnico de base', detalle: 'Metadatos por página, datos estructurados JSON-LD, sitemap y robots correctos desde el día uno.' },
      { titulo: 'Responsive real', detalle: 'Probado en móvil, tablet y escritorio, no solo redimensionado.' },
      { titulo: 'Analítica conectada', detalle: 'Google Analytics y Search Console configurados y verificados.' },
    ],
    entregables: ['Sitio desplegado con dominio y certificado SSL', 'Panel de administración si aplica', 'Documentación de uso', 'Search Console y Analytics activos'],
    plazo: 'Entre 3 y 8 semanas según número de secciones y funcionalidades.',
    paraQuien: 'Empresas cuya web actual no aparece en Google, carga lento o no genera contactos.',
    faq: [
      { q: '¿Usan WordPress o desarrollo a medida?', a: 'Desarrollamos a medida con React. Es más rápido, más seguro y mucho mejor posicionado que una instalación de WordPress cargada de plugins.' },
      { q: '¿El sitio queda optimizado para Google?', a: 'Sí. Entregamos metadatos por página, datos estructurados, sitemap dinámico, robots.txt y Core Web Vitals medidos. El SEO técnico va incluido, no es un extra.' },
      { q: '¿Puedo editar el contenido yo mismo?', a: 'Según el proyecto incluimos panel de administración o conectamos un gestor de contenidos. Lo definimos en la propuesta.' },
    ],
    relacionados: ['seo-local', 'ecommerce', 'software-a-medida'],
    keywords: ['desarrollo web', 'diseño de páginas web', 'crear página web', 'desarrollo React', 'diseño web', 'páginas web', 'sitios web', 'landing pages', 'cuánto cuesta desarrollo web', 'cuánto cuesta diseño web', 'cuánto cuesta páginas web', 'cotización desarrollo web', 'cotización páginas web', 'cotizar páginas web', 'cotizar diseño web', 'buscar páginas web', 'buscar sitios web', 'buscar landing pages', 'agencia desarrollo web', 'agencia diseño web', 'agencia sitios web', 'agencia páginas web', 'agencia landing pages', 'contratar diseño web', 'crear páginas web', 'hacer desarrollo web', 'hacer diseño web', 'hacer landing pages', 'experto desarrollo web', 'desarrollo web Armenia', 'desarrollo web Barranquilla', 'desarrollo web Bogotá', 'desarrollo web Bucaramanga', 'desarrollo web Cali', 'desarrollo web Cartagena', 'desarrollo web Chapinero', 'desarrollo web Engativá', 'desarrollo web Fontibón', 'desarrollo web Ibagué', 'desarrollo web Kennedy', 'desarrollo web Manizales', 'desarrollo web Medellín', 'desarrollo web Neiva', 'desarrollo web Pasto', 'desarrollo web Pereira', 'desarrollo web Popayán', 'desarrollo web Santa Marta', 'desarrollo web Sincelejo', 'desarrollo web Suba', 'desarrollo web Usaquén', 'desarrollo web Villavicencio', 'diseño web Armenia', 'diseño web Barranquilla', 'diseño web Bogotá', 'diseño web Bucaramanga', 'diseño web Cali', 'diseño web Cartagena', 'diseño web Chapinero', 'diseño web Engativá', 'diseño web Fontibón', 'diseño web Ibagué', 'diseño web Kennedy', 'diseño web Manizales', 'diseño web Medellín', 'diseño web Neiva', 'diseño web Pasto', 'diseño web Pereira', 'diseño web Popayán', 'diseño web Santa Marta', 'diseño web Sincelejo', 'diseño web Suba', 'diseño web Usaquén', 'diseño web Villavicencio', 'landing pages Armenia', 'landing pages Barranquilla', 'landing pages Bogotá', 'landing pages Bucaramanga', 'landing pages Cali', 'landing pages Cartagena', 'landing pages Chapinero', 'landing pages Cúcuta', 'landing pages Engativá', 'landing pages Fontibón', 'landing pages Kennedy', 'landing pages Medellín', 'landing pages Neiva', 'landing pages Pasto', 'landing pages Pereira', 'landing pages Popayán', 'landing pages Santa Marta', 'landing pages Suba', 'landing pages Usaquén', 'landing pages Villavicencio'],
  },
  {
    slug: 'desarrollo-de-apps',
    nombre: 'Desarrollo de apps móviles',
    h1: 'Desarrollo de aplicaciones móviles',
    claim: 'Apps nativas y PWA que tu equipo puede operar desde el día uno.',
    descripcion:
      'Diseñamos y desarrollamos aplicaciones móviles para Android e iOS, y PWA instalables cuando el presupuesto o el time-to-market lo aconsejan. Manejamos roles, notificaciones push, pagos y sincronización offline.',
    incluye: [
      { titulo: 'Definición funcional', detalle: 'Mapa de pantallas, roles de usuario y flujos críticos antes de escribir código.' },
      { titulo: 'Desarrollo multiplataforma', detalle: 'Una base de código para Android e iOS, o PWA instalable según el caso.' },
      { titulo: 'Backend y base de datos', detalle: 'Infraestructura en Firebase o Node.js con reglas de seguridad por rol.' },
      { titulo: 'Publicación en tiendas', detalle: 'Gestionamos el proceso de publicación en Google Play y App Store.' },
      { titulo: 'Notificaciones push', detalle: 'Segmentadas por usuario o por evento del negocio.' },
    ],
    entregables: ['App publicada en tiendas o PWA instalable', 'Panel administrativo web', 'Backend con reglas de seguridad', 'Manual de operación'],
    plazo: 'Entre 8 y 16 semanas según alcance.',
    paraQuien: 'Negocios que necesitan que sus clientes o su equipo operen desde el celular: pedidos, reservas, domicilios, control de personal.',
    faq: [
      { q: '¿App nativa o PWA?', a: 'Si necesitas cámara avanzada, bluetooth o rendimiento gráfico, nativa. Si el caso es pedidos, reservas o gestión, una PWA cuesta menos, se actualiza sola y no depende de aprobaciones de tienda.' },
      { q: '¿Se puede publicar en Google Play y App Store?', a: 'Sí, gestionamos el proceso completo de publicación, incluyendo fichas, capturas y política de privacidad.' },
      { q: '¿Qué pasa con el mantenimiento?', a: 'Ofrecemos planes de soporte mensual con correcciones, actualizaciones de dependencias y nuevas funcionalidades priorizadas.' },
    ],
    relacionados: ['software-a-medida', 'automatizacion-whatsapp', 'desarrollo-web'],
    keywords: ['desarrollo de apps', 'aplicaciones móviles', 'app Android iOS', 'PWA', 'aplicaciones móviles para barberías', 'aplicaciones móviles para clínicas', 'aplicaciones móviles para colegios', 'aplicaciones móviles para dentistas', 'aplicaciones móviles para emprendedores', 'aplicaciones móviles para gimnasios', 'aplicaciones móviles para hoteles', 'aplicaciones móviles para pymes', 'aplicaciones móviles para salones de belleza', 'aplicaciones móviles para tiendas', 'cuánto cuesta aplicaciones móviles', 'cuánto cuesta desarrollo de apps', 'cotización aplicaciones móviles', 'cotizar aplicaciones móviles', 'buscar desarrollo de apps', 'buscar aplicaciones móviles', 'agencia aplicaciones móviles', 'agencia desarrollo de apps', 'contratar aplicaciones móviles', 'crear aplicaciones móviles', 'hacer aplicaciones móviles', 'aplicaciones móviles Armenia', 'aplicaciones móviles Barranquilla', 'aplicaciones móviles Bogotá', 'aplicaciones móviles Bucaramanga', 'aplicaciones móviles Cali', 'aplicaciones móviles Cartagena', 'aplicaciones móviles Chapinero', 'aplicaciones móviles Cúcuta', 'aplicaciones móviles Engativá', 'aplicaciones móviles Fontibón', 'aplicaciones móviles Ibagué', 'aplicaciones móviles Kennedy', 'aplicaciones móviles Manizales', 'aplicaciones móviles Medellín', 'aplicacionesmóviles Neiva', 'aplicaciones móviles Pasto', 'aplicaciones móviles Pereira', 'aplicaciones móviles Popayán', 'aplicaciones móviles Santa Marta', 'aplicaciones móviles Sincelejo', 'aplicaciones móviles Suba', 'aplicaciones móviles Usaquén', 'aplicaciones móviles Villavicencio'],
  },
  {
    slug: 'ecommerce',
    nombre: 'Tiendas online',
    h1: 'Desarrollo de tiendas online y e-commerce',
    claim: 'Vende en línea con pagos locales y logística resuelta.',
    descripcion:
      'Montamos tiendas online con catálogo por variantes, carrito persistente, checkout con pasarelas colombianas (Wompi, MercadoPago, PSE, Nequi) y panel administrativo con roles, inventario y despachos.',
    incluye: [
      { titulo: 'Catálogo con variantes', detalle: 'Color, talla, presentación, con control de inventario por variante.' },
      { titulo: 'Pagos locales', detalle: 'Integración con Wompi o MercadoPago: tarjetas, PSE, Nequi, Bancolombia, Daviplata.' },
      { titulo: 'Checkout optimizado', detalle: 'Cálculo de envío, cupones y recuperación de carrito abandonado.' },
      { titulo: 'Panel administrativo', detalle: 'Pedidos, inventario, clientes y reportes con roles diferenciados.' },
      { titulo: 'SEO de producto', detalle: 'Datos estructurados Product y Offer para aparecer en Google Shopping orgánico.' },
    ],
    entregables: ['Tienda desplegada y operativa', 'Pasarela de pagos configurada', 'Panel admin con roles', 'Capacitación al equipo'],
    plazo: 'Entre 6 y 12 semanas según tamaño del catálogo.',
    paraQuien: 'Marcas que venden por WhatsApp o Instagram y necesitan escalar sin perder el control del inventario.',
    faq: [
      { q: '¿Qué pasarela de pagos recomiendan en Colombia?', a: 'Wompi si vendes principalmente a consumidor final y quieres PSE, Nequi y Bancolombia integrados. MercadoPago si ya tienes ecosistema ahí o vendes también fuera del país.' },
      { q: '¿Shopify o desarrollo propio?', a: 'Shopify funciona si tu operación es estándar. Si necesitas lógica particular de precios, roles o integración con tu ERP, sale más rentable un desarrollo propio a mediano plazo.' },
      { q: '¿Manejan la logística de envíos?', a: 'Integramos las transportadoras y automatizamos guías y rastreo, pero la operación logística la maneja tu equipo o el operador que elijas.' },
    ],
    relacionados: ['desarrollo-web', 'estrategia-digital', 'publicidad-google-ads'],
    keywords: ['tienda online', 'ecommerce Colombia', 'crear tienda virtual', 'Wompi', 'e-commerce', 'tienda virtual', 'ventas online', 'e-commerce para barberías', 'e-commerce para clínicas', 'e-commerce para colegios', 'e-commerce para empresas', 'e-commerce para gimnasios', 'e-commerce para inmobiliarias', 'e-commerce para médicos', 'e-commerce para salones de belleza', 'cuánto cuesta tienda online', 'cuánto cuesta e-commerce', 'cotización tienda online', 'cotizar tienda online', 'buscar tienda online', 'buscar e-commerce', 'agencia tienda online', 'agencia e-commerce', 'agencia tienda online', 'crear e-commerce', 'agencia tienda online Armenia', 'agencia tienda online Barranquilla', 'agencia tienda online Bogotá', 'agencia tienda online Cali', 'agencia tienda online Cartagena', 'agencia tienda online Engativá', 'agencia tienda online Medellín', 'agencia tienda online Pasto', 'agencia tienda online Pereira', 'agencia tienda online Popayán', 'agencia tienda online Santa Marta', 'agencia tienda online Sincelejo', 'agencia tienda online Suba', 'agencia tienda online Usaquén'],
  },
  {
    slug: 'software-a-medida',
    nombre: 'Software a medida',
    h1: 'Desarrollo de software a medida',
    claim: 'El sistema que tu operación necesita, no el que cabe en un plan genérico.',
    descripcion:
      'Desarrollamos plataformas empresariales completas: ERP, CRM, sistemas multi-rol, paneles de control, automatizaciones e integraciones con las herramientas que ya usas. Tenemos ecosistema propio funcionando en producción, no solo portafolio de demos.',
    incluye: [
      { titulo: 'Levantamiento de procesos', detalle: 'Mapeamos cómo opera tu negocio hoy antes de proponer sistema.' },
      { titulo: 'Arquitectura y roles', detalle: 'Definición de perfiles, permisos y flujos de aprobación.' },
      { titulo: 'Desarrollo por módulos', detalle: 'Entregas parciales funcionales para que valides sobre la marcha.' },
      { titulo: 'Integraciones', detalle: 'Conexión con facturación electrónica, WhatsApp, Google Sheets o tu ERP actual.' },
      { titulo: 'Capacitación y soporte', detalle: 'Formación al equipo y acompañamiento en el arranque.' },
    ],
    entregables: ['Plataforma desplegada', 'Documentación técnica y funcional', 'Capacitación al equipo', 'Plan de soporte'],
    plazo: 'Entre 3 y 9 meses según complejidad.',
    paraQuien: 'Empresas que operan con Excel y WhatsApp, o que pagan licencias de un software que no se adapta a su forma de trabajar.',
    faq: [
      { q: '¿Es más caro que comprar un software ya hecho?', a: 'La inversión inicial es mayor, pero no pagas licencias por usuario ni te adaptas a un flujo ajeno. En operaciones medianas se amortiza en 18 a 24 meses.' },
      { q: '¿De quién es el código?', a: 'Tuyo. Entregamos el repositorio y la documentación. No trabajamos con esquemas de secuestro tecnológico.' },
      { q: '¿Qué tecnologías usan?', a: 'React y TypeScript en frontend, Node.js o Firebase en backend, según el caso. Todo estándar de industria, sin frameworks propietarios.' },
    ],
    relacionados: ['desarrollo-de-apps', 'automatizacion-whatsapp', 'desarrollo-web'],
    keywords: ['software a medida', 'desarrollo de software', 'ERP personalizado', 'sistema empresarial', 'CRM', 'sistemas empresariales', 'cuánto cuesta software a medida', 'cuánto cuesta CRM', 'cotizar software a medida', 'cotizar CRM', 'buscar software a medida', 'dónde software a medida', 'agencia software a medida', 'agencia CRM', 'agencia de CRM', 'agencia de software a medida', 'agencia de sistemas empresariales', 'crear software a medida', 'crear sistemas empresariales', 'hacer sistemas empresariales', 'especialista CRM', 'software a medida Armenia', 'software a medida Barranquilla', 'software a medida Bogotá', 'software a medida Bucaramanga', 'software a medida Cali', 'software a medida Cartagena', 'software a medida Chapinero', 'software a medida Engativá', 'software a medida Fontibón', 'software a medida Ibagué', 'software a medida Kennedy', 'software a medida Manizales', 'software a medida Medellín', 'software a medida Neiva', 'software a medida Pasto', 'software a medida Pereira', 'software a medida Popayán', 'software a medida Santa Marta', 'software a medida Sincelejo', 'software a medida Suba', 'software a medida Usaquén', 'software a medida Villavicencio'],
  },
  {
    slug: 'automatizacion-whatsapp',
    nombre: 'Automatización de WhatsApp',
    h1: 'Automatización de WhatsApp para tu negocio',
    claim: 'Responde al instante, a cualquier hora, sin contratar a nadie más.',
    descripcion:
      'Configuramos WhatsApp Business con respuestas automáticas, menús interactivos, catálogo y derivación a tu equipo. Para operaciones grandes integramos la API oficial con tu CRM y automatizamos envíos masivos cumpliendo las reglas de la plataforma.',
    incluye: [
      { titulo: 'WhatsApp Business configurado', detalle: 'Perfil, catálogo, etiquetas, respuestas rápidas y mensajes de ausencia.' },
      { titulo: 'Flujos automáticos', detalle: 'Menús interactivos que resuelven las consultas frecuentes sin intervención humana.' },
      { titulo: 'Derivación a humano', detalle: 'Cuando la consulta lo amerita, el chat pasa a tu equipo con todo el contexto.' },
      { titulo: 'Integración con CRM', detalle: 'Cada conversación queda registrada como oportunidad comercial, no perdida en un celular.' },
      { titulo: 'Campañas de envío', detalle: 'Mensajería masiva con plantillas aprobadas, segmentación y control de frecuencia.' },
    ],
    entregables: ['Cuenta configurada y verificada', 'Flujos conversacionales documentados', 'Integración con CRM o Sheets', 'Plantillas aprobadas', 'Capacitación al equipo'],
    plazo: 'Entre 2 y 4 semanas, más el tiempo de verificación de Meta si se usa la API oficial.',
    paraQuien: 'Negocios que venden por WhatsApp y pierden clientes porque no alcanzan a responder a tiempo.',
    faq: [
      { q: '¿Esto no me hace perder el trato humano?', a: 'Al contrario: la automatización resuelve lo repetitivo (horarios, precios, ubicación) para que tu equipo dedique el tiempo a las conversaciones que sí cierran ventas.' },
      { q: '¿Me pueden bloquear la cuenta por enviar mensajes masivos?', a: 'Sí, si se hace mal. Por eso trabajamos con plantillas aprobadas por Meta, control de frecuencia y listas con consentimiento. No hacemos spam: es la forma más rápida de perder el número.' },
      { q: '¿Necesito la API oficial de WhatsApp?', a: 'Solo si manejas volumen alto o varios agentes simultáneos. Para negocios pequeños, WhatsApp Business bien configurado resuelve el 80% sin costo adicional de plataforma.' },
    ],
    relacionados: ['software-a-medida', 'estrategia-digital', 'ecommerce'],
    keywords: ['automatización WhatsApp', 'WhatsApp Business API', 'chatbot WhatsApp', 'CRM WhatsApp', 'gestión de clientes', 'chatbots', 'cuánto cuesta automatización WhatsApp', 'cuánto cuesta chatbots', 'cuánto cuesta gestión de clientes', 'cotizar chatbots', 'cotizar gestión de clientes', 'buscar chatbots', 'buscar funnel de ventas', 'buscar gestión de clientes', 'agencia chatbots', 'agencia de community management', 'agencia de embudos de venta', 'agencia funnel de ventas', 'agencia gestión de clientes', 'crear gestión de clientes', 'hacer gestión de clientes', 'especialista automatización WhatsApp', 'especialista e-commerce', 'especialista embudos de venta', 'automatización WhatsApp Armenia', 'automatización WhatsApp Barranquilla', 'automatización WhatsApp Bogotá', 'automatización WhatsApp Bucaramanga', 'automatización WhatsApp Cali', 'automatización WhatsApp Cartagena', 'automatización WhatsApp Cúcuta', 'automatización WhatsApp Engativá', 'automatización WhatsApp Fontibón', 'automatización WhatsApp Ibagué', 'automatización WhatsApp Kennedy', 'automatización WhatsApp Manizales', 'automatización WhatsApp Medellín', 'automatización WhatsApp Neiva', 'automatización WhatsApp Pasto', 'automatización WhatsApp Pereira', 'automatización WhatsApp Popayán', 'automatización WhatsApp Santa Marta', 'automatización WhatsApp Sincelejo', 'automatización WhatsApp Suba', 'automatización WhatsApp Usaquén', 'automatización WhatsApp Villavicencio', 'chatbots Armenia', 'chatbots Barranquilla', 'chatbots Bogotá', 'chatbots Cali', 'chatbots Cartagena', 'chatbots Chapinero', 'chatbots Engativá', 'chatbots Kennedy', 'chatbots Manizales', 'chatbots Medellín', 'chatbots Neiva', 'chatbots Pasto', 'chatbots Pereira', 'chatbots Popayán', 'chatbots Santa Marta', 'chatbots Suba', 'chatbots Usaquén', 'chatbots Villavicencio', 'chatbots para consultorios', 'chatbots para dentistas', 'chatbots para emprendedores', 'chatbots para gimnasios', 'chatbots para hoteles', 'chatbots para médicos', 'chatbots para salones de belleza', 'chatbots para tiendas', 'funnel de ventas', 'embudos de venta', 'community management'],
  },
];

export const getServicio = (slug: string) => SERVICIOS.find((s) => s.slug === slug);
