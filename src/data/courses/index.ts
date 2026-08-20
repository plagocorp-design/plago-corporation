import type { Course } from '../../types/academy';
import { emprendedoresCourse } from './emprendedores-ia-redes';
import { oficinistasCourse } from './oficinistas-ia-productividad';

const iaPrivadaGratis: Course = {
  id: 'ia-privada-gratis',
  title: 'IA Privada y Gratis',
  subtitle: 'Inteligencia Artificial en tu máquina, sin pagar, sin conexión.',
  description: 'Taller en vivo para ejecutar modelos de IA en tu computadora sin suscripciones.',
  instructor: 'David Jaimes',
  durationHours: 3,
  level: 'Principiante',
  format: 'En vivo',
  image: '🔒',
  coverImage: '/images/taller-ia-plago-academy.png',
  tags: ['IA Local', 'Privacidad', 'Gratis'],
  color: 'border-neon-red/50 hover:border-neon-red',
  audience: 'Personas interesadas en IA local y privacidad',
  outcomes: [
    'Tener una IA funcionando en tu computadora sin internet',
    'Ahorrar dinero en suscripciones de IA',
    'Proteger tu privacidad con datos locales',
    'Integrar IA local con VS Code y Cursor'
  ],
  modules: [],
  lessons: [],
  finalExam: [],
  passingScore: 70
};

export const ALL_COURSES: Course[] = [
  emprendedoresCourse,
  oficinistasCourse,
  iaPrivadaGratis,
];

// El sitio publicado sirve /academy/curso/ia-emprendedores y /ia-oficinistas.
// Los datos generados usan los ids largos, así que aceptamos ambos.
const ID_ALIASES: Record<string, string> = {
  'ia-emprendedores': 'emprendedores-ia-redes',
  'ia-oficinistas': 'oficinistas-ia-productividad',
};

export function getCourseById(id: string): Course | undefined {
  const real = ID_ALIASES[id] ?? id;
  return ALL_COURSES.find(c => c.id === real);
}

export function getAcademyCatalog() {
  return ALL_COURSES.map(({ id, title, subtitle, instructor, image, tags, color, durationHours, format, coverImage }) => ({
    id, title, subtitle, instructor, image, tags, color,
    durationHours, format, coverImage,
    date: format === 'En vivo' ? 'Próxima fecha por confirmar' : 'Disponible ahora',
    description: subtitle,
  }));
}
