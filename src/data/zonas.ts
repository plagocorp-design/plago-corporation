// Zonas de cobertura para /zonas/:zona
// Incluye ciudades y localidades de Bogotá. Cada zona aporta contexto competitivo
// propio: es lo que hace que 25 páginas no sean 25 copias.

export interface Zona {
  slug: string;
  nombre: string;
  tipo: 'ciudad' | 'localidad';
  padre?: string;
  departamento: string;
  gentilicio: string;
  intro: string;
  competencia: string;
  porQueAqui: { titulo: string; texto: string }[];
  sectores: string[];
  barrios: string[];
  desde: string;
}

export const ZONAS: Zona[] = [
  // ─── BOGOTÁ Y SUS LOCALIDADES ────────────────────────────────────────────
  {
    slug: 'bogota',
    nombre: 'Bogotá',
    tipo: 'ciudad',
    departamento: 'Cundinamarca',
    gentilicio: 'bogotano',
    intro:
      'Bogotá es el mercado más grande y más disputado de Colombia. Aquí no basta con existir en internet: hay que diferenciarse en un entorno donde tu competencia también invierte en pauta y contenido.',
    competencia:
      'Alta. En la mayoría de categorías hay entre 5 y 15 competidores pautando activamente. Ganar exige segmentación fina y una propuesta de valor clara, no más presupuesto.',
    porQueAqui: [
      { titulo: 'Sabemos competir donde otros se pierden', texto: 'Trabajamos categorías saturadas separando campañas por intención real de compra en lugar de pelear por los términos genéricos más caros.' },
      { titulo: 'Entendemos cada zona de la ciudad', texto: 'No es lo mismo vender en Usaquén que en Kennedy. Segmentamos por localidad, poder adquisitivo y hábito de consumo.' },
      { titulo: 'Estamos aquí', texto: 'Nuestro equipo opera desde Bogotá. Reuniones presenciales cuando el proyecto lo pide, sin cobrar desplazamientos.' },
    ],
    sectores: ['Servicios corporativos', 'Propiedad horizontal', 'Salud', 'Gastronomía', 'Comercio', 'Educación'],
    barrios: ['Chapinero', 'Usaquén', 'Fontibón', 'Suba', 'Kennedy', 'Engativá', 'Teusaquillo', 'Zona T', 'Centro Internacional'],
    desde: '$1.200.000 COP / mes',
  },
  {
    slug: 'fontibon',
    nombre: 'Fontibón',
    tipo: 'localidad',
    padre: 'bogota',
    departamento: 'Bogotá D.C.',
    gentilicio: 'fontibonense',
    intro:
      'Fontibón es nuestra casa. Localidad de tejido comercial denso —logística por la cercanía al aeropuerto, comercio de barrio y servicios profesionales— donde la mayoría de negocios todavía compite solo por voz a voz.',
    competencia:
      'Baja. Muchos negocios de la localidad no tienen ni ficha de Google verificada. Quien trabaja bien su presencia digital aquí toma ventaja en semanas, no en meses.',
    porQueAqui: [
      { titulo: 'Conocemos la localidad', texto: 'Plago Corp opera desde Fontibón y su CEO es candidato a Edil de la JAL. Conocemos el comercio local por dentro.' },
      { titulo: 'Ventana abierta', texto: 'La baja saturación digital hace que el SEO local rinda de forma desproporcionada frente a otras zonas de Bogotá.' },
      { titulo: 'Presupuestos de barrio', texto: 'Planes pensados para comercio local, no tarifas de agencia de Zona T.' },
    ],
    sectores: ['Logística y carga', 'Comercio de barrio', 'Gastronomía', 'Servicios profesionales', 'Talleres y automotriz'],
    barrios: ['Modelia', 'Villemar', 'Centro de Fontibón', 'Hayuelos', 'Zona Franca', 'Capellanía', 'El Refugio'],
    desde: '$800.000 COP / mes',
  },
  {
    slug: 'chapinero',
    nombre: 'Chapinero',
    tipo: 'localidad',
    padre: 'bogota',
    departamento: 'Bogotá D.C.',
    gentilicio: 'chapinerudo',
    intro:
      'Chapinero concentra oficinas, gastronomía y vida nocturna en el corredor más transitado de Bogotá. El consumidor aquí compara antes de comprar y revisa reseñas casi siempre.',
    competencia:
      'Muy alta. Es la zona con mayor densidad de negocios pautando de la ciudad. La diferenciación de marca pesa más que el presupuesto.',
    porQueAqui: [
      { titulo: 'Marca antes que pauta', texto: 'En Chapinero el que gana no es el que más invierte, sino el que se ve más sólido. Por eso empezamos por identidad.' },
      { titulo: 'Reseñas como activo', texto: 'Montamos el proceso para conseguir reseñas de forma constante: aquí definen la decisión de compra.' },
      { titulo: 'Público que compara', texto: 'Contenido que responde objeciones reales, no publicidad de relleno.' },
    ],
    sectores: ['Gastronomía', 'Servicios profesionales', 'Salud estética', 'Coworking', 'Retail'],
    barrios: ['Zona T', 'Zona G', 'Chicó', 'Quinta Camacho', 'Chapinero Alto', 'Lourdes'],
    desde: '$1.500.000 COP / mes',
  },
  {
    slug: 'usaquen',
    nombre: 'Usaquén',
    tipo: 'localidad',
    padre: 'bogota',
    departamento: 'Bogotá D.C.',
    gentilicio: 'usaquense',
    intro:
      'Usaquén combina zona residencial de alto poder adquisitivo con corredores comerciales consolidados. El cliente valora la calidad de la presentación tanto como el producto.',
    competencia:
      'Alta, pero con margen: muchos negocios tienen buen producto y presencia digital descuidada. Un branding sólido abre espacio rápido.',
    porQueAqui: [
      { titulo: 'Estética que sostiene el precio', texto: 'En Usaquén una marca floja obliga a competir por precio. Trabajamos identidad para que no tengas que hacerlo.' },
      { titulo: 'Segmentación por ingreso', texto: 'Campañas ajustadas a un público que compara calidad, no descuento.' },
      { titulo: 'Presencia en el mapa', texto: 'Ficha de Google optimizada: aquí mucha búsqueda es "cerca de mí".' },
    ],
    sectores: ['Gastronomía', 'Salud y estética', 'Inmobiliario', 'Retail premium', 'Educación'],
    barrios: ['Usaquén Centro', 'Santa Bárbara', 'Cedritos', 'Country Club', 'La Carolina', 'Unicentro'],
    desde: '$1.500.000 COP / mes',
  },
  {
    slug: 'suba',
    nombre: 'Suba',
    tipo: 'localidad',
    padre: 'bogota',
    departamento: 'Bogotá D.C.',
    gentilicio: 'subano',
    intro:
      'Suba es la localidad más poblada de Bogotá, con un comercio de proximidad enorme y un consumidor que resuelve casi todo dentro de la misma zona.',
    competencia:
      'Media. Mucho volumen de negocios, poca inversión digital seria. El SEO local y WhatsApp Business rinden especialmente bien.',
    porQueAqui: [
      { titulo: 'Volumen de público', texto: 'Más de un millón de habitantes: la segmentación por radio cercano genera resultados con presupuestos moderados.' },
      { titulo: 'Compra de proximidad', texto: 'Trabajamos la ficha de Google y las búsquedas "cerca de mí", que es donde está la intención real.' },
      { titulo: 'WhatsApp como canal', texto: 'Aquí la conversión ocurre por chat, no por formulario. Automatizamos ese flujo.' },
    ],
    sectores: ['Comercio de barrio', 'Gastronomía', 'Salud', 'Educación', 'Servicios del hogar'],
    barrios: ['Niza', 'Suba Centro', 'La Campiña', 'Colina Campestre', 'Rincón', 'Tibabuyes'],
    desde: '$800.000 COP / mes',
  },
  {
    slug: 'kennedy',
    nombre: 'Kennedy',
    tipo: 'localidad',
    padre: 'bogota',
    departamento: 'Bogotá D.C.',
    gentilicio: 'kennediano',
    intro:
      'Kennedy es una de las localidades con mayor actividad comercial de Bogotá, con fuerte presencia de comercio popular, alimentos y servicios.',
    competencia:
      'Baja a media en digital. La mayoría compite en calle, no en internet: hay espacio claro para quien se posicione bien.',
    porQueAqui: [
      { titulo: 'Poco competido en digital', texto: 'El grueso del comercio local todavía no pauta. Posicionarse aquí cuesta menos que en el norte.' },
      { titulo: 'Ticket bajo, volumen alto', texto: 'Estrategias pensadas para rotación, no para venta consultiva.' },
      { titulo: 'Contenido en video', texto: 'El formato que mejor funciona con este público, y lo producimos nosotros.' },
    ],
    sectores: ['Comercio popular', 'Alimentos', 'Servicios del hogar', 'Automotriz', 'Salud'],
    barrios: ['Corabastos', 'Patio Bonito', 'Castilla', 'Timiza', 'Américas', 'Bavaria'],
    desde: '$800.000 COP / mes',
  },
  {
    slug: 'engativa',
    nombre: 'Engativá',
    tipo: 'localidad',
    padre: 'bogota',
    departamento: 'Bogotá D.C.',
    gentilicio: 'engativeño',
    intro:
      'Engativá es una localidad residencial con comercio de barrio consolidado y creciente actividad de servicios profesionales y pequeña industria.',
    competencia:
      'Baja. Zona históricamente desatendida por las agencias, lo que la convierte en una de las mejores relaciones costo-resultado de la ciudad.',
    porQueAqui: [
      { titulo: 'Costo de entrada bajo', texto: 'Menos competencia pautando significa clics más baratos y posiciones orgánicas más accesibles.' },
      { titulo: 'Cliente fiel', texto: 'El comercio de barrio vive de recurrencia: trabajamos fidelización, no solo captación.' },
      { titulo: 'Cercanía con Fontibón', texto: 'Operamos en la zona y conocemos su dinámica comercial de primera mano.' },
    ],
    sectores: ['Comercio de barrio', 'Servicios profesionales', 'Gastronomía', 'Pequeña industria', 'Educación'],
    barrios: ['Normandía', 'Boyacá Real', 'Álamos', 'La Granja', 'Villas de Granada', 'Minuto de Dios'],
    desde: '$800.000 COP / mes',
  },

  // ─── OTRAS CIUDADES ──────────────────────────────────────────────────────
  {
    slug: 'medellin',
    nombre: 'Medellín',
    tipo: 'ciudad',
    departamento: 'Antioquia',
    gentilicio: 'paisa',
    intro:
      'Medellín tiene el ecosistema de innovación más activo del país y un consumidor acostumbrado a marcas con identidad fuerte. Un branding flojo se nota de inmediato.',
    competencia:
      'Alta, sobre todo en moda, gastronomía y salud estética. La calidad visual es el filtro de entrada.',
    porQueAqui: [
      { titulo: 'Nivel visual alto', texto: 'Aquí compites contra marcas bien diseñadas. Empezamos por identidad antes que por pauta.' },
      { titulo: 'E-commerce maduro', texto: 'Es la ciudad donde más rápido se adopta la compra online: la tienda bien montada rinde desde el mes uno.' },
      { titulo: 'Contenido de producto', texto: 'Fotografía y video que sostienen el precio, no que compiten por descuento.' },
    ],
    sectores: ['Moda y textil', 'Tecnología', 'Turismo', 'Gastronomía', 'Salud estética'],
    barrios: ['El Poblado', 'Laureles', 'Envigado', 'Belén', 'Sabaneta', 'Provenza'],
    desde: '$1.200.000 COP / mes',
  },
  {
    slug: 'cali',
    nombre: 'Cali',
    tipo: 'ciudad',
    departamento: 'Valle del Cauca',
    gentilicio: 'caleño',
    intro:
      'Cali combina industria, comercio y un sector de entretenimiento muy fuerte. El consumidor responde especialmente bien al video y a campañas con identidad local.',
    competencia:
      'Media-alta. La pauta en Meta suele rendir por encima del promedio nacional, lo que abarata la captación.',
    porQueAqui: [
      { titulo: 'El video manda', texto: 'Producimos contenido en video corto, que es el formato que mejor convierte en esta plaza.' },
      { titulo: 'Meta rinde más', texto: 'Costos por resultado por debajo del promedio nacional: el presupuesto cunde.' },
      { titulo: 'Identidad local', texto: 'Campañas con código cultural caleño, no piezas genéricas traducidas de Bogotá.' },
    ],
    sectores: ['Industria', 'Comercio', 'Entretenimiento', 'Salud', 'Deporte'],
    barrios: ['Granada', 'San Fernando', 'Ciudad Jardín', 'Norte', 'Yumbo', 'Pance'],
    desde: '$1.000.000 COP / mes',
  },
  {
    slug: 'barranquilla',
    nombre: 'Barranquilla',
    tipo: 'ciudad',
    departamento: 'Atlántico',
    gentilicio: 'barranquillero',
    intro:
      'Barranquilla es donde nació Plago Corp en 2020, con Quillants. Plaza en pleno crecimiento comercial e industrial, con consumidor muy activo en redes.',
    competencia:
      'Media. Por debajo de Bogotá y Medellín: la ventana de oportunidad sigue abierta para quien se posicione primero.',
    porQueAqui: [
      { titulo: 'Aquí empezamos', texto: 'Nuestro primer proyecto fue barranquillero. Conocemos el mercado desde antes de ser agencia.' },
      { titulo: 'Menos saturación', texto: 'Posicionarse cuesta menos que en las dos grandes: la inversión rinde más.' },
      { titulo: 'Público muy social', texto: 'Alta actividad en redes: el contenido orgánico todavía genera alcance real.' },
    ],
    sectores: ['Comercio', 'Industria portuaria', 'Gastronomía', 'Eventos', 'Construcción'],
    barrios: ['Alto Prado', 'Villa Country', 'Riomar', 'Centro', 'Soledad', 'El Prado'],
    desde: '$1.000.000 COP / mes',
  },
  {
    slug: 'bucaramanga',
    nombre: 'Bucaramanga',
    tipo: 'ciudad',
    departamento: 'Santander',
    gentilicio: 'bumangués',
    intro:
      'Bucaramanga tiene uno de los tejidos de pequeña y mediana empresa más sólidos del país, con fuerte presencia de calzado, salud y servicios profesionales.',
    competencia:
      'Media-baja. El boca a boca sigue pesando mucho, así que reputación online y reseñas son determinantes.',
    porQueAqui: [
      { titulo: 'La reputación decide', texto: 'Trabajamos reseñas y ficha de Google como eje, porque aquí la recomendación manda.' },
      { titulo: 'PyME sólida', texto: 'Planes dimensionados para empresa mediana con operación real, no para startups.' },
      { titulo: 'Categorías claras', texto: 'Calzado, salud y servicios: sectores con búsqueda constante y poca competencia digital.' },
    ],
    sectores: ['Calzado y cuero', 'Salud', 'Servicios profesionales', 'Comercio', 'Educación'],
    barrios: ['Cabecera', 'Floridablanca', 'Girón', 'Piedecuesta', 'Centro', 'Cañaveral'],
    desde: '$900.000 COP / mes',
  },
  {
    slug: 'manizales',
    nombre: 'Manizales',
    tipo: 'ciudad',
    departamento: 'Caldas',
    gentilicio: 'manizaleño',
    intro:
      'Manizales es una ciudad universitaria con alta densidad de talento joven y un comercio local muy ligado a la vida académica.',
    competencia:
      'Baja. Mercado pequeño pero con muy poca inversión digital: posicionarse es rápido y barato.',
    porQueAqui: [
      { titulo: 'Público joven', texto: 'Segmentación por edad y contenido educativo, que es lo que mejor funciona aquí.' },
      { titulo: 'Costo bajo', texto: 'Uno de los mercados más económicos del país para captar clientes por internet.' },
      { titulo: 'Estacionalidad académica', texto: 'Planificamos campañas según los ciclos universitarios, que marcan el consumo.' },
    ],
    sectores: ['Educación superior', 'Café', 'Comercio', 'Tecnología', 'Turismo'],
    barrios: ['Centro', 'Palermo', 'Milán', 'La Enea', 'Chipre', 'Villa Pilar'],
    desde: '$700.000 COP / mes',
  },
  {
    slug: 'villavicencio',
    nombre: 'Villavicencio',
    tipo: 'ciudad',
    departamento: 'Meta',
    gentilicio: 'villavicense',
    intro:
      'Villavicencio es la puerta de los Llanos y concentra el comercio y los servicios de toda la región.',
    competencia:
      'Muy baja. Muchos negocios aún no tienen ficha de Google, lo que hace que el SEO local rinda de forma desproporcionada.',
    porQueAqui: [
      { titulo: 'Mercado sin explotar', texto: 'Ser de los primeros en trabajar SEO local aquí da una ventaja difícil de revertir.' },
      { titulo: 'Radio de influencia amplio', texto: 'La ciudad atiende a toda la región: el alcance real supera su población.' },
      { titulo: 'Presupuestos accesibles', texto: 'Costos por clic entre los más bajos del país.' },
    ],
    sectores: ['Agroindustria', 'Comercio', 'Gastronomía', 'Transporte', 'Hotelería'],
    barrios: ['Centro', 'La Esperanza', 'Barzal', 'Porfía', 'Catama', 'Siete de Agosto'],
    desde: '$700.000 COP / mes',
  },
  {
    slug: 'tunja',
    nombre: 'Tunja',
    tipo: 'ciudad',
    departamento: 'Boyacá',
    gentilicio: 'tunjano',
    intro:
      'Tunja es capital universitaria y centro administrativo de Boyacá, con comercio ligado a la vida estudiantil y al sector público.',
    competencia:
      'Muy baja. Prácticamente ninguna agencia trabaja esta plaza de forma seria: el terreno está libre.',
    porQueAqui: [
      { titulo: 'Terreno libre', texto: 'Muy pocos negocios compiten en digital: las primeras posiciones están al alcance.' },
      { titulo: 'Población flotante', texto: 'Miles de universitarios que llegan cada semestre y buscan todo por internet.' },
      { titulo: 'Cercanía con Bogotá', texto: 'A dos horas: coordinamos visitas presenciales sin costos de viaje elevados.' },
    ],
    sectores: ['Educación superior', 'Sector público', 'Comercio', 'Gastronomía', 'Turismo histórico'],
    barrios: ['Centro Histórico', 'La María', 'Suárez', 'El Bosque', 'Muiscas'],
    desde: '$700.000 COP / mes',
  },
  {
    slug: 'zipaquira',
    nombre: 'Zipaquirá',
    tipo: 'ciudad',
    departamento: 'Cundinamarca',
    gentilicio: 'zipaquireño',
    intro:
      'Zipaquirá combina turismo (la Catedral de Sal) con un comercio local en crecimiento por la expansión de la sabana norte de Bogotá.',
    competencia:
      'Baja. El turismo está algo trabajado, pero el comercio local sigue casi sin presencia digital.',
    porQueAqui: [
      { titulo: 'Doble público', texto: 'Turista y residente requieren estrategias distintas; trabajamos ambas por separado.' },
      { titulo: 'Sabana en expansión', texto: 'Población creciente por migración desde Bogotá: mercado en aumento sostenido.' },
      { titulo: 'A una hora', texto: 'Cobertura presencial sencilla desde nuestra base en Bogotá.' },
    ],
    sectores: ['Turismo', 'Gastronomía', 'Comercio', 'Inmobiliario', 'Eventos'],
    barrios: ['Centro', 'La Esmeralda', 'Algarra', 'Julio Caro', 'Bolívar 83'],
    desde: '$700.000 COP / mes',
  },
];

export const getZona = (slug: string) => ZONAS.find((z) => z.slug === slug);
export const CIUDADES_ZONA = ZONAS.filter((z) => z.tipo === 'ciudad');
export const LOCALIDADES_BOGOTA = ZONAS.filter((z) => z.padre === 'bogota');
