export interface BlogPost {
  id: string;
  titulo: string;
  slug: string;
  excerpt: string;
  contenido: string;
  autor: string;
  fecha: string;
  categoria: string;
  tags: string[];
  imagen: string;
  readTime: string;
  metaTitle: string;
  metaDescription: string;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    id: '1',
    titulo: '10 Estrategias de Marketing Digital para PyMEs en 2026',
    slug: 'estrategias-marketing-digital-pymes',
    excerpt: 'Descubre las estrategias más efectivas para que las pequeñas y medianas empresas colombianas crezcan con marketing digital en 2026.',
    contenido: `<h2 class="text-2xl font-bold text-white mb-4">¿Por qué tu PyME necesita marketing digital?</h2>
<p class="text-gray-300 leading-relaxed mb-6">En 2026, el marketing digital ya no es opcional para las PyMEs colombianas. Con más de 38 millones de usuarios de internet en el país, tu negocio necesita una presencia digital estratégica para competir. Las empresas que no se adaptan están perdiendo clientes frente a competidores que sí invierten en canales digitales.</p>

<h2 class="text-2xl font-bold text-white mb-4">10 Estrategias que Funcionan</h2>
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">1. Google Business Profile Optimizado</h3>
<p class="text-gray-400 text-sm">Tu ficha de Google Maps es tu vitrina digital más importante. Completa todos los datos, sube fotos profesionales y responde reseñas.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">2. WhatsApp Business Automatizado</h3>
<p class="text-gray-400 text-sm">Configura respuestas rápidas, catálogo de productos y mensajes de bienvenida. El 95% de los colombianos usa WhatsApp.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">3. Contenido en Redes Sociales</h3>
<p class="text-gray-400 text-sm">Publica 3-5 veces por semana. Usa reels, stories y contenido educativo. La consistencia es clave para ganar alcance orgánico.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">4. SEO Local para Aparecer en Google</h3>
<p class="text-gray-400 text-sm">Optimiza tu sitio web con palabras clave locales. Ejemplo: "restaurante italiano en Chapinero". Esto te trae clientes de tu zona.</p>
</div>
</div>

<h2 class="text-2xl font-bold text-white mb-4">Implementación Paso a Paso</h2>
<p class="text-gray-300 leading-relaxed mb-4">No necesitas un presupuesto millonario. Empieza con lo básico: optimiza tu Google Business, crea contenido en Instagram y configura WhatsApp Business. Invierte al menos $500.000 COP mensuales en pauta segmentada y mide los resultados semanalmente.</p>
<p class="text-gray-300 leading-relaxed">En Plago Corporation ayudamos a PyMEs colombianas a implementar estas estrategias de forma efectiva. <a href="/servicios" class="text-neon-red hover:underline">Consulta nuestros servicios</a> para conocer cómo podemos impulsar tu negocio.</p>`,
    autor: 'David Jaimes',
    fecha: '2026-01-15',
    categoria: 'Marketing Digital',
    tags: ['marketing digital', 'pymes', 'colombia', 'estrategia', '2026'],
    imagen: '/images/blog/placeholder.svg',
    readTime: '8 min',
    metaTitle: '10 Estrategias de Marketing Digital para PyMEs 2026',
    metaDescription: 'Estrategias probadas de marketing digital para PyMEs colombianas: SEO local, WhatsApp Business, redes sociales y pauta en Google.',
  },
  {
    id: '2',
    titulo: 'Cómo Elegir la Mejor Plataforma para tu Tienda Online',
    slug: 'elegir-plataforma-tienda-online',
    excerpt: 'Comparativa de las mejores plataformas de e-commerce para vender en Colombia: Shopify, WooCommerce, soluciones a medida y más.',
    contenido: `<h2 class="text-2xl font-bold text-white mb-4">El E-commerce en Colombia 2026</h2>
<p class="text-gray-300 leading-relaxed mb-6">Las ventas online en Colombia crecieron un 42% en 2025 y se proyecta que en 2026 superarán los $25 billones de pesos. Elegir la plataforma correcta es crucial para tu éxito. No todas las plataformas funcionan igual para el mercado colombiano.</p>

<h2 class="text-2xl font-bold text-white mb-4">Comparativa de Plataformas</h2>
<div class="space-y-4 mb-6">
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Shopify — Ideal para empezar rápido</h3>
<p class="text-gray-400 text-sm">Desde $80.000/mes. Fácil de usar, soporte 24/7, integración con Mercado Pago. Limitada en personalización avanzada. Ideal para tiendas con menos de 1000 productos.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">WooCommerce — Flexible y economico</h3>
<p class="text-gray-400 text-sm">Gratis (open source). Control total, miles de plugins. Requiere hosting propio ($30.000-$100.000/mes). Ideal si tienes conocimientos técnicos o un equipo de desarrollo.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Solución a Medida — Para escalabilidad</h3>
<p class="text-gray-400 text-sm">Desarrollo personalizado con React, Next.js o similar. Costo inicial mayor pero sin mensualidades. Integración total con tu ERP, CRM y sistemas internos.</p>
</div>
</div>

<h2 class="text-2xl font-bold text-white mb-4">¿Cuál Elegir?</h2>
<p class="text-gray-300 leading-relaxed">Si recién empiezas, Shopify o WooCommerce son excelentes opciones. Si tu negocio ya factura más de $50 millones mensuales y necesitas integraciones personalizadas, una solución a medida es la inversión más inteligente a largo plazo.</p>`,
    autor: 'David Jaimes',
    fecha: '2026-02-10',
    categoria: 'E-Commerce',
    tags: ['tienda online', 'ecommerce', 'shopify', 'woocommerce', 'colombia'],
    imagen: '/images/blog/placeholder.svg',
    readTime: '7 min',
    metaTitle: 'Mejores Plataformas Tienda Online Colombia 2026',
    metaDescription: 'Comparativa de Shopify, WooCommerce y soluciones a medida para crear tu tienda online en Colombia.',
  },
  {
    id: '3',
    titulo: 'P-Urban: Cómo la Tecnología Transforma la Gestión de Conjuntos Residenciales',
    slug: 'p-urban-gestion-residencial',
    excerpt: 'P-Urban revoluciona la administración de conjuntos residenciales con roles múltiples, control de acceso, facturación y comunicación directa con residentes.',
    contenido: `<h2 class="text-2xl font-bold text-white mb-4">El Problema de la Gestión Residencial Tradicional</h2>
<p class="text-gray-300 leading-relaxed mb-6">La mayoría de conjuntos residenciales en Colombia todavía gestionan sus operaciones a través de WhatsApp gráficos, papeles y llamadas telefónica. Esto genera confusiones, pagos perdidos, quejas de residentes y una experiencia frustrante para administradores y habitantes.</p>

<h2 class="text-2xl font-bold text-white mb-4">¿Qué es P-Urban?</h2>
<p class="text-gray-300 leading-relaxed mb-6">P-Urban es un software de gestión de Propiedad Horizontal desarrollado en Colombia. Administra conjuntos residenciales con múltiples roles (admin, residente, portero, instructor, superadmin), control de acceso con QR, facturación electrónica y comunicación directa entre administración y residentes.</p>

<h2 class="text-2xl font-bold text-white mb-4">Funcionalidades Principales</h2>
<ul class="list-disc list-inside text-gray-300 space-y-2 mb-6">
<li>Multi-roles: cada usuario ve solo lo que le corresponde</li>
<li>Control de acceso con códigos QR para visitantes</li>
<li>Facturación electrónica y gestión de pagos</li>
<li>Notificaciones push a residentes</li>
<li>Asambleas virtuales con quórum legal</li>
<li>Dashboard administrativo con reportes en tiempo real</li>
</ul>

<p class="text-gray-300 leading-relaxed">P-Urban ofrece planes desde $6.000.000 COP para comunidades de hasta 50 unidades hasta $20.000.000 COP para edificios corporativos multi-edificio. <a href="/p-urban" class="text-cyan-500 hover:underline">Conoce más sobre P-Urban</a>.</p>`,
    autor: 'David Jaimes',
    fecha: '2026-03-05',
    categoria: 'Tecnología',
    tags: ['p-urban', 'propiedad horizontal', 'gestion residencial', 'software', 'colombia'],
    imagen: '/images/blog/placeholder.svg',
    readTime: '6 min',
    metaTitle: 'P-Urban: Software Gestión Conjuntos Residenciales',
    metaDescription: 'P-Urban transforma la administración de conjuntos residenciales con control de acceso QR, facturación y comunicación directa.',
  },
  {
    id: '4',
    titulo: 'Inteligencia Artificial para Negocios Locales: Guía Práctica',
    slug: 'inteligencia-artificial-negocios-locales',
    excerpt: 'Cómo los negocios locales en Colombia pueden usar IA para automatizar atención al cliente, generar contenido y optimizar operaciones.',
    contenido: `<h2 class="text-2xl font-bold text-white mb-4">La IA Ya No es Futuro, es Presente</h2>
<p class="text-gray-300 leading-relaxed mb-6">La inteligencia artificial dejó de ser cosa de grandes corporaciones. Hoy, cualquier negocio local en Colombia puede usar IA para automatizar tareas, mejorar la atención al cliente y aumentar sus ventas. Herramientas como ChatGPT, Gemini y Claude están democratizando el acceso a esta tecnología.</p>

<h2 class="text-2xl font-bold text-white mb-4">Casos de Uso Prácticos</h2>
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Atención al Cliente 24/7</h3>
<p class="text-gray-400 text-sm">Un chatbot con IA puede responder preguntas frecuentes, hacer cotizaciones y agendar citas mientras duermes. Reduce la carga de trabajo un 60%.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Generación de Contenido</h3>
<p class="text-gray-400 text-sm">Crea publicaciones para redes sociales, descripciones de productos y correos electrónicos en minutos. La IA genera borradores que personalizas.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Análisis de Datos</h3>
<p class="text-gray-400 text-sm">Sube tus ventas a una hoja de cálculo y pide a la IA que encuentre patrones, prediga demanda y sugiera estrategias de precio.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Automatización de Procesos</h3>
<p class="text-gray-400 text-sm">Automatiza la generación de facturas, el envío de recordatorios de pago y la clasificación de correos electrónicos.</p>
</div>
</div>

<h2 class="text-2xl font-bold text-white mb-4">Primeros Pasos</h2>
<p class="text-gray-300 leading-relaxed">Empieza identificando las 3 tareas que más tiempo te quitan. Usa herramientas gratuitas como ChatGPT o Google Gemini para automatizar una de ellas. Mide el resultado en 2 semanas y expande gradualmente.</p>`,
    autor: 'David Jaimes',
    fecha: '2026-04-20',
    categoria: 'Inteligencia Artificial',
    tags: ['inteligencia artificial', 'ia', 'negocios', 'automatizacion', 'chatgpt'],
    imagen: '/images/blog/placeholder.svg',
    readTime: '9 min',
    metaTitle: 'IA para Negocios Locales en Colombia 2026',
    metaDescription: 'Guía práctica de inteligencia artificial para negocios colombianos: chatbots, contenido, análisis de datos y automatización.',
  },
  {
    id: '5',
    titulo: 'SEO Local: Cómo Aparecer Primero en Google Maps',
    slug: 'seo-local-google-maps',
    excerpt: 'Paso a paso para que tu negocio aparezca en los primeros resultados de Google Maps y atraiga clientes de tu zona.',
    contenido: `<h2 class="text-2xl font-bold text-white mb-4">¿Por qué el SEO Local Importa?</h2>
<p class="text-gray-300 leading-relaxed mb-6">El 46% de todas las búsquedas en Google tienen intención local. Cuando alguien busca "restaurante cerca de mí" o "dentista en Chapinero", Google muestra resultados locales. Si tu negocio no aparece, estás perdiendo clientes que están buscando exactamente lo que ofreces.</p>

<h2 class="text-2xl font-bold text-white mb-4">Pasos para Posicionarte en Google Maps</h2>
<div class="space-y-4 mb-6">
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Paso 1: Reclama tu Ficha de Google Business</h3>
<p class="text-gray-400 text-sm">Ve a business.google.com, busca tu negocio y reclámalo. Si no existe, créalo con nombre, dirección, teléfono y categoría correcta.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Paso 2: Completa el 100% del Perfil</h3>
<p class="text-gray-400 text-sm">Horario, descripción (mínimo 750 caracteres), fotos del local, fotos del equipo, productos/servicios. Google prioriza perfiles completos.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Paso 3: Recoge Reseñas Constantemente</h3>
<p class="text-gray-400 text-sm">Pide a tus clientes satisfechos que dejen una reseña. Responde TODAS las reseñas (positivas y negativas). Las reseñas con palabras clave mejoran tu posicionamiento.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Paso 4: Publica Google Posts Semanalmente</h3>
<p class="text-gray-400 text-sm">Usa la sección de publicaciones para compartir ofertas, eventos y novedades. Google premia la actividad constante.</p>
</div>
</div>

<h2 class="text-2xl font-bold text-white mb-4">Errores Comunes</h2>
<p class="text-gray-300 leading-relaxed">No uses direcciones falsas, no crees fichas duplicadas, no ignores las reseñas negativas. Google penaliza estas prácticas y puede suspender tu ficha. La honestidad y la constancia son las claves del SEO local.</p>`,
    autor: 'David Jaimes',
    fecha: '2026-05-12',
    categoria: 'Marketing Digital',
    tags: ['seo local', 'google maps', 'google business', 'marketing local', 'colombia'],
    imagen: '/images/blog/placeholder.svg',
    readTime: '7 min',
    metaTitle: 'SEO Local: Aparecer Primero en Google Maps Colombia',
    metaDescription: 'Guía paso a paso para posicionar tu negocio en Google Maps: Google Business, reseñas, publicaciones y SEO local.',
  },
  {
    id: '6',
    titulo: 'P-Book: El Sistema que Revoluciona la Reserva de Citas',
    slug: 'p-book-sistema-reservas',
    excerpt: 'P-Book es la plataforma completa de gestión para salones, barberías y spas con reservas online, fidelización y WhatsApp integrado.',
    contenido: `<h2 class="text-2xl font-bold text-white mb-4">El Problema de las Reservas por WhatsApp</h2>
<p class="text-gray-300 leading-relaxed mb-6">Si tienes un salón de belleza, barbería o spa, sabes el caos de manejar reservas por WhatsApp. Mensajes perdidos, doble agendamiento, clientes que no confirman, recordatorios manuales. Todo esto cuesta tiempo y dinero.</p>

<h2 class="text-2xl font-bold text-white mb-4">¿Qué es P-Book?</h2>
<p class="text-gray-300 leading-relaxed mb-6">P-Book es una plataforma web completa diseñada específicamente para negocios de belleza y wellness. Permite a tus clientes reservar 24/7 desde su celular, recibir recordatorios automáticos, acumular puntos de fidelidad y comunicarse directamente por WhatsApp.</p>

<h2 class="text-2xl font-bold text-white mb-4">Funcionalidades</h2>
<ul class="list-disc list-inside text-gray-300 space-y-2 mb-6">
<li>Reservas online 24/7 con calendario en tiempo real</li>
<li>Tarjeta de fidelidad digital (puntos por visita)</li>
<li>Inbox de WhatsApp integrado</li>
<li>Campañas promocionales automatizadas</li>
<li>Sistema de sorteos para engagement</li>
<li>Dashboard admin con reportes de ingresos</li>
</ul>

<p class="text-gray-300 leading-relaxed">P-Book tiene planes desde $2.500.000 COP (Básico con deploy, configuración y capacitación) hasta $9.000.000 COP (Enterprise con multi-sucursal, pagos online y app móvil). <a href="/p-book" class="text-pink-500 hover:underline">Conoce todos los planes de P-Book</a>.</p>`,
    autor: 'David Jaimes',
    fecha: '2026-06-01',
    categoria: 'Tecnología',
    tags: ['p-book', 'reservas', 'salon', 'barberia', 'spa', 'software'],
    imagen: '/images/blog/placeholder.svg',
    readTime: '5 min',
    metaTitle: 'P-Book: Sistema de Reservas para Salones y Spas',
    metaDescription: 'P-Book revolutionizes beauty salon management with online bookings, loyalty cards, WhatsApp integration and automated campaigns.',
  },
  {
    id: '7',
    titulo: 'Cuánto Cuesta Diseñar una Página Web en Colombia 2026',
    slug: 'costo-diseno-pagina-web-colombia',
    excerpt: 'Guía completa de precios para diseñar una página web en Colombia: desde landing pages hasta e-commerce con precios reales en pesos colombianos.',
    contenido: `<h2 class="text-2xl font-bold text-white mb-4">¿Cuánto cuesta una página web en Colombia?</h2>
<p class="text-gray-300 leading-relaxed mb-6">Esta es la pregunta que más recibimos. Y la respuesta corta es: depende. Pero te damos los rangos de precios reales del mercado colombiano en 2026, sin sorpresas.</p>

<h2 class="text-2xl font-bold text-white mb-4">Precios por Tipo de Sitio Web</h2>
<div class="space-y-4 mb-6">
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Landing Page — $800.000 a $2.000.000 COP</h3>
<p class="text-gray-400 text-sm">Una sola página para captar leads. Ideal para campañas de Google Ads o Instagram. Incluye formulario de contacto, diseño responsive y hosting por 1 año.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Sitio Web Corporativo — $2.500.000 a $5.000.000 COP</h3>
<p class="text-gray-400 text-sm">3 a 7 páginas (inicio, servicios, sobre nosotros, contacto, blog). Diseño profesional, SEO básico, formulario integrado y panel de administración.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Tienda Online / E-commerce — $4.000.000 a $10.000.000 COP</h3>
<p class="text-gray-400 text-sm">Catálogo de productos, carrito de compras, pasarela de pago (Wompi, PayU), gestión de inventario, panel admin. Shopify o solución a medida.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Software a Medida — $8.000.000 a $30.000.000+ COP</h3>
<p class="text-gray-400 text-sm">Aplicación web completa: CRM, sistema de gestión, plataforma SaaS. Desarrollo personalizado con React, Node.js, Firebase. Integraciones con APIs externas.</p>
</div>
</div>

<h2 class="text-2xl font-bold text-white mb-4">¿Qué influye en el precio?</h2>
<p class="text-gray-300 leading-relaxed mb-4">El precio depende de: número de páginas, funcionalidades (formularios, tienda, reservas), diseño personalizado vs plantilla, integraciones con sistemas externos y mantenimiento posterior.</p>
<p class="text-gray-300 leading-relaxed">En Plago Corporation ofrecemos planes desde $1.500.000 COP para PyMEs que necesitan empezar rápido. <a href="/servicios" class="text-neon-red hover:underline">Consulta nuestros servicios</a> para conocer el plan ideal para tu negocio.</p>`,
    autor: 'David Jaimes',
    fecha: '2026-07-20',
    categoria: 'Desarrollo Web',
    tags: ['precio página web', 'costo diseño web', 'desarrollo web colombia', 'cuánto cuesta web', 'pymes'],
    imagen: '/images/blog/placeholder.svg',
    readTime: '6 min',
    metaTitle: 'Cuánto Cuesta una Página Web en Colombia 2026',
    metaDescription: 'Precios reales de diseño de páginas web en Colombia: landing pages desde $800K, corporativas desde $2.5M, tiendas online desde $4M.',
  },
  {
    id: '8',
    titulo: 'Agencia SEO en Colombia: Cómo Elegir la Mejor para Tu Negocio',
    slug: 'elegir-agencia-seo-colombia',
    excerpt: 'Guía para elegir una agencia SEO en Colombia: qué preguntar, qué evitar, cómo medir resultados y cuánto invertir en posicionamiento web.',
    contenido: `<h2 class="text-2xl font-bold text-white mb-4">¿Por qué necesitas una agencia SEO?</h2>
<p class="text-gray-300 leading-relaxed mb-6">El SEO (Search Engine Optimization) es el proceso de mejorar tu presencia en Google para que aparezcas cuando tus clientes potenciales buscan tus servicios. En Colombia, el 93% de las experiencias online comienzan con un motor de búsqueda. Si no estás en Google, no existes.</p>

<h2 class="text-2xl font-bold text-white mb-4">Qué Preguntar Antes de Contratar una Agencia SEO</h2>
<div class="space-y-4 mb-6">
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">1. ¿Qué resultados concretos han logrado?</h3>
<p class="text-gray-400 text-sm">Pide casos de éxito con datos reales: posiciones alcanzadas, tráfico orgánico, leads generados. Desconfía de respuestas vagas.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">2. ¿Qué herramientas usan?</h3>
<p class="text-gray-400 text-sm">Las buenas agencias usan Google Search Console, Google Analytics 4, SEMrush, Ahrefs o similar. Si solo prometen "posicionamiento mágico" sin herramientas, huye.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">3. ¿Cuánto cuesta realmente?</h3>
<p class="text-gray-400 text-sm">En Colombia, una agencia SEO cobra entre $1.500.000 y $5.000.000 COP mensuales. Si te cobran menos de $500.000, probablemente no hacen nada. Si cobran más de $8.000.000, asegúrate de que incluya contenido y link building.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">4. ¿Cómo reportan resultados?</h3>
<p class="text-gray-400 text-sm">Deben darte reportes mensuales con métricas claras: posiciones, tráfico, conversiones. Si no te muestran datos, no sabes si funciona.</p>
</div>
</div>

<h2 class="text-2xl font-bold text-white mb-4">Errores Fatales al Elegir Agencia SEO</h2>
<p class="text-gray-300 leading-relaxed">No elijas por precio solo. No firmes contratos largos sin periodo de prueba. No confíes en quien te garantiza "posición 1 en Google". El SEO toma tiempo (3-6 meses para ver resultados reales). Elige una agencia que te explique qué hace y por qué.</p>`,
    autor: 'David Jaimes',
    fecha: '2026-07-25',
    categoria: 'SEO',
    tags: ['agencia seo', 'seo colombia', 'posicionamiento web', 'elegir agencia', 'marketing digital'],
    imagen: '/images/blog/placeholder.svg',
    readTime: '7 min',
    metaTitle: 'Agencia SEO Colombia: Cómo Elegir la Mejor 2026',
    metaDescription: 'Guía para elegir una agencia SEO en Colombia: qué preguntar, cuánto cuesta, qué evitar y cómo medir resultados reales.',
  },
  {
    id: '9',
    titulo: 'Marketing Digital para Restaurantes en Bogotá: Guía Completa',
    slug: 'marketing-digital-restaurantes-bogota',
    excerpt: 'Cómo usar marketing digital para atraer más clientes a tu restaurante en Bogotá: Google Business, Instagram, delivery y fidelización.',
    contenido: `<h2 class="text-2xl font-bold text-white mb-4">El Reto del Marketing para Restaurantes</h2>
<p class="text-gray-300 leading-relaxed mb-6">Bogotá tiene más de 15.000 restaurantes. La competencia es feroz. El marketing digital no es opcional: es la diferencia entre tener mesa llena o mesa vacía. Pero la mayoría de restaurantes no saben por dónde empezar.</p>

<h2 class="text-2xl font-bold text-white mb-4">Estrategias que Funcionan en 2026</h2>
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Google Business Profile</h3>
<p class="text-gray-400 text-sm">Tu ficha de Google Maps es donde te buscan primero. Fotos del plato fuerte, horarios actualizados, respuesta a TODAS las reseñas. El 70% de la discovery local viene de aquí.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Instagram y TikTok</h3>
<p class="text-gray-400 text-sm">Reels de 15 segundos con los platos, el proceso de cocina, los clientes felices. El contenido de comida es el más compartido en redes. Publica 4-5 veces por semana.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Delivery y Pedidos Online</h3>
<p class="text-gray-400 text-sm">Integra Rappi, Domicilios y tu propio WhatsApp Business. Un 40% de las ventas de restaurante ahora son delivery. Si no estás en esas plataformas, estás perdiendo dinero.</p>
</div>
<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
<h3 class="text-white font-bold mb-2">Programa de Fidelización</h3>
<p class="text-gray-400 text-sm">Un sistema de puntos o descuentos por visita. WhatsApp automatizado con ofertas de cumpleaños. Un cliente que vuelve 3 veces gasta un 67% más que uno nuevo.</p>
</div>
</div>

<h2 class="text-2xl font-bold text-white mb-4">Presupuesto Mínimo Recomendado</h2>
<p class="text-gray-300 leading-relaxed mb-4">Invierte al menos $500.000 COP mensuales: $200.000 en pauta (Instagram/Google), $200.000 en contenido (fotógrafo o celular con buena luz), $100.000 en herramientas (ChatGPT para textos, Canva para diseños).</p>
<p class="text-gray-300 leading-relaxed">En Plago Corporation ayudamos a restaurantes y negocios de comida a implementar estrategias de marketing digital que generan resultados medibles. <a href="/servicios" class="text-neon-red hover:underline">Consulta cómo podemos ayudarte</a>.</p>`,
    autor: 'David Jaimes',
    fecha: '2026-08-01',
    categoria: 'Marketing Digital',
    tags: ['marketing restaurantes', 'marketing digital bogotá', 'restaurantes bogotá', 'google business', 'delivery'],
    imagen: '/images/blog/placeholder.svg',
    readTime: '8 min',
    metaTitle: 'Marketing Digital para Restaurantes Bogotá 2026',
    metaDescription: 'Estrategias de marketing digital para restaurantes en Bogotá: Google Business, Instagram, delivery y fidelización.',
  },
];
