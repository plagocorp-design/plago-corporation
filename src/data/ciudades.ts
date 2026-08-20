// Ciudades objetivo para las landings programáticas.
// Cada una aporta contexto económico propio: es lo que evita que las 100+ páginas
// sean contenido duplicado (y por tanto penalizable).

export interface Ciudad {
  slug: string;
  nombre: string;
  departamento: string;
  gentilicio: string;
  contexto: string;
  sectores: string[];
  zonas: string[];
}

export const CIUDADES: Ciudad[] = [
  {
    slug: 'bogota',
    nombre: 'Bogotá',
    departamento: 'Cundinamarca',
    gentilicio: 'bogotano',
    contexto:
      'Bogotá concentra la mayor competencia digital del país: aquí no basta con existir en internet, hay que diferenciarse. Es también el mercado con mayor poder adquisitivo y el que más busca servicios en Google antes de comprar, lo que premia a quien tiene la ficha de negocio y el sitio bien trabajados.',
    sectores: ['Servicios corporativos', 'Comercio', 'Gastronomía', 'Propiedad horizontal', 'Salud'],
    zonas: ['Chapinero', 'Usaquén', 'Fontibón', 'Suba', 'Kennedy', 'Centro Internacional'],
  },
  {
    slug: 'fontibon',
    nombre: 'Fontibón',
    departamento: 'Bogotá D.C.',
    gentilicio: 'fontibonense',
    contexto:
      'Fontibón es nuestra casa. Es una localidad con un tejido comercial denso —logística por la cercanía al aeropuerto, comercio de barrio y servicios— donde la mayoría de negocios todavía compite solo por voz a voz. Quien trabaja bien su presencia digital aquí toma ventaja rápido porque hay poca saturación.',
    sectores: ['Logística', 'Comercio de barrio', 'Gastronomía', 'Servicios profesionales'],
    zonas: ['Modelia', 'Villemar', 'Centro de Fontibón', 'Hayuelos', 'Zona Franca'],
  },
  {
    slug: 'medellin',
    nombre: 'Medellín',
    departamento: 'Antioquia',
    gentilicio: 'paisa',
    contexto:
      'Medellín tiene el ecosistema de innovación más activo del país y un consumidor acostumbrado a marcas con identidad fuerte. La competencia visual es alta: un branding flojo se nota de inmediato. También es la ciudad donde más rápido se adopta el comercio electrónico.',
    sectores: ['Moda y textil', 'Tecnología', 'Turismo', 'Gastronomía', 'Salud estética'],
    zonas: ['El Poblado', 'Laureles', 'Envigado', 'Belén', 'Sabaneta'],
  },
  {
    slug: 'cali',
    nombre: 'Cali',
    departamento: 'Valle del Cauca',
    gentilicio: 'caleño',
    contexto:
      'Cali combina industria, comercio y un sector de entretenimiento muy fuerte. El consumidor responde especialmente bien a contenido en video y a campañas con identidad local. Es un mercado donde la pauta en Meta suele rendir por encima del promedio nacional.',
    sectores: ['Industria', 'Comercio', 'Entretenimiento', 'Salud', 'Deporte'],
    zonas: ['Granada', 'San Fernando', 'Ciudad Jardín', 'Norte', 'Yumbo'],
  },
  {
    slug: 'barranquilla',
    nombre: 'Barranquilla',
    departamento: 'Atlántico',
    gentilicio: 'barranquillero',
    contexto:
      'Barranquilla es donde nació Plago Corp en 2020, con Quillants. Es una plaza en pleno crecimiento comercial e industrial, con un consumidor muy activo en redes y una competencia digital todavía por debajo de la de Bogotá o Medellín: la ventana de oportunidad sigue abierta.',
    sectores: ['Comercio', 'Industria portuaria', 'Gastronomía', 'Eventos', 'Construcción'],
    zonas: ['Alto Prado', 'Villa Country', 'Riomar', 'Centro', 'Soledad'],
  },
  {
    slug: 'cartagena',
    nombre: 'Cartagena',
    departamento: 'Bolívar',
    gentilicio: 'cartagenero',
    contexto:
      'Cartagena vive del turismo, y eso cambia por completo la estrategia: aquí el SEO en inglés, las reseñas y la presencia en plataformas de reservas pesan tanto como la pauta. La estacionalidad obliga a planificar campañas por temporada alta y baja.',
    sectores: ['Turismo', 'Hotelería', 'Gastronomía', 'Eventos', 'Inmobiliario'],
    zonas: ['Bocagrande', 'Centro Histórico', 'Getsemaní', 'Manga', 'Crespo'],
  },
  {
    slug: 'bucaramanga',
    nombre: 'Bucaramanga',
    departamento: 'Santander',
    gentilicio: 'bumangués',
    contexto:
      'Bucaramanga tiene uno de los tejidos de pequeña y mediana empresa más sólidos del país, con fuerte presencia de calzado, salud y servicios profesionales. Es un mercado donde el boca a boca sigue pesando mucho, así que las reseñas y la reputación online son determinantes.',
    sectores: ['Calzado y cuero', 'Salud', 'Servicios profesionales', 'Comercio', 'Educación'],
    zonas: ['Cabecera', 'Floridablanca', 'Girón', 'Piedecuesta', 'Centro'],
  },
  {
    slug: 'pereira',
    nombre: 'Pereira',
    departamento: 'Risaralda',
    gentilicio: 'pereirano',
    contexto:
      'Pereira es el centro comercial del Eje Cafetero y punto de paso entre Bogotá, Medellín y Cali. Su mercado es más pequeño pero también menos disputado digitalmente: posicionarse localmente es más rápido y más barato que en las tres grandes.',
    sectores: ['Comercio', 'Café y agroindustria', 'Turismo', 'Salud', 'Educación'],
    zonas: ['Circunvalar', 'Álamos', 'Centro', 'Dosquebradas', 'Cerritos'],
  },
  {
    slug: 'manizales',
    nombre: 'Manizales',
    departamento: 'Caldas',
    gentilicio: 'manizaleño',
    contexto:
      'Manizales es una ciudad universitaria con alta densidad de talento joven y un comercio local muy ligado a la vida académica. Las campañas segmentadas por edad y las estrategias de contenido educativo funcionan especialmente bien.',
    sectores: ['Educación superior', 'Café', 'Comercio', 'Tecnología', 'Turismo'],
    zonas: ['Centro', 'Palermo', 'Milán', 'La Enea', 'Chipre'],
  },
  {
    slug: 'cucuta',
    nombre: 'Cúcuta',
    departamento: 'Norte de Santander',
    gentilicio: 'cucuteño',
    contexto:
      'Cúcuta es una economía de frontera, con dinámicas comerciales particulares y alta rotación. La inmediatez manda: WhatsApp Business y las campañas de mensajería directa suelen convertir mucho mejor que los formularios web tradicionales.',
    sectores: ['Comercio fronterizo', 'Calzado', 'Servicios', 'Transporte', 'Salud'],
    zonas: ['Centro', 'Caobos', 'La Riviera', 'Villa del Rosario', 'Los Patios'],
  },
  {
    slug: 'santa-marta',
    nombre: 'Santa Marta',
    departamento: 'Magdalena',
    gentilicio: 'samario',
    contexto:
      'Santa Marta creció fuerte como destino turístico alternativo a Cartagena, con un perfil más natural y de aventura. El contenido visual de calidad y el posicionamiento en buscadores de viaje son la palanca principal.',
    sectores: ['Turismo', 'Hotelería', 'Gastronomía', 'Ecoturismo', 'Inmobiliario'],
    zonas: ['El Rodadero', 'Centro Histórico', 'Bello Horizonte', 'Taganga', 'Pozos Colorados'],
  },
  {
    slug: 'villavicencio',
    nombre: 'Villavicencio',
    departamento: 'Meta',
    gentilicio: 'villavicense',
    contexto:
      'Villavicencio es la puerta de los Llanos y concentra el comercio y los servicios de toda la región. Es un mercado con baja saturación digital: muchos negocios aún no tienen ni ficha de Google, lo que hace que el SEO local rinda de forma desproporcionada.',
    sectores: ['Agroindustria', 'Comercio', 'Gastronomía', 'Transporte', 'Hotelería'],
    zonas: ['Centro', 'La Esperanza', 'Barzal', 'Porfía', 'Catama'],
  },
];

export const getCiudad = (slug: string) => CIUDADES.find((c) => c.slug === slug);
