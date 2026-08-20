// Contenido del blog extraído del bundle publicado en https://plago.co
// (assets/index-DxZmkfoa.js, deploy del 2026-07-09). El HTML de `content`
// es exactamente el que sirve el sitio en producción.

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  tags: string[];
  color: string;
}

export const blogPosts: BlogPost[] = [
{id:"ia-local-vs-nube",slug:"ia-local-vs-nube",title:"IA Local vs. IA en la Nube: ¿Cuál elegir y por qué?",excerpt:"Descubre las diferencias clave entre ejecutar inteligencia artificial en tu computadora versus depender de servicios como ChatGPT. Privacidad, costos y rendimiento comparados.",content:`Cada vez que usas ChatGPT, Claude o Gemini, tus datos viajan a servidores remotos para ser procesados. La IA local cambia por completo esa ecuación.

<h2 class="text-2xl font-bold text-white mt-10 mb-4">¿Qué es la IA Local?</h2>
<p class="text-gray-300 leading-relaxed mb-6">La IA local ejecuta modelos directamente en tu computadora, sin necesidad de conexión a internet. Usa tu propio hardware (CPU, GPU, RAM) para procesar las respuestas. Esto significa que ningún dato sale de tu máquina.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Diferencias Clave</h2>
<div class="space-y-4 mb-6">
  <div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
    <h3 class="font-bold text-neon-red mb-2">Privacidad</h3>
    <p class="text-gray-400 text-sm">IA Local: tus datos nunca salen de tu PC. IA Nube: todo pasa por servidores de terceros, sujeto a sus políticas de privacidad.</p>
  </div>
  <div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
    <h3 class="font-bold text-neon-red mb-2">Costo</h3>
    <p class="text-gray-400 text-sm">IA Local: completamente gratis, sin suscripciones ni límites de tokens. IA Nube: planes desde $20 USD/mes o pago por uso.</p>
  </div>
  <div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
    <h3 class="font-bold text-neon-red mb-2">Conexión</h3>
    <p class="text-gray-400 text-sm">IA Local: funciona sin internet. IA Nube: requiere conexión permanente, eres dependiente de la conectividad.</p>
  </div>
  <div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5">
    <h3 class="font-bold text-neon-red mb-2">Rendimiento</h3>
    <p class="text-gray-400 text-sm">IA Local: limitado por tu hardware. IA Nube: acceso a GPUs empresariales, respuestas más rápidas con modelos masivos.</p>
  </div>
</div>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">¿Cuándo Usar Cada Una?</h2>
<p class="text-gray-300 leading-relaxed mb-4">Usa IA local cuando trabajes con información sensible, cuando necesites cero costos operativos, o cuando estés offline. Usa IA en la nube cuando necesites el modelo más grande disponible, velocidad máxima, o funcionalidades multimodales avanzadas.</p>
<p class="text-gray-300 leading-relaxed mb-6">La buena noticia: no tienes que elegir solo una. Muchos desarrolladores usan ambas, combinando lo mejor de cada mundo.</p>`,date:"2026-05-28",readTime:"6 min",tags:["IA Local","Privacidad","Costos"],color:"border-neon-red/40"},
{id:"ollama-vs-gpt",slug:"ollama-vs-gpt",title:"Ollama vs. ChatGPT: La batalla por tu privacidad",excerpt:"Ollama te permite ejecutar modelos de IA sin enviar datos a servidores externos. Te explicamos cómo funciona, qué modelos soporta y cuándo conviene usarlo sobre la nube.",content:`ChatGPT revolucionó el mundo, pero su modelo de negocio depende de tus datos. Ollama representa la contraparte: IA que respeta tu privacidad porque todo corre en tu máquina.

<h2 class="text-2xl font-bold text-white mt-10 mb-4">¿Qué es Ollama?</h2>
<p class="text-gray-300 leading-relaxed mb-6">Ollama es una herramienta gratuita y open source que te permite descargar y ejecutar modelos de lenguaje localmente. Soporta decenas de modelos como Llama 3, Gemma, Qwen, Mistral y muchos más. Se instala en segundos y funciona en Windows, Mac y Linux.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Ventajas de Ollama</h2>
<ul class="list-none space-y-3 mb-6">
  <li class="flex items-start gap-3 text-gray-300"><span class="text-neon-red mt-1">→</span> <span><strong class="text-white">Cero dependencia:</strong> Sin internet, sin servidores, sin cuentas.</span></li>
  <li class="flex items-start gap-3 text-gray-300"><span class="text-neon-red mt-1">→</span> <span><strong class="text-white">Totalmente gratis:</strong> No hay límites de mensajes ni tokens.</span></li>
  <li class="flex items-start gap-3 text-gray-300"><span class="text-neon-red mt-1">→</span> <span><strong class="text-white">Control total:</strong> Eliges el modelo, los parámetros y la configuración.</span></li>
  <li class="flex items-start gap-3 text-gray-300"><span class="text-neon-red mt-1">→</span> <span><strong class="text-white">API local:</strong> Compatible con cualquier herramienta que hable con OpenAI, solo cambias la URL.</span></li>
</ul>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">¿Cuándo Conviene Cada Uno?</h2>
<p class="text-gray-300 leading-relaxed mb-4">ChatGPT es ideal para tareas rápidas, análisis de imágenes y documentos, y cuando necesitas el modelo más capaz del mercado. Ollama brilla cuando trabajas con datos sensibles, cuando necesitas automatización sin costos recurrentes, o cuando quieres experimentar con diferentes modelos libremente.</p>
<p class="text-gray-300 leading-relaxed mb-6">Muchos profesionales combinan ambos: ChatGPT para exploración y borradores rápidos, Ollama para trabajo profundo con datos privados.</p>`,date:"2026-05-25",readTime:"8 min",tags:["Ollama","Herramientas","Open Source"],color:"border-neon-red/40"},
{id:"prompt-engineering",slug:"prompt-engineering",title:"Prompt Engineering para principiantes",excerpt:"Aprende a escribir instrucciones efectivas para obtener mejores respuestas de cualquier IA. Técnicas probadas que puedes aplicar hoy mismo en tu trabajo o estudios.",content:`La calidad de lo que obtienes de una IA depende directamente de cómo le preguntas. El prompt engineering es el arte y la ciencia de diseñar instrucciones que produzcan los mejores resultados.

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Los 3 Pilares del Buen Prompt</h2>

<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5 mb-4">
  <h3 class="font-bold text-neon-red mb-2">1. Contexto</h3>
  <p class="text-gray-400 text-sm">Dale a la IA el escenario completo. No le pidas "escribe un texto", dile "eres un experto en marketing escribiendo para dueños de pymes colombianas que quieren mejorar su presencia digital". Cuanto más específico, mejor.</p>
</div>

<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5 mb-4">
  <h3 class="font-bold text-neon-red mb-2">2. Formato de Salida</h3>
  <p class="text-gray-400 text-sm">Especifica cómo quieres la respuesta: "enumera 5 puntos con viñetas", "escribe una tabla comparativa", "genera un párrafo de máximo 100 palabras". La IA responde mejor cuando sabe qué estructura usar.</p>
</div>

<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5 mb-6">
  <h3 class="font-bold text-neon-red mb-2">3. Ejemplos (Few-Shot)</h3>
  <p class="text-gray-400 text-sm">Incluye ejemplos en tu prompt. Muéstrale a la IA un par de casos de cómo quieres que sea el resultado. Esto se llama "few-shot prompting" y mejora drásticamente la precisión.</p>
</div>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Técnicas Avanzadas Sencillas</h2>
<p class="text-gray-300 leading-relaxed mb-4"><strong class="text-white">Chain-of-Thought:</strong> Pídele a la IA que "piense paso a paso" antes de responder. Esto reduce errores en tareas de razonamiento.</p>
<p class="text-gray-300 leading-relaxed mb-4"><strong class="text-white">Role Prompting:</strong> Asígnale un rol específico. "Actúa como un abogado especializado en propiedad intelectual..."</p>
<p class="text-gray-300 leading-relaxed mb-6"><strong class="text-white">Negative Prompting:</strong> Dile lo que NO debe hacer. "No uses jerga técnica", "No inventes datos", "No escribas más de 200 palabras".</p>`,date:"2026-05-20",readTime:"5 min",tags:["Prompting","Productividad","IA"],color:"border-neon-red/40"},
{id:"branding-digital-2026",slug:"branding-digital-2026",title:"Branding Digital en 2026: Lo que funciona ahora",excerpt:"Las marcas que sobresalen ya no solo tienen buen logo. Necesitan voz, comunidad y consistencia. Descubre las tendencias que están definiendo el branding moderno.",content:`El branding digital ha evolucionado más en los últimos 3 años que en la década anterior. Ya no se trata solo de tener un logo bonito y colores corporativos.

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Tendencia 1: Marcas con Voz Propia</h2>
<p class="text-gray-300 leading-relaxed mb-6">Las marcas que conectan son las que suenan a personas, no a corporaciones. Una voz de marca definida —con personalidad, tono y vocabulario propios— genera el doble de engagement que una marca genérica. No importa si eres formal, irreverente o técnico: sé consistente.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Tendencia 2: Comunidad sobre Audiencia</h2>
<p class="text-gray-300 leading-relaxed mb-6">Ya no basta con tener seguidores. Las marcas ganadoras construyen comunidades activas donde los usuarios participan, comparten y defienden la marca. Esto implica contenido generado por usuarios, grupos exclusivos y eventos en vivo.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Tendencia 3: Consistencia Omnicanal</h2>
<p class="text-gray-300 leading-relaxed mb-6">Tu marca debe sentirse idéntica en Instagram, tu web, WhatsApp, email y incluso en experiencias físicas. Cada punto de contacto es una oportunidad para reforzar —o debilitar— tu percepción de marca. La inconsistencia es el enemigo número uno del branding digital.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Tendencia 4: Contenido que Enseña</h2>
<p class="text-gray-300 leading-relaxed mb-6">El marketing de valor vence al marketing interuptivo. Las marcas que educan a su audiencia —con tutoriales, guías, análisis— generan confianza y autoridad. En 2026, si no enseñas, no vendes.</p>`,date:"2026-05-15",readTime:"7 min",tags:["Branding","Marketing","Tendencias"],color:"border-neon-red/40"},
{id:"fontibon-creativo",slug:"fontibon-creativo",title:"Fontibón CreaTIvo: Educación tecnológica para jóvenes",excerpt:"El Eje 4 del plan de gobierno #SinLímites apuesta por formar jóvenes de Fontibón en IA, programación y marketing digital. Conoce la propuesta y cómo puedes sumarte.",content:`Fontibón tiene talento de sobra, pero las oportunidades tecnológicas no siempre llegan a la localidad. El Eje 4 del plan de gobierno #SinLímites busca cambiar eso.

<h2 class="text-2xl font-bold text-white mt-10 mb-4">¿Qué es Fontibón CreaTIvo?</h2>
<p class="text-gray-300 leading-relaxed mb-6">Es una iniciativa educativa que forma parte del plan de gobierno de David Jaimes como candidato a Edil de la JAL de Fontibón. Su objetivo es democratizar el acceso a la educación tecnológica en la localidad, ofreciendo talleres gratuitos de inteligencia artificial local, programación, marketing digital y branding.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Los 4 Ejes del Programa</h2>
<div class="space-y-3 mb-6">
  <div class="bg-neutral-800/50 border border-white/10 rounded-xl p-4">
    <h3 class="font-bold text-neon-red text-sm uppercase tracking-wide mb-1">Eje 1: IA Local y Privacidad</h3>
    <p class="text-gray-400 text-sm">Talleres para aprender a ejecutar inteligencia artificial en máquinas de bajo costo, sin depender de internet. Ideal para jóvenes sin acceso a GPUs costosas.</p>
  </div>
  <div class="bg-neutral-800/50 border border-white/10 rounded-xl p-4">
    <h3 class="font-bold text-neon-red text-sm uppercase tracking-wide mb-1">Eje 2: Programación Web</h3>
    <p class="text-gray-400 text-sm">Ciclos básicos e intermedios de desarrollo web con tecnologías modernas (React, JavaScript, Tailwind). Enfocado en proyectos reales que resuelvan problemas locales.</p>
  </div>
  <div class="bg-neutral-800/50 border border-white/10 rounded-xl p-4">
    <h3 class="font-bold text-neon-red text-sm uppercase tracking-wide mb-1">Eje 3: Marketing Digital Local</h3>
    <p class="text-gray-400 text-sm">Estrategias de marketing digital aplicadas a negocios de Fontibón. SEO local, redes sociales, Google Maps y automatización con IA.</p>
  </div>
  <div class="bg-neutral-800/50 border border-white/10 rounded-xl p-4">
    <h3 class="font-bold text-neon-red text-sm uppercase tracking-wide mb-1">Eje 4: Emprendimiento Digital</h3>
    <p class="text-gray-400 text-sm">De la idea al negocio: cómo montar un emprendimiento digital desde Fontibón con costos mínimos y herramientas gratuitas.</p>
  </div>
</div>
<p class="text-gray-300 leading-relaxed mb-6">La propuesta es clara: llevar la tecnología donde más se necesita y construir desde la comunidad. Porque Fontibón tiene futuro, y ese futuro es digital.</p>`,date:"2026-05-10",readTime:"4 min",tags:["#SinLímites","Educación","Fontibón"],color:"border-neon-red/40"},
{id:"aprender-ia-gratis-desde-cero",slug:"aprender-ia-gratis-desde-cero",title:"Cómo aprender IA gratis desde cero en Colombia",excerpt:"Guía paso a paso para iniciar tu camino en inteligencia artificial sin invertir dinero. Desde conceptos básicos hasta tu primera IA local funcionando en tu computadora.",content:`Aprender inteligencia artificial sin presupuesto es totalmente posible. En Colombia, cada vez más personas están accediendo a herramientas y conocimientos que antes solo estaban al alcance de grandes empresas.

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Paso 1: Entender los Conceptos Básicos</h2>
<p class="text-gray-300 leading-relaxed mb-4">No necesitas ser matemático para entender IA. Empieza por conceptos clave: qué es un modelo de lenguaje, qué son los parámetros (3B, 7B, 70B), qué es la cuantización y por qué importa. El Banco de Conocimiento de Plago Academy tiene 28 términos explicados con analogías simples.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Paso 2: Instalar tu Primer Modelo Local</h2>
<p class="text-gray-300 leading-relaxed mb-4">Descarga LM Studio o instala Ollama en tu computadora. Ambos son gratuitos. Con Ollama, un solo comando en la terminal te da acceso a modelos como Gemma 2 (9B) que funcionan en computadoras con 8GB de RAM. No necesitas GPU costosa.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Paso 3: Practicar Prompt Engineering</h2>
<p class="text-gray-300 leading-relaxed mb-4">El prompt engineering es la habilidad más valiosa para trabajar con IA. Aprende a dar instrucciones claras, a usar ejemplos (few-shot), y a estructurar tus peticiones. Esta habilidad se aplica igual a ChatGPT que a un modelo local.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Paso 4: Integrar IA en tu Flujo de Trabajo</h2>
<p class="text-gray-300 leading-relaxed mb-4">Conecta tu IA local con herramientas que ya usas: VS Code con Continue.dev, navegación web, automatización de tareas. La IA local puede ayudarte a escribir código, resumir documentos, generar ideas y mucho más.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Recursos Gratuitos en Colombia</h2>
<p class="text-gray-300 leading-relaxed mb-6">Además de Plago Academy —que ofrece talleres en vivo totalmente gratuitos— existen comunidades como Python Colombia, TensorFlow User Group Colombia y cientos de recursos en español en YouTube. La clave es empezar con un proyecto pequeño y avanzar paso a paso.</p>`,date:"2026-06-02",readTime:"10 min",tags:["IA Gratis","Guía","Principiantes"],color:"border-neon-red/40"},
{id:"talleres-certificados-ia-colombia",slug:"talleres-certificados-ia-colombia",title:"Talleres certificados de IA en Colombia: opciones y beneficios",excerpt:"Conoce los mejores talleres certificados de inteligencia artificial disponibles en Colombia. Comparativa de plataformas, costos y certificaciones reconocidas.",content:`La oferta de formación en IA en Colombia ha crecido exponencialmente. Pero no todos los talleres son iguales. Aquí te presentamos las opciones más relevantes.

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Plago Academy — Taller IA Privada y Gratis</h2>
<p class="text-gray-300 leading-relaxed mb-4">Totalmente gratuito, en vivo por Google Meet, con certificado de participación. Enfocado en IA local con Ollama, LM Studio y herramientas open source. Instructor: David Jaimes. Ideal para principiantes que quieren resultados prácticos sin invertir dinero.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Otras Opciones en Colombia</h2>
<div class="space-y-3 mb-6">
  <div class="bg-neutral-800/50 border border-white/10 rounded-xl p-4">
    <h3 class="font-bold text-white text-sm uppercase tracking-wide mb-1">Coursera + Universidad de los Andes</h3>
    <p class="text-gray-400 text-sm">Cursos especializados en Machine Learning y Deep Learning. Tienen costo pero ofrecen ayuda financiera. Certificación internacional.</p>
  </div>
  <div class="bg-neutral-800/50 border border-white/10 rounded-xl p-4">
    <h3 class="font-bold text-white text-sm uppercase tracking-wide mb-1">MinTIC + Talento Tech</h3>
    <p class="text-gray-400 text-sm">Programas gratuitos del gobierno colombiano. Incluyen rutas de IA, programación y análisis de datos. Certificación oficial del Estado.</p>
  </div>
  <div class="bg-neutral-800/50 border border-white/10 rounded-xl p-4">
    <h3 class="font-bold text-white text-sm uppercase tracking-wide mb-1">Google Actívate</h3>
    <p class="text-gray-400 text-sm">Cursos gratuitos de IA, machine learning y análisis de datos con certificación de Google. 100% online y a tu ritmo.</p>
  </div>
</div>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">¿Vale la Pena un Taller Certificado?</h2>
<p class="text-gray-300 leading-relaxed mb-6">Sí, pero no por el papel. Un buen taller te da estructura, comunidad y retroalimentación directa. El certificado es un plus, pero el verdadero valor está en el conocimiento aplicado que puedas demostrar después.</p>`,date:"2026-06-05",readTime:"7 min",tags:["Certificaciones","IA","Educación"],color:"border-neon-red/40"},
{id:"marketing-digital-emprendedores-bogota",slug:"marketing-digital-emprendedores-bogota",title:"Marketing digital para emprendedores en Bogotá: guía 2026",excerpt:"Estrategias probadas de marketing digital específicas para emprendedores bogotanos. SEO local, redes sociales y automatización que sí funciona en el mercado colombiano.",content:`Bogotá es un mercado único: competitivo, digital pero con un fuerte componente local. Los emprendedores que triunfan aquí combinan estrategias globales con un profundo entendimiento de la idiosincrasia colombiana.

<h2 class="text-2xl font-bold text-white mt-10 mb-4">1. SEO Local: Tu Mejor Inversión</h2>
<p class="text-gray-300 leading-relaxed mb-4">Google Business Profile es la herramienta más infravalorada por los emprendedores bogotanos. Tener tu perfil optimizado con fotos reales, reseñas respondidas y publicaciones semanales te posiciona por encima del 80% de la competencia local. Las búsquedas "cerca de mí" en Bogotá crecieron un 200% en el último año.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">2. WhatsApp Business como Canal Principal</h2>
<p class="text-gray-300 leading-relaxed mb-4">En Colombia, WhatsApp es el rey. Automatizar respuestas, crear catálogos y usar etiquetas para segmentar clientes puede duplicar tus conversiones sin invertir un peso en publicidad. Un chatbot bien configurado trabaja 24/7 por ti.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">3. Contenido que Vende</h2>
<p class="text-gray-300 leading-relaxed mb-4">El consumidor bogotano es desconfiado pero leal. El contenido que funciona muestra el detrás de escena: cómo haces tu producto, quién está detrás del negocio, casos reales de clientes satisfechos. La transparencia genera confianza, y la confianza genera ventas.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">4. Publicidad Segmentada</h2>
<p class="text-gray-300 leading-relaxed mb-6">Facebook Ads e Instagram Ads siguen siendo efectivos en Bogotá si segmentas bien. La clave: crear públicos personalizados basados en tus clientes actuales, usar videos cortos con rostros reales, y hacer pruebas A/B constantes. Presupuestos desde $200.000 COP al mes pueden dar resultados si la segmentación es precisa.</p>`,date:"2026-06-08",readTime:"9 min",tags:["Marketing","Emprendedores","Bogotá"],color:"border-neon-red/40"},
{id:"desarrollo-software-medida-colombia",slug:"desarrollo-software-medida-colombia",title:"Desarrollo de software a medida en Colombia: ventajas y costos",excerpt:"Por qué las empresas colombianas prefieren software a medida sobre soluciones genéricas. Casos reales, ROI y cómo elegir el proveedor tecnológico correcto.",content:`Cada vez más empresas colombianas están dejando atrás los softwares genéricos para apostar por soluciones hechas a la medida. La razón es simple: el software genérico te obliga a adaptar tu negocio a la herramienta, cuando debería ser al revés.

<h2 class="text-2xl font-bold text-white mt-10 mb-4">¿Por qué Elegir Software a Medida?</h2>

<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5 mb-4">
  <h3 class="font-bold text-neon-red mb-2">Adaptación Total</h3>
  <p class="text-gray-400 text-sm">El software se diseña alrededor de tus procesos, no al revés. Cada funcionalidad responde a una necesidad real de tu operación.</p>
</div>

<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5 mb-4">
  <h3 class="font-bold text-neon-red mb-2">Escalabilidad Real</h3>
  <p class="text-gray-400 text-sm">Creciste tu negocio? Tu software crece contigo. Sin límites artificiales ni planes premium que duplican el costo.</p>
</div>

<div class="bg-neutral-800/50 border border-white/10 rounded-xl p-5 mb-4">
  <h3 class="font-bold text-neon-red mb-2">Propiedad del Código</h3>
  <p class="text-gray-400 text-sm">Eres dueño de tu software. No pagas licencias perpetuas ni dependes de un proveedor que puede cambiar sus términos mañana.</p>
</div>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Costos en el Mercado Colombiano</h2>
<p class="text-gray-300 leading-relaxed mb-4">Un desarrollo a medida en Colombia puede costar entre $15 y $60 millones de COP dependiendo de la complejidad. Suena alto, pero compáralo con 5 años de licencias de un SaaS internacional + personalización + integraciones, y la balanza se inclina.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">Cómo Elegir el Socio Tecnológico Correcto</h2>
<p class="text-gray-300 leading-relaxed mb-6">Busca un equipo que entienda tu industria, no solo que sepa programar. Revisa su portafolio, pide referencias y asegúrate de que tengan experiencia con tecnologías modernas. En Plago Corporation construimos soluciones a medida con React, Firebase y Node.js. Cada proyecto lo tratamos como un producto propio.</p>`,date:"2026-06-10",readTime:"8 min",tags:["Software","Desarrollo","Colombia"],color:"border-neon-red/40"},
{id:"david-jaimes-fontibon-tecnologia",slug:"david-jaimes-fontibon-tecnologia",title:"David Jaimes y la apuesta tecnológica para Fontibón",excerpt:"Conoce las propuestas tecnológicas del movimiento #SinLímites para Fontibón. Formación en IA, programación y emprendimiento digital para los jóvenes de la localidad.",content:`David Jaimes no solo es el CEO de Plago Corporation. Su visión va más allá de la agencia: quiere llevar la tecnología a cada rincón de Fontibón, la localidad donde creció y donde hoy busca ser Edil de la JAL.

<h2 class="text-2xl font-bold text-white mt-10 mb-4">¿Quién es David Jaimes?</h2>
<p class="text-gray-300 leading-relaxed mb-6">Emprendedor tecnológico colombiano, fundador de Plago Corporation, creador de Plago Academy y candidato a Edil de la JAL de Fontibón por el movimiento #SinLímites. Su experiencia abarca desde desarrollo de software con JavaScript, Electron y Firebase, hasta marketing digital y branding. Actualmente cursa Administración de Empresas y construye un ecosistema de soluciones digitales como P-Urban, P-Foodie, TuApoyoSuma+ y PQuote.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">La Visión: Fontibón como Hub Tecnológico</h2>
<p class="text-gray-300 leading-relaxed mb-4">La propuesta de David Jaimes para Fontibón se basa en tres pilares: educación tecnológica gratuita, apoyo al emprendimiento digital y acceso a herramientas de IA para todos. El programa Fontibón CreaTIvo es el corazón de esta visión, ofreciendo talleres certificados sin costo para jóvenes de la localidad.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">#SinLímites: Más que un Eslogan</h2>
<p class="text-gray-300 leading-relaxed mb-4">El movimiento #SinLímites representa la filosofía de que el talento no tiene fronteras económicas ni geográficas. Un joven de Fontibón puede competir con cualquiera si tiene las herramientas adecuadas. La tecnología es el gran ecualizador de oportunidades.</p>

<h2 class="text-2xl font-bold text-white mt-10 mb-4">¿Cómo Apoyar la Iniciativa?</h2>
<p class="text-gray-300 leading-relaxed mb-6">Puedes inscribirte en Plago Academy, compartir la propuesta con vecinos de Fontibón, o seguir el movimiento en redes sociales. El cambio se construye entre todos, desde la comunidad hacia arriba. Conoce más en soydavidjaimes.vercel.app.</p>`,date:"2026-06-12",readTime:"5 min",tags:["#SinLímites","Fontibón","Tecnología"],color:"border-neon-red/40"}
];

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((p) => p.slug === slug);

export const getAdjacentPosts = (slug: string) => {
  const i = blogPosts.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? blogPosts[i - 1] : undefined,
    next: i >= 0 && i < blogPosts.length - 1 ? blogPosts[i + 1] : undefined,
  };
};
