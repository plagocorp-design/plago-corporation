export interface Testimonio {
  id: string;
  nombre: string;
  rol: string;
  empresa: string;
  servicio: string;
  texto: string;
  resultado: string;
  avatar: string;
  rating: number;
}

export const TESTIMONIOS: Testimonio[] = [
  {
    id: '1',
    nombre: 'David Quintero',
    rol: 'Fundador',
    empresa: 'Quillants',
    servicio: 'E-commerce + App Móvil',
    texto: 'Empecé vendiendo hormigas y terrarios por Instagram. David me construyó la tienda online y una app con gamificación que hizo que mis clientes volvieran siempre. Desde 2020 con Plago y no hemos parado de crecer.',
    resultado: '+280% ventas online',
    avatar: '🧑‍🔬',
    rating: 5,
  },
  {
    id: '2',
    nombre: 'Carolina Mejía',
    rol: 'Gerente',
    empresa: 'Hotel Quintas de Bogotá',
    servicio: 'Branding + Google Ads + SEO',
    texto: 'Pasamos de ser un hotel invisible a tener 8.8 en Booking.com con 448 reseñas. Plago nos hizo el branding completo, nos posicionó en Google Maps y las campañas de Ads nos llenaron la agenda. El ROI fue impresionante.',
    resultado: '8.8评分 en Booking.com',
    avatar: '🏨',
    rating: 5,
  },
  {
    id: '3',
    nombre: 'Santiago Restrepo',
    rol: 'Propietario',
    empresa: 'Barber Place',
    servicio: 'Rebranding + Sistema de Reservas',
    texto: 'Mi barbería en Fontibón necesitaba profesionalizarse. Plago me hizo el rebranding completo, el sistema de reservas online y la página web. Ahora mis clientes reservan desde Fresha y la marca se ve premium.',
    resultado: '4.9评分 en Fresha',
    avatar: '💈',
    rating: 5,
  },
  {
    id: '4',
    nombre: 'María Fernanda Ospina',
    rol: 'Directora',
    empresa: 'NEXA TECS SAS',
    servicio: 'Software a Medida + IA',
    texto: 'Necesitábamos una plataforma B2B para vender fibra óptica con cotizador, escáner de códigos y procesamiento de PDFs con IA. Plago construyó todo: tienda, panel admin, módulo contable y hasta un asistente con Gemini. Se volvió nuestro ERP completo.',
    resultado: 'ERP completo con IA',
    avatar: '👩‍💼',
    rating: 5,
  },
  {
    id: '5',
    nombre: 'Andrés Felipe Martínez',
    rol: 'Fundador',
    empresa: 'Encanto Latino',
    servicio: 'Branding + Estrategia Digital',
    texto: 'Abrí un restaurante latino en Toronto y necesitaba marca que conectara con el público canadiense. Plago me hizo todo: identidad bilingüe, redes sociales y estrategia de entrada al mercado norteamericano. Estamos creciendo cada mes.',
    resultado: 'Expansión internacional a Canadá',
    avatar: '🌎',
    rating: 5,
  },
  {
    id: '6',
    nombre: 'Laura Valentina Gómez',
    rol: 'Propietaria',
    empresa: 'Colibrí Nails Spa',
    servicio: 'Branding + Plataforma de Reservas',
    texto: 'Quería un salón de uñas con marca propia y reservas online. Plago me hizo el branding completo con paleta mint green, la plataforma web con reservas en vivo, caja, tarjetas de fidelización y hasta un kit de marca público. Mis clientas aman reservar desde el celular.',
    resultado: 'Reservas 24/7 automatizadas',
    avatar: '💅',
    rating: 5,
  },
];
